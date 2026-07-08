import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calculator, Brain, Beaker, Shield, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const partners = [
  "NASA HRP", "ISS BFF", "μSTE", "FRESH", "EWOD", "Redwire", "Techshot", "ESA",
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Exploded printer layers — each drifts at different speed as user scrolls
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y5 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const y6 = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <div className="relative">
      {/* ============ HERO ============ */}
      <section ref={heroRef} className="relative pt-32 pb-24 px-6 min-h-[100vh]">
        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto max-w-7xl relative">
          {/* Editorial header row */}
          <div className="flex justify-between items-baseline mb-16 border-b border-foreground/20 pb-4">
            <div className="text-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Vol. 01 · The Microgravity Issue
            </div>
            <div className="text-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hidden md:block">
              400 km ↑ · 10⁻⁶ g · 2026
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left copy */}
            <div className="lg:col-span-7 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="eyebrow mb-6"
              >
                § 01 — A Biological Factory
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] tracking-[-0.04em]"
              >
                Space, <em className="text-primary not-italic font-normal">printed</em>
                <br />
                as tissue.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground"
              >
                A precision platform for microgravity bioprinting. Where gravity
                stops crushing scaffolds and surface tension begins to build
                organs — impossible geometries, routine.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Link to="/calculator">
                  <Button
                    size="lg"
                    className="h-12 px-6 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 gap-3 text-mono text-[11px] uppercase tracking-[0.18em]"
                  >
                    Enter the Calculator
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/physics" className="story-link text-mono text-[11px] uppercase tracking-[0.18em]">
                  Read the physics →
                </Link>
              </motion.div>

              {/* Runing stats */}
              <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
                {[
                  { k: "68%", v: "mission medical risk" },
                  { k: "10⁻⁶g", v: "microgravity on ISS" },
                  { k: "+35%", v: "cell viability" },
                ].map((s) => (
                  <div key={s.k} className="border-t border-foreground/20 pt-3">
                    <div className="font-display text-3xl md:text-4xl leading-none">{s.k}</div>
                    <div className="mt-2 text-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground leading-tight">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Exploded bioprinter diagram */}
            <div className="lg:col-span-5 relative h-[620px] lg:h-[720px] mt-24 lg:mt-0">
              <motion.div style={{ rotate: rot }} className="absolute inset-0">
                {/* Center axis line */}
                <div className="absolute left-1/2 top-8 bottom-8 w-px bg-foreground/15" />
                <div
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  Fig. A — Exploded view
                </div>

                {/* Layer 1 — nozzle tip */}
                <motion.div style={{ y: y1 }} className="absolute inset-x-0 top-[6%] flex items-center justify-center gap-4">
                  <span className="w-24 text-right text-mono text-[10px] uppercase tracking-widest text-primary">01 Nozzle</span>
                  <div className="w-20 h-4 bg-foreground rounded-[1px]" />
                  <div className="w-10 h-px bg-foreground/40" />
                </motion.div>

                {/* Layer 2 — extruder head */}
                <motion.div style={{ y: y2 }} className="absolute inset-x-0 top-[22%] flex items-center justify-center gap-4">
                  <div className="w-10 h-px bg-foreground/40" />
                  <div className="w-32 h-8 border border-foreground bg-background rounded-sm" />
                  <span className="w-24 text-mono text-[10px] uppercase tracking-widest text-muted-foreground">02 Extruder</span>
                </motion.div>

                {/* Layer 3 — bioink cartridge */}
                <motion.div style={{ y: y3 }} className="absolute inset-x-0 top-[38%] flex items-center justify-center gap-4">
                  <span className="w-24 text-right text-mono text-[10px] uppercase tracking-widest text-muted-foreground">03 Bioink</span>
                  <div className="w-40 h-6 bg-primary/90 rounded-sm shadow-[0_10px_30px_hsl(18_88%_40%_/_0.35)]" />
                  <div className="w-10 h-px bg-foreground/40" />
                </motion.div>

                {/* Layer 4 — print chamber */}
                <motion.div style={{ y: y4 }} className="absolute inset-x-0 top-[52%] flex items-center justify-center gap-4">
                  <div className="w-10 h-px bg-foreground/40" />
                  <div className="w-52 h-14 border-2 border-foreground bg-background/60 backdrop-blur-sm rounded-sm relative overflow-hidden">
                    <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 h-6 border border-dashed border-primary/60" />
                  </div>
                  <span className="w-24 text-mono text-[10px] uppercase tracking-widest text-muted-foreground">04 Chamber</span>
                </motion.div>

                {/* Layer 5 — scaffold matrix */}
                <motion.div style={{ y: y5 }} className="absolute inset-x-0 top-[70%] flex items-center justify-center gap-4">
                  <span className="w-24 text-right text-mono text-[10px] uppercase tracking-widest text-muted-foreground">05 Scaffold</span>
                  <div className="grid grid-cols-6 gap-[3px] p-1 border border-foreground/60">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-3 h-3 bg-foreground/80"
                        style={{ opacity: 0.35 + ((i * 37) % 65) / 100 }}
                      />
                    ))}
                  </div>
                  <div className="w-10 h-px bg-foreground/40" />
                </motion.div>

                {/* Layer 6 — base plate */}
                <motion.div style={{ y: y6 }} className="absolute inset-x-0 top-[88%] flex items-center justify-center gap-4">
                  <div className="w-10 h-px bg-foreground/40" />
                  <div className="w-56 h-3 bg-foreground" />
                  <span className="w-24 text-mono text-[10px] uppercase tracking-widest text-primary">06 Base</span>
                </motion.div>
              </motion.div>

              {/* Corner annotation */}
              <div className="absolute -bottom-8 right-0 text-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                scroll ↓ to disassemble
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ============ TRUSTED MARQUEE ============ */}
      <section className="border-y border-foreground/20 py-6 overflow-hidden bg-foreground/[0.03]">
        <div className="flex items-center gap-16 whitespace-nowrap animate-marquee">
          {[...partners, ...partners, ...partners].map((p, i) => (
            <div key={i} className="flex items-center gap-16 text-mono text-sm uppercase tracking-[0.24em] text-muted-foreground">
              <span>{p}</span>
              <span className="text-primary">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ THE PARADOX (editorial spread) ============ */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="eyebrow mb-4">§ 02 — Thesis</div>
              <h2 className="font-display text-5xl lg:text-6xl leading-[0.95] tracking-tight">
                The paradox of <em className="text-primary not-italic">weightlessness.</em>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 space-y-8 text-lg leading-relaxed text-muted-foreground">
              <div className="flex gap-6">
                <span className="text-mono text-[11px] uppercase tracking-[0.2em] text-foreground/50 pt-2 shrink-0">
                  On Earth
                </span>
                <p>
                  Gravity crushes precision bioprinting. Cells sediment, structures
                  collapse, vascularisation fails under 9.8&nbsp;m/s².
                </p>
              </div>
              <div className="flex gap-6">
                <span className="text-mono text-[11px] uppercase tracking-[0.2em] text-primary pt-2 shrink-0">
                  In Space
                </span>
                <p>
                  Surface tension dominates. Bond number drops below 1, enabling
                  impossible geometries and superior tissue architectures.
                </p>
              </div>
              <p className="font-display text-3xl leading-tight text-foreground pt-4 border-t border-foreground/15">
                What's impossible on Earth becomes routine 400 km above it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CAPABILITIES GRID ============ */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex justify-between items-end mb-12 border-b border-foreground/20 pb-6">
            <div>
              <div className="eyebrow mb-3">§ 03 — Capabilities</div>
              <h2 className="font-display text-5xl lg:text-6xl tracking-tight">The instruments.</h2>
            </div>
            <div className="text-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground hidden md:block">
              05 modules
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/15">
            {[
              { to: "/physics", num: "01", icon: Beaker, title: "Microgravity Physics", desc: "Bond, Capillary, Weber numbers. Earth vs Space comparisons." },
              { to: "/calculator", num: "02", icon: Calculator, title: "Bioprinting Calculator", desc: "Interactive protocol generator with stability analysis." },
              { to: "/ai-assistant", num: "03", icon: Brain, title: "AI Assistant", desc: "Chat powered by a curated research knowledge base." },
              { to: "/technology", num: "04", icon: Zap, title: "Technology Stack", desc: "μSTE, FRESH, EWOD, and ISS BFF experiments." },
              { to: "/physics", num: "05", icon: Shield, title: "Mission Ready", desc: "Built on proven ISS experiments and NASA HRP research." },
            ].map((c, i) => (
              <motion.div
                key={c.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={c.to}
                  className="group block bg-background hover:bg-card p-8 h-full transition-colors duration-300 relative"
                >
                  <div className="flex justify-between items-start mb-16">
                    <span className="text-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                      / {c.num}
                    </span>
                    <c.icon className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" strokeWidth={1.25} />
                  </div>
                  <h3 className="font-display text-2xl leading-tight tracking-tight mb-3 group-hover:text-primary transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[28ch]">
                    {c.desc}
                  </p>
                  <ArrowUpRight className="absolute bottom-6 right-6 h-4 w-4 text-foreground/40 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </Link>
              </motion.div>
            ))}
            {/* Filler cell to align grid */}
            <div className="hidden lg:block bg-background" />
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="eyebrow mb-6">§ 04 — Begin</div>
          <h2 className="font-display text-6xl md:text-8xl leading-[0.95] tracking-tight">
            Print an organ. <br />
            <em className="text-primary not-italic">In orbit.</em>
          </h2>
          <p className="mt-8 text-lg text-muted-foreground max-w-lg mx-auto">
            Start with a calculation, or talk to the assistant.
          </p>
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <Link to="/calculator">
              <Button
                size="lg"
                className="h-12 px-6 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 gap-3 text-mono text-[11px] uppercase tracking-[0.18em]"
              >
                <Calculator className="h-4 w-4" /> Start Calculating
              </Button>
            </Link>
            <Link to="/ai-assistant">
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-6 rounded-none border-foreground/40 gap-3 text-mono text-[11px] uppercase tracking-[0.18em]"
              >
                <Brain className="h-4 w-4" /> Ask the Assistant
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
