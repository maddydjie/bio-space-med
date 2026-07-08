# BioSpaceMed AI — 6.5 → 9/10 Upgrade Design

**Date:** 2026-07-08
**Status:** Approved (design), pending implementation plan
**Author:** brainstorming session

## Context & Goal

BioSpaceMed AI is a Lovable-generated React/Vite/TypeScript + Supabase app: a
microgravity-bioprinting research tool with a Calculator, an AI chat Assistant,
and export features. A prior code review rated it **6.5/10**. The goal is to
raise it to **at least 9/10**.

### Product framing (drives every decision)

- **Audience/purpose:** Portfolio / demo piece. Visual polish, smooth UX, and
  "no bug a sharp reviewer would catch" matter most. Physics may remain
  *illustrative* but must be *internally consistent* (inputs must visibly affect
  outputs).
- **Access:** Fully anonymous, end-to-end. A reviewer must be able to use the
  Calculator and AI Assistant — including export — **without signing in**.
- **Deployment target:** Vercel / Netlify / custom domain (NOT only
  `*.lovable.app`). CORS and redirect config must be environment-driven.
- **Physics:** Every input must affect results (per-tissue presets,
  temperature-dependent viscosity, nozzle-driven speed), kept honest by labeling
  the model as illustrative.

### Chosen architecture: Approach C — Hybrid

- Calculator computes **client-side** (instant, no network).
- Export generates a **real PDF client-side**.
- AI chat stays **server-side** (required to protect the API key), relaxed to
  allow anonymous use + lightweight rate limiting.
- DB persistence becomes an **optional logged-in perk** (a History feature),
  which exercises the app's already-solid RLS + auth instead of discarding it.

Rationale: the anonymous path a reviewer *experiences* becomes snappy and
correct, while the authenticated feature a reviewer *reads in the code*
demonstrates real backend range. Best ratio of "impressive" to "effort on
invisible plumbing."

## Architecture Overview

```
Browser (React)
  ├── Calculator ──► src/lib/bioprinting.ts (pure compute)  ──► results in memory
  │                     └─ if logged in: supabase.from('calculations').insert (RLS)
  ├── Export ─────► src/lib/pdf.ts (jsPDF)  ──► downloads .pdf   (no server)
  ├── AI Assistant ─► fetch(chat edge fn, stream)  ──► anon (no persist) | auth (persist)
  └── History (/history, ProtectedRoute) ─► React Query ─► supabase (RLS: own rows)

Supabase Edge Functions
  └── chat  (only remaining function)
        ├─ CORS from ALLOWED_ORIGINS env
        ├─ per-IP rate limit (best-effort)
        ├─ anonymous: proxy AI, no DB write
        └─ authenticated: persist session + messages

Removed: calculate edge function, generate-pdf edge function
```

## Components & Changes

### 1. Calculator — real model, client-side

- **New module `src/lib/bioprinting.ts`** exporting a pure
  `computeProtocol(inputs: BioprintingInputs): CalculationResults`.
- **Per-tissue presets** (liver, cardiac, skin, bone, cartilage, vascular): each
  defines density `ρ`, surface tension `σ`, a cell-fragility factor, and default
  viscosity/nozzle. Selecting a tissue seeds defaults and feeds constants.
- **Temperature-dependent viscosity:** Arrhenius-style correction
  (higher temp → lower effective viscosity), commented as illustrative.
- **Print speed:** derived from a target wall shear rate using nozzle diameter
  and (temperature-corrected) viscosity — replaces the hardcoded
  `v = g < 0.01 ? 0.001 : 0.005`.
- **Outputs:** Bond, Capillary, Weber, Reynolds, sedimentation velocity, shear
  rate, extrusion pressure, cell viability (shear + fragility), flow regime,
  stability — all derived from the above so every input changes the result.
- **Persistence:** after computing, if `user` is present, insert the row via the
  supabase client (RLS enforces `user_id = auth.uid()`). Anonymous users just
  view results.
- **Removed:** the `calculate` edge function and its front-end invocation.

### 2. Export — client-side PDF

- Add `jsPDF`. New module `src/lib/pdf.ts` with
  `exportCalculationPdf(results)` and `exportChatPdf(messages)`.
- Generate a clean, formatted PDF from in-memory data. Works anonymously; no
  server round-trip.
- **Removed:** the `generate-pdf` edge function and its front-end invocations
  (both `.txt` downloads replaced by real `.pdf`).

### 3. AI chat — anonymous + protected

- **Anonymous allowed:** remove the hard 401. Anonymous → proxy to AI, skip DB
  writes. Authenticated → persist session + messages as before.
- **Rate limiting:** best-effort per-IP sliding window (using
  `x-forwarded-for`), commented as instance-local / best-effort. Returns 429
  when exceeded.
- **CORS env-driven:** shared helper reads `ALLOWED_ORIGINS` (comma-separated)
  plus localhost defaults; replaces the hardcoded Lovable list.
- **Client:** send the user's session token when present, else the Supabase anon
  key, so streaming works for both anonymous and authenticated users.
- **`supabase/config.toml`:** remove the `[functions.calculate]` and
  `[functions.generate-pdf]` blocks (functions deleted); keep
  `[functions.chat] verify_jwt = true` (the anon key is a valid JWT, so
  anonymous requests still pass while the platform rejects malformed tokens).

### 4. Auth UX + optional History

- **Signup fix:** branch on `data.session`. If email confirmation is pending
  (no session returned), show a "check your email to confirm" state instead of
  the false "you can now access all features" toast + navigate.
- **`ProtectedRoute` wrapper:** redirects to `/auth` when not authenticated
  (shows loader while `loading`).
- **History page (`/history`, protected):** lists the user's saved calculations
  with delete, fetched via **React Query** (justifies the currently-unused
  dependency and exercises existing RLS). Navbar shows the link only when logged
  in. Chat-history UI is a **stretch goal**, not required.

### 5. Cleanup, correctness & tests

- Replace deprecated `onKeyPress` → `onKeyDown` in the chat input.
- Memoize the 50 random background stars in `Auth.tsx` (no reshuffle per render).
- Untrack `.env`, add to `.gitignore`, add `.env.example` documenting
  `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`,
  `VITE_SUPABASE_PROJECT_ID`. (Note: current committed values are the public
  anon key + URL — not a real secret leak, but should not be tracked.)
- **Tests (Vitest):** unit tests for `bioprinting.ts` (input sensitivity,
  boundary clamps, regime/stability thresholds) and a smoke test that Calculator
  renders and produces results.

## Data Flow

- **Calculate (anon):** form → `computeProtocol` → state → render. No network.
- **Calculate (auth):** as above, plus one insert into `calculations` (RLS).
- **Export:** in-memory data → jsPDF → browser download. No network.
- **Chat (anon):** client → `chat` fn (anon key) → AI stream → render. No persist.
- **Chat (auth):** client → `chat` fn (session token) → AI stream → render +
  persist session/messages.
- **History (auth):** React Query → supabase select/delete on own rows (RLS).

## Error Handling

- Client calc validates + clamps inputs; shows inline field errors; never throws
  to a blank screen.
- Chat surfaces 429 (rate limit) and 402 (payment) and generic network errors as
  toasts (existing behavior retained).
- PDF export wrapped in try/catch with a failure toast.
- History query/mutation errors surfaced via toast; delete is optimistic with
  rollback on error.

## Testing Strategy

- **Vitest** unit tests on the pure `bioprinting.ts` module — primary coverage,
  high value/low cost.
- One React Testing Library smoke test for Calculator (renders → compute →
  results visible).
- Manual QA checklist: anonymous calculate+export, anonymous chat, signup email
  flow, logged-in persistence + History delete, deployed-domain CORS.

## Out of Scope (YAGNI)

- Password complexity/length policy changes.
- Elaborate PDF theming beyond a clean layout.
- Chat-history browsing UI (stretch only).
- Any redesign of marketing pages (Home / Physics / Technology).
- Server-side PDF generation.

## Removed Surface (bug classes eliminated)

- `calculate` edge function (orphaned anonymous rows, verify_jwt ambiguity).
- `generate-pdf` edge function (auth-required export breaking anon flow,
  `.txt`-named-`.pdf` misnomer, service-role fetch-by-UUID exposure).
