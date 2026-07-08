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
