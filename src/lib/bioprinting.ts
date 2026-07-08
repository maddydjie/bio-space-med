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
