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
  type BioprintingInputs,
  type CalculationResults,
} from "@/lib/bioprinting";
import { exportCalculationPdf } from "@/lib/pdf";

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
  const [resultInputs, setResultInputs] = useState<BioprintingInputs | null>(null);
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
      const usedInputs: BioprintingInputs = { tissueType, ...nums };
      const computed = computeProtocol(usedInputs);
      setResults(computed);
      setResultInputs(usedInputs);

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
    setResultInputs(null);
  };

  const exportProtocol = () => {
    if (!results || !resultInputs) return;
    try {
      exportCalculationPdf(resultInputs, results);
      toast({ title: "Export Complete", description: "Protocol PDF ready — save it from the print dialog." });
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Export Error",
        description: "Failed to export protocol.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">
            <span className="text-gradient">Bioprinting</span> Calculator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Interactive protocol generator with dimensionless analysis
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <Card className="p-8 border-muted shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CalcIcon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">Parameters</h2>
              </div>

              <motion.div 
                className="space-y-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div variants={staggerItem}>
                  <Label htmlFor="tissue">Tissue Type</Label>
                  <Select value={tissueType} onValueChange={handleTissueChange}>
                    <SelectTrigger id="tissue">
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
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Label htmlFor="viscosity">Bioink Viscosity (Pa·s)</Label>
                  <Input
                    id="viscosity"
                    type="number"
                    step="0.01"
                    value={viscosity}
                    onChange={(e) => setViscosity(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Range: 0.01 - 1.0 Pa·s</p>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Label htmlFor="size">Print Size (mm)</Label>
                  <Input
                    id="size"
                    type="number"
                    step="1"
                    value={printSize}
                    onChange={(e) => setPrintSize(e.target.value)}
                  />
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Label htmlFor="nozzle">Nozzle Diameter (μm)</Label>
                  <Input
                    id="nozzle"
                    type="number"
                    step="10"
                    value={nozzleDiameter}
                    onChange={(e) => setNozzleDiameter(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Common: 100-400 μm</p>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Label htmlFor="temp">Temperature (°C)</Label>
                  <Input
                    id="temp"
                    type="number"
                    step="1"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                  />
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Label htmlFor="gravity">Gravity (m/s²)</Label>
                  <Input
                    id="gravity"
                    type="number"
                    step="0.000001"
                    value={gravity}
                    onChange={(e) => setGravity(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">ISS: 1×10⁻⁶, Earth: 9.8</p>
                </motion.div>

                <motion.div className="flex gap-2 pt-4" variants={staggerItem}>
                  <motion.div className="flex-1" whileHover={buttonHover} whileTap={buttonTap}>
                    <Button 
                      onClick={calculateProtocol} 
                      className="w-full" 
                      disabled={isCalculating}
                    >
                      <CalcIcon className="h-4 w-4 mr-2" />
                      {isCalculating ? "Calculating..." : "Calculate"}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={buttonHover} whileTap={buttonTap}>
                    <Button onClick={resetForm} variant="outline">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </Card>
          </motion.div>

          {/* Results */}
          <motion.div 
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInScale}
          >
            {results ? (
              <>
                <Card className="p-8 border-muted shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">Results</h2>
                    <Button onClick={exportProtocol} size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>

                  <motion.div 
                    className="space-y-6"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                  <motion.div 
                    className="p-4 bg-primary/5 border border-primary/20 rounded-lg" 
                    variants={staggerItem}
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px hsla(215, 85%, 55%, 0.3)" }}
                  >
                    <div className="text-sm text-muted-foreground mb-1">Environment</div>
                    <div className="text-xl font-semibold text-primary">{results.flowRegime}</div>
                  </motion.div>

                    <motion.div variants={staggerItem}>
                      <h3 className="font-semibold mb-3">Dimensionless Numbers</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <span className="text-sm">Bond Number</span>
                          <span className="font-mono text-primary">{results.bondNumber.toExponential(3)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <span className="text-sm">Capillary Number</span>
                          <span className="font-mono text-secondary">{results.capillaryNumber.toExponential(3)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <span className="text-sm">Weber Number</span>
                          <span className="font-mono text-accent">{results.weberNumber.toExponential(3)}</span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </Card>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="p-8 border-primary/20 bg-primary/5 shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gradient">
                      Recommended Protocol
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="font-medium">Print Speed:</span>
                        <span className="font-mono text-primary">{results.printSpeed.toFixed(3)} mm/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Pressure:</span>
                        <span className="font-mono text-secondary">{results.extrusionPressure.toFixed(1)} kPa</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Cell Viability:</span>
                        <span className={`font-mono ${results.cellViability > 90 ? 'text-primary' : 'text-accent'}`}>
                          {results.cellViability.toFixed(1)}%
                        </span>
                      </div>
                      <div className="pt-3 border-t border-border">
                        <div className="text-sm text-muted-foreground mb-1">Stability Assessment:</div>
                        <div className="text-sm font-medium">{results.stability}</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </>
            ) : (
              <Card className="p-12 border-muted text-center">
                <CalcIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Enter parameters and click Calculate to generate your bioprinting protocol
                </p>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
