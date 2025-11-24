import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator as CalcIcon, Download, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ParticleField } from "@/components/ParticleField";

interface CalculationResults {
  bondNumber: number;
  capillaryNumber: number;
  weberNumber: number;
  sedimentationVelocity: number;
  shearRate: number;
  reynoldsNumber: number;
  flowStability: string;
  cellViability: number;
  printSpeed: number;
  extrusionPressure: number;
  regime: string;
}

export default function Calculator() {
  const { toast } = useToast();
  const [tissueType, setTissueType] = useState("liver");
  const [bioinkViscosity, setBioinkViscosity] = useState("0.1");
  const [targetSize, setTargetSize] = useState("10");
  const [nozzleDiameter, setNozzleDiameter] = useState("200");
  const [temperature, setTemperature] = useState("37");
  const [gravity, setGravity] = useState("0.000001");
  const [results, setResults] = useState<CalculationResults | null>(null);

  const calculateProtocol = () => {
    // Convert inputs
    const mu = parseFloat(bioinkViscosity); // Pa·s
    const L = parseFloat(targetSize) / 1000; // mm to m
    const d = parseFloat(nozzleDiameter) / 1000000; // μm to m
    const r = d / 2;
    const g = parseFloat(gravity); // m/s²
    const T = parseFloat(temperature);

    // Constants
    const rho = 1050; // kg/m³ (typical bioink density)
    const sigma = 0.05; // N/m (typical surface tension)
    const deltaRho = 50; // kg/m³ (cell-medium density difference)
    const cellRadius = 10e-6; // m (typical cell radius 10 μm)

    // Calculate print speed based on microgravity (lower speeds optimal)
    const v = g < 0.01 ? 0.001 : 0.005; // m/s

    // Dimensionless numbers
    const Bo = (rho * g * L * L) / sigma;
    const Ca = (mu * v) / sigma;
    const We = (rho * v * v * L) / sigma;
    const vs = (2 * cellRadius * cellRadius * deltaRho * g) / (9 * mu);
    const Q = Math.PI * r * r * v;
    const gamma = (4 * Q) / (Math.PI * Math.pow(r, 3));
    const Re = (rho * v * d) / mu;

    // Flow stability assessment
    let stability = "Unknown";
    if (Bo < 0.1 && Ca < 0.1 && Re < 2300) {
      stability = "Excellent - Surface tension dominated, laminar flow";
    } else if (Bo < 1 && Ca < 1 && Re < 2300) {
      stability = "Good - Stable with moderate control required";
    } else if (Bo < 10 && Re < 2300) {
      stability = "Fair - Requires careful monitoring";
    } else {
      stability = "Poor - Not recommended for precision bioprinting";
    }

    // Cell viability estimation based on shear rate
    let viability = 100;
    if (gamma > 5000) {
      viability = 75 - (gamma - 5000) / 100;
    } else if (gamma > 1000) {
      viability = 95 - (gamma - 1000) / 200;
    }
    viability = Math.max(70, Math.min(100, viability));

    // Regime classification
    let regime = "";
    if (g < 0.0001) {
      regime = "Microgravity (ISS-like)";
    } else if (g < 0.01) {
      regime = "Reduced Gravity";
    } else {
      regime = "Earth Gravity (1g)";
    }

    // Extrusion pressure estimation (Hagen-Poiseuille)
    const L_nozzle = 0.01; // 10mm nozzle length assumption
    const pressure = (8 * mu * Q * L_nozzle) / (Math.PI * Math.pow(r, 4)) / 1000; // kPa

    setResults({
      bondNumber: Bo,
      capillaryNumber: Ca,
      weberNumber: We,
      sedimentationVelocity: vs,
      shearRate: gamma,
      reynoldsNumber: Re,
      flowStability: stability,
      cellViability: viability,
      printSpeed: v * 1000, // convert to mm/s
      extrusionPressure: pressure,
      regime: regime,
    });

    toast({
      title: "Protocol Calculated",
      description: "Bioprinting parameters have been computed successfully.",
    });
  };

  const resetForm = () => {
    setTissueType("liver");
    setBioinkViscosity("0.1");
    setTargetSize("10");
    setNozzleDiameter("200");
    setTemperature("37");
    setGravity("0.000001");
    setResults(null);
  };

  const exportProtocol = () => {
    if (!results) return;

    const protocol = `
BioSpaceMed AI - Bioprinting Protocol Report
=============================================

INPUT PARAMETERS:
- Tissue Type: ${tissueType.charAt(0).toUpperCase() + tissueType.slice(1)}
- Bioink Viscosity: ${bioinkViscosity} Pa·s
- Target Print Size: ${targetSize} mm
- Nozzle Diameter: ${nozzleDiameter} μm
- Temperature: ${temperature}°C
- Gravity: ${gravity} m/s² (${results.regime})

DIMENSIONLESS NUMBERS:
- Bond Number (Bo): ${results.bondNumber.toExponential(3)}
- Capillary Number (Ca): ${results.capillaryNumber.toExponential(3)}
- Weber Number (We): ${results.weberNumber.toExponential(3)}
- Reynolds Number (Re): ${results.reynoldsNumber.toFixed(2)}

PHYSICAL PARAMETERS:
- Sedimentation Velocity: ${results.sedimentationVelocity.toExponential(3)} m/s
- Shear Rate: ${results.shearRate.toFixed(0)} s⁻¹

RECOMMENDED PROTOCOL:
- Print Speed: ${results.printSpeed.toFixed(3)} mm/s
- Extrusion Pressure: ${results.extrusionPressure.toFixed(1)} kPa
- Expected Cell Viability: ${results.cellViability.toFixed(1)}%
- Flow Stability: ${results.flowStability}

SCIENTIFIC JUSTIFICATION:
${results.regime === "Microgravity (ISS-like)" 
  ? "In microgravity environment, Bond number << 1 indicates surface tension dominance. Sedimentation is negligible, allowing extended fabrication time. Lower print speeds reduce shear stress while maintaining precision."
  : "In Earth gravity, careful parameter control is required. Higher viscosity and print speed may be needed to overcome gravitational effects. Consider RPM or diamagnetic levitation to simulate microgravity conditions."}

Generated by BioSpaceMed AI
© 2025 BioSpaceMed AI Research Platform
This is a research tool - not a clinical device
`;

    const blob = new Blob([protocol], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bioprinting-protocol-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Protocol Exported",
      description: "Your bioprinting protocol has been downloaded.",
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative">
      <ParticleField />
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h1 className="font-orbitron font-black text-5xl md:text-7xl mb-6 tracking-tight">
            <span className="text-gradient-neon drop-shadow-[0_0_30px_rgba(0,255,255,0.6)]">Bioprinting</span> Calculator
          </h1>
          <p className="text-xl font-montserrat text-foreground/80 max-w-3xl mx-auto">
            Interactive protocol generator with dimensionless number calculations, stability analysis, and optimized parameters
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card className="backdrop-blur-xl bg-card/70 p-10 border-2 border-primary/50 hover:border-primary transition-all shadow-2xl shadow-primary/20 glow-cyan">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 shadow-xl shadow-primary/30">
                <CalcIcon className="h-10 w-10 text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.9)]" />
              </div>
              <h2 className="font-orbitron font-black text-3xl text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">Input Parameters</h2>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="tissue">Tissue Type</Label>
                <Select value={tissueType} onValueChange={setTissueType}>
                  <SelectTrigger id="tissue" className="glass-card border-primary/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="liver">Liver Tissue</SelectItem>
                    <SelectItem value="cardiac">Cardiac Tissue</SelectItem>
                    <SelectItem value="skin">Skin Tissue</SelectItem>
                    <SelectItem value="bone">Bone Tissue</SelectItem>
                    <SelectItem value="cartilage">Cartilage</SelectItem>
                    <SelectItem value="vascular">Vascular Tissue</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="viscosity">Bioink Viscosity (Pa·s)</Label>
                <Input
                  id="viscosity"
                  type="number"
                  step="0.01"
                  value={bioinkViscosity}
                  onChange={(e) => setBioinkViscosity(e.target.value)}
                  className="glass-card border-primary/30"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Typical range: 0.01 - 1.0 Pa·s
                </p>
              </div>

              <div>
                <Label htmlFor="size">Target Print Size (mm)</Label>
                <Input
                  id="size"
                  type="number"
                  step="1"
                  value={targetSize}
                  onChange={(e) => setTargetSize(e.target.value)}
                  className="glass-card border-primary/30"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Characteristic length scale
                </p>
              </div>

              <div>
                <Label htmlFor="nozzle">Nozzle Diameter (μm)</Label>
                <Input
                  id="nozzle"
                  type="number"
                  step="10"
                  value={nozzleDiameter}
                  onChange={(e) => setNozzleDiameter(e.target.value)}
                  className="glass-card border-primary/30"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Common: 100-400 μm
                </p>
              </div>

              <div>
                <Label htmlFor="temp">Temperature (°C)</Label>
                <Input
                  id="temp"
                  type="number"
                  step="1"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  className="glass-card border-primary/30"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Physiological: 37°C
                </p>
              </div>

              <div>
                <Label htmlFor="gravity">Gravitational Acceleration (m/s²)</Label>
                <Input
                  id="gravity"
                  type="number"
                  step="0.000001"
                  value={gravity}
                  onChange={(e) => setGravity(e.target.value)}
                  className="glass-card border-primary/30"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  ISS: 1×10⁻⁶, Earth: 9.8
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={calculateProtocol} className="flex-1 gap-2 glow-cyan">
                  <CalcIcon className="h-4 w-4" />
                  Calculate Protocol
                </Button>
                <Button onClick={resetForm} variant="outline" className="border-primary/50">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Results Display */}
          <div className="space-y-6">
            {results ? (
              <>
                <Card className="glass-card p-8 border-primary/30">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-orbitron font-bold text-2xl">Results</h2>
                    <Button onClick={exportProtocol} size="sm" variant="outline" className="gap-2 border-primary/50">
                      <Download className="h-4 w-4" />
                      Export
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Environment</div>
                      <div className="text-xl font-bold text-primary">{results.regime}</div>
                    </div>

                    <div>
                      <h3 className="font-bold mb-3">Dimensionless Numbers</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 glass-card rounded">
                          <span className="text-sm">Bond Number (Bo)</span>
                          <span className="font-mono text-primary">{results.bondNumber.toExponential(3)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 glass-card rounded">
                          <span className="text-sm">Capillary Number (Ca)</span>
                          <span className="font-mono text-secondary">{results.capillaryNumber.toExponential(3)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 glass-card rounded">
                          <span className="text-sm">Weber Number (We)</span>
                          <span className="font-mono text-accent">{results.weberNumber.toExponential(3)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 glass-card rounded">
                          <span className="text-sm">Reynolds Number (Re)</span>
                          <span className="font-mono text-nebula">{results.reynoldsNumber.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold mb-3">Physical Parameters</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 glass-card rounded">
                          <span className="text-sm">Sedimentation Velocity</span>
                          <span className="font-mono">{results.sedimentationVelocity.toExponential(3)} m/s</span>
                        </div>
                        <div className="flex justify-between items-center p-3 glass-card rounded">
                          <span className="text-sm">Shear Rate</span>
                          <span className="font-mono">{results.shearRate.toFixed(0)} s⁻¹</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="glass-card p-8 border-secondary/30 bg-gradient-to-br from-secondary/5 to-primary/5">
                  <h3 className="font-orbitron font-bold text-xl mb-4 text-gradient-neon">
                    Recommended Protocol
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Print Speed:</span>
                      <span className="font-mono text-lg text-primary">{results.printSpeed.toFixed(3)} mm/s</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Extrusion Pressure:</span>
                      <span className="font-mono text-lg text-secondary">{results.extrusionPressure.toFixed(1)} kPa</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Expected Cell Viability:</span>
                      <span className={`font-mono text-lg ${results.cellViability > 90 ? 'text-primary' : results.cellViability > 80 ? 'text-accent' : 'text-destructive'}`}>
                        {results.cellViability.toFixed(1)}%
                      </span>
                    </div>
                    <div className="pt-4 border-t border-primary/20">
                      <div className="text-sm text-muted-foreground mb-2">Flow Stability Assessment:</div>
                      <div className="text-sm font-medium">{results.flowStability}</div>
                    </div>
                  </div>
                </Card>

                <Card className="glass-card p-6 border-primary/30">
                  <h4 className="font-bold mb-3">Scientific Justification</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {results.regime === "Microgravity (ISS-like)"
                      ? "In this microgravity environment, Bond number << 1 indicates surface tension dominance over gravitational forces. Cell sedimentation is negligible, allowing extended fabrication time without cell settling. Lower print speeds reduce shear stress while maintaining precision due to the absence of gravity-driven flow instabilities. Expected high cell viability due to gentle processing conditions."
                      : "In Earth gravity conditions, careful parameter control is required. Higher viscosity and optimized print speed are needed to overcome gravitational effects. Consider using RPM (Random Positioning Machine) or diamagnetic levitation to simulate microgravity conditions for improved results. Bond number > 1 indicates gravity dominance, leading to potential structural collapse and cell sedimentation issues."}
                  </p>
                </Card>
              </>
            ) : (
              <Card className="glass-card p-12 border-primary/30 text-center">
                <CalcIcon className="h-16 w-16 text-primary/50 mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Enter parameters and click Calculate Protocol to see results
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
