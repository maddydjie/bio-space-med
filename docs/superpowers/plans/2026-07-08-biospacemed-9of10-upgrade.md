# BioSpaceMed AI 6.5→9/10 Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Raise the BioSpaceMed AI portfolio app from 6.5→9/10 by making the calculator's physics respond to every input, moving calculation and export fully client-side (real PDFs), making the AI chat work anonymously with rate-limiting and env-driven CORS, fixing signup UX, and adding an optional logged-in History feature — with tests.

**Architecture:** Hybrid. The calculator computes in a pure client module and exports PDFs in the browser (no server). Only the `chat` edge function remains server-side (to protect the AI key); it now serves anonymous and authenticated users. DB persistence becomes an optional perk for logged-in users, surfaced through a History page using the app's existing RLS.

**Tech Stack:** React 18, Vite 5, TypeScript, Tailwind + shadcn/ui, React Router 6, @tanstack/react-query 5, Supabase (JS client + Deno edge functions), jsPDF (export), Vitest + Testing Library (tests).

## Global Constraints

- **Package installs MUST target the public registry:** append `--registry https://registry.npmjs.org` to every `npm install`, and run install steps with network access. The default registry (`repo.nferx.com`) returns 403. `node_modules` starts empty, so a full `npm install` is required before anything runs.
- **Do not add dependency versions manually** — let npm resolve latest (jsPDF ≈4.2.x, Vitest ≈4.1.x).
- **Path alias:** import app modules via `@/...` (configured in `vite.config.ts` and mirrored in `vitest.config.ts`).
- **Copy rule:** any user-facing physics labeling must state the model is **illustrative** (e.g. footer "Illustrative research model — not a clinical device").
- **No secrets in code:** Supabase URL/anon key come from `import.meta.env`; edge-function secrets from `Deno.env`.
- **Frequent commits:** one commit per task, message prefix `feat:`/`refactor:`/`test:`/`chore:` as appropriate.
- **TDD for pure logic:** `src/lib/bioprinting.ts` and `src/lib/pdf.ts` get failing tests first.

---

### Task 0: Install dependencies + Vitest harness

**Files:**
- Modify: `package.json` (add scripts + dev deps)
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`
- Create: `src/test/sanity.test.ts`

**Interfaces:**
- Produces: a working `npm test` command running Vitest in jsdom with the `@` alias and `@testing-library/jest-dom` matchers.

- [ ] **Step 1: Install base deps then test/PDF deps (public registry, needs network)**

Run:
```bash
npm install --registry https://registry.npmjs.org
npm install -D --registry https://registry.npmjs.org vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install --registry https://registry.npmjs.org jspdf
```
Expected: installs complete; `node_modules/` now exists with `vitest`, `jsdom`, `jspdf`.

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

- [ ] **Step 3: Create `src/test/setup.ts`**

```ts
import "@testing-library/jest-dom";
```

- [ ] **Step 4: Add test scripts to `package.json`**

In the `"scripts"` block, add:
```json
    "test": "vitest run",
    "test:watch": "vitest"
```

- [ ] **Step 5: Create `src/test/sanity.test.ts`**

```ts
import { describe, it, expect } from "vitest";

describe("test harness", () => {
  it("runs", () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 6: Run tests to verify harness works**

Run: `npm test`
Expected: PASS, 1 test passed.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/test/setup.ts src/test/sanity.test.ts
git commit -m "chore: add vitest harness and jspdf dependency"
```

---

### Task 1: Pure bioprinting model (`src/lib/bioprinting.ts`)

**Files:**
- Create: `src/lib/bioprinting.ts`
- Test: `src/lib/bioprinting.test.ts`

**Interfaces:**
- Produces:
  - `type TissueType = "liver" | "cardiac" | "skin" | "bone" | "cartilage" | "vascular"`
  - `interface TissuePreset { label: string; density: number; surfaceTension: number; fragility: number; defaultViscosity: number; defaultNozzle: number }`
  - `const TISSUE_PRESETS: Record<TissueType, TissuePreset>`
  - `interface BioprintingInputs { tissueType: TissueType; viscosity: number; printSize: number; nozzleDiameter: number; temperature: number; gravity: number }`
  - `interface CalculationResults { bondNumber; capillaryNumber; weberNumber; reynoldsNumber; sedimentationVelocity; shearRate; printSpeed; extrusionPressure; cellViability; flowRegime; stability; effectiveViscosity }` (all `number` except `flowRegime`/`stability` which are `string`)
  - `function effectiveViscosity(viscosity: number, temperatureC: number): number`
  - `function computeProtocol(inputs: BioprintingInputs): CalculationResults`

- [ ] **Step 1: Write the failing tests**

Create `src/lib/bioprinting.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import {
  computeProtocol,
  effectiveViscosity,
  TISSUE_PRESETS,
  type BioprintingInputs,
} from "@/lib/bioprinting";

const base: BioprintingInputs = {
  tissueType: "liver",
  viscosity: 0.1,
  printSize: 10,
  nozzleDiameter: 200,
  temperature: 37,
  gravity: 1e-6,
};

describe("effectiveViscosity", () => {
  it("equals input at reference temperature (37C)", () => {
    expect(effectiveViscosity(0.1, 37)).toBeCloseTo(0.1, 6);
  });
  it("decreases as temperature rises", () => {
    expect(effectiveViscosity(0.1, 45)).toBeLessThan(effectiveViscosity(0.1, 37));
  });
});

describe("computeProtocol input sensitivity", () => {
  it("Bond number increases with gravity", () => {
    const lo = computeProtocol({ ...base, gravity: 1e-6 });
    const hi = computeProtocol({ ...base, gravity: 9.8 });
    expect(hi.bondNumber).toBeGreaterThan(lo.bondNumber);
  });
  it("Reynolds number increases with nozzle diameter", () => {
    const small = computeProtocol({ ...base, nozzleDiameter: 150 });
    const large = computeProtocol({ ...base, nozzleDiameter: 300 });
    expect(large.reynoldsNumber).toBeGreaterThan(small.reynoldsNumber);
  });
  it("Capillary number decreases as temperature rises", () => {
    const cool = computeProtocol({ ...base, temperature: 25 });
    const warm = computeProtocol({ ...base, temperature: 45 });
    expect(warm.capillaryNumber).toBeLessThan(cool.capillaryNumber);
  });
  it("tissue type changes cell viability", () => {
    const bone = computeProtocol({ ...base, tissueType: "bone" });
    const cardiac = computeProtocol({ ...base, tissueType: "cardiac" });
    expect(Math.abs(bone.cellViability - cardiac.cellViability)).toBeGreaterThan(0.01);
  });
});

describe("computeProtocol bounds & regimes", () => {
  it("clamps viability to [50, 100]", () => {
    const r = computeProtocol({ ...base, nozzleDiameter: 400, tissueType: "cardiac" });
    expect(r.cellViability).toBeGreaterThanOrEqual(50);
    expect(r.cellViability).toBeLessThanOrEqual(100);
  });
  it("labels microgravity regime at ISS gravity", () => {
    expect(computeProtocol({ ...base, gravity: 1e-6 }).flowRegime).toBe("Microgravity (ISS-like)");
  });
  it("labels Earth gravity regime at 1g", () => {
    expect(computeProtocol({ ...base, gravity: 9.8 }).flowRegime).toBe("Earth Gravity (1g)");
  });
  it("returns a known stability category", () => {
    expect(computeProtocol(base).stability).toMatch(/Excellent|Good|Fair|Poor/);
  });
  it("produces finite numbers for every tissue preset", () => {
    (Object.keys(TISSUE_PRESETS) as (keyof typeof TISSUE_PRESETS)[]).forEach((t) => {
      const r = computeProtocol({ ...base, tissueType: t });
      expect(Number.isFinite(r.bondNumber)).toBe(true);
      expect(Number.isFinite(r.printSpeed)).toBe(true);
      expect(Number.isFinite(r.extrusionPressure)).toBe(true);
    });
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- bioprinting`
Expected: FAIL — cannot resolve `@/lib/bioprinting`.

- [ ] **Step 3: Write the implementation**

Create `src/lib/bioprinting.ts`:
```ts
export type TissueType =
  | "liver"
  | "cardiac"
  | "skin"
  | "bone"
  | "cartilage"
  | "vascular";

export interface TissuePreset {
  label: string;
  density: number; // kg/m^3
  surfaceTension: number; // N/m
  fragility: number; // 0..1, higher = more shear-sensitive
  defaultViscosity: number; // Pa·s
  defaultNozzle: number; // µm
}

export const TISSUE_PRESETS: Record<TissueType, TissuePreset> = {
  liver: { label: "Liver Tissue", density: 1060, surfaceTension: 0.05, fragility: 0.6, defaultViscosity: 0.1, defaultNozzle: 200 },
  cardiac: { label: "Cardiac Tissue", density: 1050, surfaceTension: 0.048, fragility: 0.8, defaultViscosity: 0.15, defaultNozzle: 250 },
  skin: { label: "Skin Tissue", density: 1030, surfaceTension: 0.055, fragility: 0.4, defaultViscosity: 0.08, defaultNozzle: 150 },
  bone: { label: "Bone Tissue", density: 1200, surfaceTension: 0.06, fragility: 0.2, defaultViscosity: 0.4, defaultNozzle: 300 },
  cartilage: { label: "Cartilage", density: 1100, surfaceTension: 0.052, fragility: 0.5, defaultViscosity: 0.3, defaultNozzle: 250 },
  vascular: { label: "Vascular Tissue", density: 1040, surfaceTension: 0.047, fragility: 0.7, defaultViscosity: 0.12, defaultNozzle: 180 },
};

export interface BioprintingInputs {
  tissueType: TissueType;
  viscosity: number; // Pa·s
  printSize: number; // mm
  nozzleDiameter: number; // µm
  temperature: number; // °C
  gravity: number; // m/s^2
}

export interface CalculationResults {
  bondNumber: number;
  capillaryNumber: number;
  weberNumber: number;
  reynoldsNumber: number;
  sedimentationVelocity: number; // m/s
  shearRate: number; // 1/s
  printSpeed: number; // mm/s
  extrusionPressure: number; // kPa
  cellViability: number; // %
  flowRegime: string;
  stability: string;
  effectiveViscosity: number; // Pa·s
}

// Illustrative model constants (not clinically validated).
const CELL_RADIUS = 10e-6; // m
const DELTA_RHO = 50; // kg/m^3, cell vs medium density difference
const NOZZLE_LENGTH = 0.01; // m
const T_REF_K = 310.15; // 37 °C reference
const ARRHENIUS_B = 2000; // K, illustrative temperature sensitivity
const BASE_SHEAR = 1000; // 1/s target wall shear at zero fragility

/** Arrhenius-style temperature correction: higher temp -> lower viscosity. */
export function effectiveViscosity(viscosity: number, temperatureC: number): number {
  const tK = temperatureC + 273.15;
  const mu = viscosity * Math.exp(ARRHENIUS_B * (1 / tK - 1 / T_REF_K));
  return Math.max(1e-4, mu);
}

export function computeProtocol(inputs: BioprintingInputs): CalculationResults {
  const preset = TISSUE_PRESETS[inputs.tissueType];
  const rho = preset.density;
  const sigma = preset.surfaceTension;
  const f = preset.fragility;

  const d = inputs.nozzleDiameter * 1e-6; // m
  const r = d / 2;
  const L = inputs.printSize / 1000; // m
  const g = inputs.gravity;
  const mu = effectiveViscosity(inputs.viscosity, inputs.temperature);

  // Print speed derived from a fragility-adjusted target wall shear rate.
  // For a cylindrical nozzle, wall shear rate = 4v/r, so v = shear * r / 4.
  const targetShear = BASE_SHEAR * (1 - 0.5 * f); // 1/s
  const v = (targetShear * r) / 4; // m/s

  const Q = Math.PI * r * r * v; // m^3/s
  const shearRate = (4 * Q) / (Math.PI * Math.pow(r, 3)); // 1/s

  const Bo = (rho * g * L * L) / sigma;
  const Ca = (mu * v) / sigma;
  const We = (rho * v * v * L) / sigma;
  const Re = (rho * v * d) / mu;
  const vs = (2 * CELL_RADIUS * CELL_RADIUS * DELTA_RHO * g) / (9 * mu);
  const pressure =
    (8 * mu * Q * NOZZLE_LENGTH) / (Math.PI * Math.pow(r, 4)) / 1000; // kPa

  // Viability: shear above 100 1/s damages cells, scaled by tissue fragility.
  const shearDamage = Math.max(0, shearRate - 100) / 1000;
  let viability = 100 - shearDamage * (4 + 12 * f);
  viability = Math.max(50, Math.min(100, viability));

  let stability: string;
  if (Bo < 0.1 && Ca < 0.1 && Re < 2300) {
    stability = "Excellent — surface-tension dominated, laminar flow";
  } else if (Bo < 1 && Ca < 1 && Re < 2300) {
    stability = "Good — stable with moderate control";
  } else if (Bo < 10 && Re < 2300) {
    stability = "Fair — requires careful monitoring";
  } else {
    stability = "Poor — not recommended for precision bioprinting";
  }

  let flowRegime: string;
  if (g < 1e-4) flowRegime = "Microgravity (ISS-like)";
  else if (g < 1e-2) flowRegime = "Reduced Gravity";
  else flowRegime = "Earth Gravity (1g)";

  return {
    bondNumber: Bo,
    capillaryNumber: Ca,
    weberNumber: We,
    reynoldsNumber: Re,
    sedimentationVelocity: vs,
    shearRate,
    printSpeed: v * 1000,
    extrusionPressure: pressure,
    cellViability: viability,
    flowRegime,
    stability,
    effectiveViscosity: mu,
  };
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- bioprinting`
Expected: PASS, all bioprinting tests green.

- [ ] **Step 5: Commit**

```bash
git add src/lib/bioprinting.ts src/lib/bioprinting.test.ts
git commit -m "feat: add pure client-side bioprinting model with tests"
```

---

### Task 2: Client-side PDF export (`src/lib/pdf.ts`)

**Files:**
- Create: `src/lib/pdf.ts`
- Test: `src/lib/pdf.test.ts`

**Interfaces:**
- Consumes: `BioprintingInputs`, `CalculationResults`, `TISSUE_PRESETS` from `@/lib/bioprinting`.
- Produces:
  - `interface ChatMessage { role: "user" | "assistant"; content: string }`
  - `function exportCalculationPdf(inputs: BioprintingInputs, results: CalculationResults): void`
  - `function exportChatPdf(messages: ChatMessage[]): void`

- [ ] **Step 1: Write the failing tests**

Create `src/lib/pdf.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from "vitest";

const save = vi.fn();
vi.mock("jspdf", () => ({
  jsPDF: vi.fn().mockImplementation(() => ({
    setFontSize: vi.fn(),
    setTextColor: vi.fn(),
    setDrawColor: vi.fn(),
    line: vi.fn(),
    text: vi.fn(),
    splitTextToSize: (s: string) => [s],
    addPage: vi.fn(),
    save,
  })),
}));

import { exportCalculationPdf, exportChatPdf } from "@/lib/pdf";
import { computeProtocol, type BioprintingInputs } from "@/lib/bioprinting";

const base: BioprintingInputs = {
  tissueType: "liver",
  viscosity: 0.1,
  printSize: 10,
  nozzleDiameter: 200,
  temperature: 37,
  gravity: 1e-6,
};

beforeEach(() => save.mockClear());

describe("pdf export", () => {
  it("saves a calculation PDF", () => {
    exportCalculationPdf(base, computeProtocol(base));
    expect(save).toHaveBeenCalledOnce();
  });
  it("saves a chat PDF", () => {
    exportChatPdf([
      { role: "user", content: "hi" },
      { role: "assistant", content: "hello" },
    ]);
    expect(save).toHaveBeenCalledOnce();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- pdf`
Expected: FAIL — cannot resolve `@/lib/pdf`.

- [ ] **Step 3: Write the implementation**

Create `src/lib/pdf.ts`:
```ts
import { jsPDF } from "jspdf";
import { TISSUE_PRESETS, type BioprintingInputs, type CalculationResults } from "@/lib/bioprinting";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const MARGIN = 16;
const RIGHT = 194;
const BOTTOM = 278;

function writeHeader(doc: jsPDF, subtitle: string): number {
  doc.setFontSize(18);
  doc.text("BioSpaceMed AI", MARGIN, 20);
  doc.setFontSize(11);
  doc.setTextColor(120);
  doc.text(subtitle, MARGIN, 27);
  doc.setTextColor(0);
  doc.setDrawColor(200);
  doc.line(MARGIN, 31, RIGHT, 31);
  return 40;
}

function writeFooter(doc: jsPDF): void {
  doc.setFontSize(9);
  doc.setTextColor(150);
  doc.text("Illustrative research model — not a clinical device. © 2026 BioSpaceMed AI", MARGIN, 288);
  doc.setTextColor(0);
}

function writeRows(doc: jsPDF, rows: [string, string][], startY: number): number {
  let y = startY;
  doc.setFontSize(11);
  rows.forEach(([k, v]) => {
    doc.text(`${k}: ${v}`, MARGIN, y);
    y += 6;
  });
  return y;
}

export function exportCalculationPdf(inputs: BioprintingInputs, results: CalculationResults): void {
  const doc = new jsPDF();
  let y = writeHeader(doc, "Bioprinting Protocol Report");

  doc.setFontSize(13);
  doc.text("Input Parameters", MARGIN, y);
  y = writeRows(doc, [
    ["Tissue Type", TISSUE_PRESETS[inputs.tissueType].label],
    ["Bioink Viscosity", `${inputs.viscosity} Pa·s`],
    ["Target Print Size", `${inputs.printSize} mm`],
    ["Nozzle Diameter", `${inputs.nozzleDiameter} µm`],
    ["Temperature", `${inputs.temperature} °C`],
    ["Gravity", `${inputs.gravity} m/s²`],
  ], y + 8);

  y += 6;
  doc.setFontSize(13);
  doc.text("Results", MARGIN, y);
  writeRows(doc, [
    ["Flow Regime", results.flowRegime],
    ["Bond Number", results.bondNumber.toExponential(3)],
    ["Capillary Number", results.capillaryNumber.toExponential(3)],
    ["Weber Number", results.weberNumber.toExponential(3)],
    ["Reynolds Number", results.reynoldsNumber.toExponential(3)],
    ["Shear Rate", `${results.shearRate.toFixed(1)} 1/s`],
    ["Print Speed", `${results.printSpeed.toFixed(3)} mm/s`],
    ["Extrusion Pressure", `${results.extrusionPressure.toFixed(1)} kPa`],
    ["Cell Viability", `${results.cellViability.toFixed(1)} %`],
    ["Stability", results.stability],
  ], y + 8);

  writeFooter(doc);
  doc.save(`bioprinting-protocol-${Date.now()}.pdf`);
}

export function exportChatPdf(messages: ChatMessage[]): void {
  const doc = new jsPDF();
  let y = writeHeader(doc, "AI Assistant Transcript");
  doc.setFontSize(11);

  messages.forEach((m) => {
    const label = m.role === "user" ? "You" : "BioSpaceMed AI";
    const lines = doc.splitTextToSize(`${label}: ${m.content}`, RIGHT - MARGIN * 2);
    lines.forEach((line: string) => {
      if (y > BOTTOM) {
        writeFooter(doc);
        doc.addPage();
        y = 20;
      }
      doc.text(line, MARGIN, y);
      y += 6;
    });
    y += 3;
  });

  writeFooter(doc);
  doc.save(`chat-transcript-${Date.now()}.pdf`);
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- pdf`
Expected: PASS, both pdf tests green.

- [ ] **Step 5: Commit**

```bash
git add src/lib/pdf.ts src/lib/pdf.test.ts
git commit -m "feat: add client-side PDF export for calculations and chat"
```

---

### Task 3: Refactor Calculator to client compute + presets + optional persistence + PDF export

**Files:**
- Modify: `src/pages/Calculator.tsx` (full rewrite of logic; JSX largely retained)

**Interfaces:**
- Consumes: `computeProtocol`, `TISSUE_PRESETS`, `type TissueType`, `type CalculationResults` from `@/lib/bioprinting`; `exportCalculationPdf` from `@/lib/pdf`; `useAuth` from `@/hooks/useAuth`; `supabase` from `@/integrations/supabase/client`.
- Produces: a Calculator page with no dependency on the `calculate` or `generate-pdf` edge functions.

- [ ] **Step 1: Replace imports and result type**

Replace the top import block and the local `CalculationResults` interface (lines ~1-23) with:
```tsx
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator as CalcIcon, Download, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { fadeInUp, fadeInScale, staggerContainer, staggerItem, buttonHover, buttonTap } from "@/lib/animations";
import {
  computeProtocol,
  TISSUE_PRESETS,
  type TissueType,
  type CalculationResults,
} from "@/lib/bioprinting";
import { exportCalculationPdf } from "@/lib/pdf";
```

- [ ] **Step 2: Replace component state, tissue-change handler, compute, reset, and export logic**

Replace the body from `export default function Calculator() {` down to the end of `exportProtocol` (the closing `};` before `return (`) with:
```tsx
export default function Calculator() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [tissueType, setTissueType] = useState<TissueType>("liver");
  const [viscosity, setViscosity] = useState("0.1");
  const [printSize, setPrintSize] = useState("10");
  const [nozzleDiameter, setNozzleDiameter] = useState("200");
  const [temperature, setTemperature] = useState("37");
  const [gravity, setGravity] = useState("0.000001");
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleTissueChange = (value: string) => {
    const tissue = value as TissueType;
    setTissueType(tissue);
    const preset = TISSUE_PRESETS[tissue];
    setViscosity(String(preset.defaultViscosity));
    setNozzleDiameter(String(preset.defaultNozzle));
  };

  const parseInputs = () => {
    const nums = {
      viscosity: parseFloat(viscosity),
      printSize: parseFloat(printSize),
      nozzleDiameter: parseFloat(nozzleDiameter),
      temperature: parseFloat(temperature),
      gravity: parseFloat(gravity),
    };
    const invalid = Object.values(nums).some((n) => !Number.isFinite(n) || n <= 0);
    return { nums, invalid };
  };

  const calculateProtocol = async () => {
    const { nums, invalid } = parseInputs();
    if (invalid) {
      toast({
        title: "Invalid input",
        description: "All parameters must be positive numbers.",
        variant: "destructive",
      });
      return;
    }

    setIsCalculating(true);
    try {
      const computed = computeProtocol({ tissueType, ...nums });
      setResults(computed);

      // Optional persistence for signed-in users (RLS enforces ownership).
      if (user) {
        const { error } = await supabase.from("calculations").insert({
          user_id: user.id,
          tissue_type: tissueType,
          viscosity: nums.viscosity,
          print_size: nums.printSize,
          nozzle_diameter: nums.nozzleDiameter,
          temperature: nums.temperature,
          microgravity: nums.gravity,
          bond_number: computed.bondNumber,
          capillary_number: computed.capillaryNumber,
          weber_number: computed.weberNumber,
          print_speed: computed.printSpeed,
          extrusion_pressure: computed.extrusionPressure,
          cell_viability: computed.cellViability,
          flow_regime: computed.flowRegime,
        });
        if (error) console.error("Failed to save calculation:", error);
      }

      toast({
        title: "Calculation Complete",
        description: user
          ? "Protocol generated and saved to your history."
          : "Protocol generated. Sign in to save your history.",
      });
    } catch (error) {
      console.error("Calculation error:", error);
      toast({
        title: "Calculation Error",
        description: "Failed to compute protocol. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const resetForm = () => {
    handleTissueChange("liver");
    setPrintSize("10");
    setTemperature("37");
    setGravity("0.000001");
    setResults(null);
  };

  const exportProtocol = () => {
    if (!results) return;
    try {
      const { nums } = parseInputs();
      exportCalculationPdf({ tissueType, ...nums }, results);
      toast({ title: "Export Complete", description: "Protocol PDF downloaded." });
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Export Error",
        description: "Failed to export protocol.",
        variant: "destructive",
      });
    }
  };
```

- [ ] **Step 3: Wire the tissue Select to the new handler**

Change the tissue `Select` (around line 154) from `onValueChange={setTissueType}` to:
```tsx
                  <Select value={tissueType} onValueChange={handleTissueChange}>
```

- [ ] **Step 4: Build the app to verify it compiles**

Run: `npm run build`
Expected: build succeeds with no TypeScript errors referencing Calculator.

- [ ] **Step 5: Commit**

```bash
git add src/pages/Calculator.tsx
git commit -m "refactor: compute calculator client-side with presets, optional save, PDF export"
```

---

### Task 4: Refactor AI Assistant for anonymous chat + PDF export + onKeyDown

**Files:**
- Modify: `src/pages/AIAssistant.tsx`

**Interfaces:**
- Consumes: `exportChatPdf` from `@/lib/pdf`; `supabase` from `@/integrations/supabase/client`.
- Produces: chat that works signed-out (sends anon key) and signed-in (sends session token), exports via client PDF.

- [ ] **Step 1: Add the PDF import**

Add to the import block near the top (after the `supabase` import):
```tsx
import { exportChatPdf } from "@/lib/pdf";
```

- [ ] **Step 2: Replace the auth/token section of `handleSend`**

Replace the block that currently reads the session and throws when signed out (the `const { data: { session } } = await supabase.auth.getSession();` through the `Authorization: \`Bearer ${session.access_token}\`,` header) with:
```tsx
      // Use the signed-in token when available, else the public anon key so
      // anonymous visitors can also chat.
      const { data: { session } } = await supabase.auth.getSession();
      const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
      const token = session?.access_token ?? anonKey;

      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          sessionId,
        }),
      });
```

- [ ] **Step 3: Replace `exportChat` to use the client PDF**

Replace the entire `exportChat` function with:
```tsx
  const exportChat = () => {
    const transcript = messages.filter((m) => m.content.trim() !== "");
    if (transcript.length === 0) return;
    try {
      exportChatPdf(transcript);
      toast({ title: "Export Complete", description: "Chat transcript PDF downloaded." });
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Export Error",
        description: "Failed to export chat.",
        variant: "destructive",
      });
    }
  };
```

- [ ] **Step 4: Show Export whenever there is a real exchange, and fix the deprecated key handler**

Change the Export button visibility condition from `{sessionId && (` to:
```tsx
              {messages.length > 1 && (
```
Change the input handler from `onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}` to:
```tsx
                  onKeyDown={(e) => e.key === "Enter" && !isLoading && handleSend()}
```

- [ ] **Step 5: Build to verify it compiles**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 6: Commit**

```bash
git add src/pages/AIAssistant.tsx
git commit -m "refactor: anonymous-capable chat with client PDF export"
```

---

### Task 5: Chat edge function — anonymous + rate limit + env CORS; delete other functions

**Files:**
- Create: `supabase/functions/_shared/cors.ts`
- Modify: `supabase/functions/chat/index.ts`
- Delete: `supabase/functions/calculate/index.ts`
- Delete: `supabase/functions/generate-pdf/index.ts`
- Modify: `supabase/config.toml`

**Interfaces:**
- Produces: `getCorsHeaders(req: Request): Record<string,string>` in `_shared/cors.ts`, consumed by `chat/index.ts`.

- [ ] **Step 1: Create the shared CORS helper**

Create `supabase/functions/_shared/cors.ts`:
```ts
// Reads allowed origins from the ALLOWED_ORIGINS env var (comma-separated),
// always permitting local dev ports. No credentials are used (bearer tokens only).
export function getCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") || "";
  const configured = (Deno.env.get("ALLOWED_ORIGINS") || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  const allowed = [...configured, "http://localhost:8080", "http://localhost:5173"];
  const isAllowed = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : configured[0] ?? "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}
```

- [ ] **Step 2: Rewrite `supabase/functions/chat/index.ts`**

Replace the whole file with:
```ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { getCorsHeaders } from "../_shared/cors.ts";

const messageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(10000),
});

const chatSchema = z.object({
  messages: z.array(messageSchema).min(1).max(50),
  sessionId: z.string().uuid().optional().nullable(),
});

// Best-effort, instance-local rate limit (resets on cold start). Protects the
// AI key from casual abuse of the now-anonymous endpoint.
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();
function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > RATE_LIMIT;
}

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientKey =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
    if (rateLimited(clientKey)) {
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please slow down." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const rawBody = await req.json();
    const validationResult = chatSchema.safeParse(rawBody);
    if (!validationResult.success) {
      return new Response(
        JSON.stringify({
          error: "Invalid input",
          details: validationResult.error.errors.map((e) => e.message),
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const { messages, sessionId } = validationResult.data;

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    // Authentication is OPTIONAL. Signed-in users get persistence.
    let userId: string | null = null;
    const authHeader = req.headers.get("authorization");
    if (authHeader) {
      const token = authHeader.replace("Bearer ", "");
      const { data: { user } } = await supabase.auth.getUser(token);
      userId = user?.id ?? null;
    }

    // Only persist for authenticated users.
    let session_id: string | null = sessionId ?? null;
    if (userId) {
      if (!session_id) {
        const { data: newSession, error: sessionError } = await supabase
          .from("chat_sessions")
          .insert({ title: "New Conversation", user_id: userId })
          .select()
          .single();
        if (sessionError) throw sessionError;
        session_id = newSession.id;
      }
      await supabase.from("chat_messages").insert({
        session_id,
        role: "user",
        content: messages[messages.length - 1].content,
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const systemPrompt = `You are BioSpaceMed AI, an expert assistant in microgravity bioprinting physics, space medicine, and tissue engineering.

Your knowledge includes:
- Dimensionless numbers: Bond (Bo = ρgL²/σ), Capillary (Ca = ηv/σ), Weber (We = ρv²L/σ)
- Sedimentation velocity, shear rate, Reynolds number
- ISS BioFabrication Facility experiments
- FRESH printing, μSTE, EWOD, diamagnetic levitation
- NASA research and space medicine protocols
- ISO 13485, ISO 10993, FDA requirements

Provide clear, scientific, concise answers. Use equations when relevant. Focus on practical implications for microgravity bioprinting.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "system", content: systemPrompt }, ...messages],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add funds to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    let fullResponse = "";
    const transformStream = new TransformStream({
      transform(chunk, controller) {
        const text = new TextDecoder().decode(chunk);
        for (const line of text.split("\n")) {
          if (line.startsWith("data: ") && line !== "data: [DONE]") {
            try {
              const json = JSON.parse(line.slice(6));
              const content = json.choices?.[0]?.delta?.content;
              if (content) fullResponse += content;
            } catch (_e) {
              // ignore partial chunks
            }
          }
        }
        controller.enqueue(chunk);
      },
      async flush() {
        // Persist assistant reply only for authenticated sessions.
        if (userId && session_id && fullResponse) {
          await supabase.from("chat_messages").insert({
            session_id,
            role: "assistant",
            content: fullResponse,
          });
        }
      },
    });

    const stream = response.body?.pipeThrough(transformStream);

    return new Response(stream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "X-Session-Id": session_id ?? "",
      },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { ...getCorsHeaders(req), "Content-Type": "application/json" } },
    );
  }
});
```

- [ ] **Step 3: Delete the removed edge functions**

Run:
```bash
rm supabase/functions/calculate/index.ts
rm supabase/functions/generate-pdf/index.ts
rmdir supabase/functions/calculate supabase/functions/generate-pdf
```
Expected: directories removed.

- [ ] **Step 4: Update `supabase/config.toml`**

Replace the entire file with:
```toml
project_id = "ykeoqlfvvvxkmbxzuyhs"

[functions.chat]
verify_jwt = true
```

- [ ] **Step 5: Verify no references to deleted functions remain**

Run: `grep -rn "generate-pdf\|functions.invoke(\"calculate\"\|functions/v1/calculate" src/`
Expected: no output (all references removed by Tasks 3–4).

- [ ] **Step 6: Commit**

```bash
git add supabase/functions/_shared/cors.ts supabase/functions/chat/index.ts supabase/config.toml
git add -A supabase/functions
git commit -m "refactor: anonymous chat with env CORS + rate limit; remove calc/pdf functions"
```

---

### Task 6: Fix signup UX + memoize Auth background stars

**Files:**
- Modify: `src/hooks/useAuth.tsx`
- Modify: `src/pages/Auth.tsx`

**Interfaces:**
- Produces: `signUp(email, password): Promise<{ error: Error | null; needsConfirmation: boolean }>`
- Consumes (in Auth.tsx): the new `needsConfirmation` field.

- [ ] **Step 1: Update the `AuthContextType.signUp` signature**

In `src/hooks/useAuth.tsx`, change the interface line:
```tsx
  signUp: (email: string, password: string) => Promise<{ error: Error | null; needsConfirmation: boolean }>;
```

- [ ] **Step 2: Update the `signUp` implementation**

Replace the `signUp` function body with:
```tsx
  const signUp = async (email: string, password: string) => {
    const redirectUrl = `${window.location.origin}/`;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
      },
    });

    // When email confirmation is enabled, no session is returned yet.
    const needsConfirmation = !error && !data.session;
    return { error: error as Error | null, needsConfirmation };
  };
```

- [ ] **Step 3: Handle `needsConfirmation` in `Auth.tsx` signup branch**

In `src/pages/Auth.tsx`, replace the signup success branch (the `else` after `if (error)` in the `signUp` path) with:
```tsx
        } else {
          const { needsConfirmation } = result;
          if (needsConfirmation) {
            toast({
              title: "Check your email",
              description: "We sent you a confirmation link. Confirm it, then sign in.",
            });
            setIsLogin(true);
            setPassword("");
            setConfirmPassword("");
          } else {
            toast({
              title: "Account Created!",
              description: "You can now access all features.",
            });
            navigate("/");
          }
        }
```
And change the signup call line from `const { error } = await signUp(email, password);` to:
```tsx
        const result = await signUp(email, password);
        const { error } = result;
```

- [ ] **Step 4: Memoize the background stars**

In `src/pages/Auth.tsx`, add `useMemo` to the React import:
```tsx
import { useState, useEffect, useMemo } from "react";
```
Immediately after the `const { toast } = useToast();` line, add:
```tsx
  const stars = useMemo(
    () =>
      [...Array(50)].map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 3}s`,
        opacity: Math.random() * 0.7 + 0.3,
      })),
    [],
  );
```
Replace the stars `.map` block in the JSX (`{[...Array(50)].map((_, i) => ( ... ))}`) with:
```tsx
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.animationDelay,
              opacity: star.opacity,
            }}
          />
        ))}
```

- [ ] **Step 5: Build to verify it compiles**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 6: Commit**

```bash
git add src/hooks/useAuth.tsx src/pages/Auth.tsx
git commit -m "fix: honest signup confirmation UX and memoized auth background"
```

---

### Task 7: ProtectedRoute + History page (React Query) + Navbar link + route

**Files:**
- Create: `src/components/ProtectedRoute.tsx`
- Create: `src/pages/History.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/Navbar.tsx`

**Interfaces:**
- Consumes: `useAuth` from `@/hooks/useAuth`; `supabase` from `@/integrations/supabase/client`; React Query (`useQuery`, `useMutation`, `useQueryClient`).
- Produces: `<ProtectedRoute>` wrapper component; `/history` route.

- [ ] **Step 1: Create `src/components/ProtectedRoute.tsx`**

```tsx
import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
};
```

- [ ] **Step 2: Create `src/pages/History.tsx`**

```tsx
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2, FlaskConical } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { TISSUE_PRESETS, type TissueType } from "@/lib/bioprinting";

interface CalculationRow {
  id: string;
  tissue_type: string;
  cell_viability: number | null;
  flow_regime: string | null;
  created_at: string | null;
}

export default function History() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["calculations"],
    queryFn: async (): Promise<CalculationRow[]> => {
      const { data, error } = await supabase
        .from("calculations")
        .select("id, tissue_type, cell_viability, flow_regime, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("calculations").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["calculations"] });
      toast({ title: "Deleted", description: "Calculation removed." });
    },
    onError: () => {
      toast({ title: "Delete failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const tissueLabel = (t: string) =>
    TISSUE_PRESETS[t as TissueType]?.label ?? t;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-semibold mb-8 tracking-tight">
          <span className="text-gradient">Calculation</span> History
        </h1>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <p className="text-destructive">Failed to load your history. Please try again.</p>
        )}

        {!isLoading && !isError && (data?.length ?? 0) === 0 && (
          <Card className="p-12 border-muted text-center">
            <FlaskConical className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              No saved calculations yet. Run the Calculator while signed in to build your history.
            </p>
          </Card>
        )}

        <div className="space-y-3">
          {data?.map((row) => (
            <Card key={row.id} className="p-4 flex items-center justify-between border-muted">
              <div>
                <div className="font-semibold">{tissueLabel(row.tissue_type)}</div>
                <div className="text-sm text-muted-foreground">
                  {row.flow_regime ?? "—"} ·{" "}
                  {row.cell_viability != null ? `${row.cell_viability.toFixed(1)}% viability` : "—"}
                  {row.created_at ? ` · ${new Date(row.created_at).toLocaleDateString()}` : ""}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteMutation.mutate(row.id)}
                disabled={deleteMutation.isPending}
                aria-label="Delete calculation"
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Register the route in `src/App.tsx`**

Add to the lazy imports:
```tsx
const History = lazy(() => import("./pages/History"));
```
Add the import for the wrapper (top of file with other imports):
```tsx
import { ProtectedRoute } from "./components/ProtectedRoute";
```
Add the route inside `<Routes>` (above the catch-all `*` route):
```tsx
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                }
              />
```

- [ ] **Step 4: Add the History link to the Navbar (signed-in only)**

In `src/components/Navbar.tsx`, inside the desktop actions block, add a History link that renders only when `user` is present — place it immediately before the `Sign out` button, inside the `user ? ( ... )` branch by wrapping both in a fragment:
```tsx
              (user ? (
                <>
                  <Link to="/history">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-9 text-mono text-[11px] uppercase tracking-widest"
                    >
                      History
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSignOut}
                    className="gap-2 h-9 text-mono text-[11px] uppercase tracking-widest"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </Button>
                </>
              ) : (
```

- [ ] **Step 5: Build to verify it compiles**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 6: Commit**

```bash
git add src/components/ProtectedRoute.tsx src/pages/History.tsx src/App.tsx src/components/Navbar.tsx
git commit -m "feat: add logged-in calculation history with protected route"
```

---

### Task 8: Environment hygiene + final verification

**Files:**
- Modify: `.gitignore`
- Create: `.env.example`
- (Untrack) `.env`

**Interfaces:** none.

- [ ] **Step 1: Untrack `.env` and add it to `.gitignore`**

Run:
```bash
git rm --cached .env
```
Then append to `.gitignore`:
```
# Local env
.env
.env.local
```

- [ ] **Step 2: Create `.env.example`**

```
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="your-anon-publishable-key"
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
```

- [ ] **Step 3: Run the full test suite**

Run: `npm test`
Expected: PASS — all bioprinting, pdf, and sanity tests green.

- [ ] **Step 4: Run the production build**

Run: `npm run build`
Expected: build succeeds with no errors.

- [ ] **Step 5: Commit**

```bash
git add .gitignore .env.example
git commit -m "chore: stop tracking .env and document env via .env.example"
```

---

## Self-Review

**Spec coverage:**
- §1 Calculator client model → Tasks 1, 3 ✅
- §2 client PDF export → Tasks 2, 3, 4 ✅
- §3 chat anon + rate limit + env CORS + config.toml → Task 5 ✅
- §4 signup fix + ProtectedRoute + History + React Query + Navbar → Tasks 6, 7 ✅
- §5 onKeyDown, star memo, .env untrack/.gitignore/.env.example, Vitest tests → Tasks 4, 6, 8, 0–2 ✅
- Removed surface (calculate/generate-pdf) → Task 5 ✅

**Placeholder scan:** No TBD/TODO; every code step contains full code; commands include expected output. ✅

**Type consistency:** `computeProtocol`/`effectiveViscosity`/`TISSUE_PRESETS`/`TissueType`/`BioprintingInputs`/`CalculationResults` used identically across Tasks 1–3 and 7. `exportCalculationPdf(inputs, results)` and `exportChatPdf(messages)` signatures consistent across Tasks 2–4. `signUp` returning `{ error, needsConfirmation }` defined in Task 6 Step 1 and consumed in Step 3. `getCorsHeaders(req)` defined and consumed in Task 5. ✅

**Notes for the implementer:**
- Edge-function changes (Task 5) require redeploy and setting the `ALLOWED_ORIGINS` secret in Supabase to the deployed domain(s); they cannot be verified purely by local build.
- All `npm install` commands must use `--registry https://registry.npmjs.org` and network access.
