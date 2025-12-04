import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, Droplet, Waves, TrendingDown, Wind, Repeat } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, fadeInScale, staggerContainer, staggerItem } from "@/lib/animations";

export default function Physics() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative">
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h1 className="font-orbitron font-black text-5xl md:text-7xl mb-6 tracking-tight">
            <span className="text-gradient-neon drop-shadow-[0_0_30px_rgba(0,255,255,0.6)]">Microgravity Bioprinting</span> Physics
          </h1>
          <p className="text-xl font-montserrat text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Understanding the fundamental dimensionless numbers and physical phenomena that make microgravity superior for 3D bioprinting
          </p>
        </motion.div>

        {/* Gravity: The Enemy */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInScale}
        >
          <Card className="backdrop-blur-xl bg-card/70 p-10 md:p-12 mb-12 border-2 border-destructive/50 hover:border-destructive transition-all shadow-2xl shadow-destructive/20">
            <h2 className="font-orbitron font-black text-3xl md:text-4xl mb-6 text-destructive drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]">
              Gravity is the Enemy: Why Earth Fails
            </h2>
            <div className="space-y-4 text-foreground/70 font-inter">
              <p className="text-lg">
                On Earth, gravitational acceleration (g = 9.8 m/s²) creates fundamental limitations in bioprinting:
              </p>
              <motion.ul 
                className="list-none space-y-3 ml-0"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.li className="flex items-start gap-3" variants={staggerItem}>
                  <span className="text-destructive font-bold text-xl">•</span>
                  <span><span className="text-foreground font-bold font-montserrat">Cell Sedimentation:</span> Cells settle to the bottom of bioink suspensions before printing completes</span>
                </motion.li>
                <motion.li className="flex items-start gap-3" variants={staggerItem}>
                  <span className="text-destructive font-bold text-xl">•</span>
                  <span><span className="text-foreground font-bold font-montserrat">Structural Collapse:</span> Printed constructs deform under their own weight</span>
                </motion.li>
                <motion.li className="flex items-start gap-3" variants={staggerItem}>
                  <span className="text-destructive font-bold text-xl">•</span>
                  <span><span className="text-foreground font-bold font-montserrat">Limited Geometries:</span> Complex overhangs and hollow structures fail due to gravity-driven instabilities</span>
                </motion.li>
                <motion.li className="flex items-start gap-3" variants={staggerItem}>
                  <span className="text-destructive font-bold text-xl">•</span>
                  <span><span className="text-foreground font-bold font-montserrat">Poor Vascularization:</span> Cannot maintain open channels for blood vessel networks</span>
                </motion.li>
                <motion.li className="flex items-start gap-3" variants={staggerItem}>
                  <span className="text-destructive font-bold text-xl">•</span>
                  <span><span className="text-foreground font-bold font-montserrat">Reduced Viability:</span> Mechanical stress from gravity reduces cell survival rates</span>
                </motion.li>
              </motion.ul>
            </div>
          </Card>
        </motion.div>

        {/* Dimensionless Numbers */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Tabs defaultValue="bond" className="mb-16">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 backdrop-blur-xl bg-card/70 border-2 border-primary/40 p-2 rounded-2xl shadow-xl">
              <TabsTrigger value="bond" className="font-montserrat font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg">Bond Number</TabsTrigger>
              <TabsTrigger value="capillary" className="font-montserrat font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">Capillary</TabsTrigger>
              <TabsTrigger value="weber" className="font-montserrat font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">Weber</TabsTrigger>
              <TabsTrigger value="sedimentation" className="font-montserrat font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">Sedimentation</TabsTrigger>
              <TabsTrigger value="shear" className="font-montserrat font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">Shear Rate</TabsTrigger>
              <TabsTrigger value="reynolds" className="font-montserrat font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">Reynolds</TabsTrigger>
            </TabsList>

            <TabsContent value="bond">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="backdrop-blur-xl bg-card/70 p-10 border-2 border-primary/50 hover:border-primary transition-all shadow-2xl shadow-primary/20 glow-cyan">
                  <div className="flex items-start gap-5 mb-8">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 shadow-xl shadow-primary/30">
                      <Target className="h-10 w-10 text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.9)]" />
                    </div>
                    <div>
                      <h3 className="font-orbitron font-black text-3xl mb-3 text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">Bond Number (Bo)</h3>
                      <p className="text-foreground/70 text-lg font-inter">
                        Ratio of gravitational forces to surface tension forces
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-lg font-mono mb-4">Bo = (ρ × g × L²) / σ</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-primary font-semibold">ρ:</span> Fluid density (kg/m³)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">g:</span> Gravitational acceleration (m/s²)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">L:</span> Characteristic length (m)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">σ:</span> Surface tension (N/m)
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 glass-card border-destructive/30">
                        <h4 className="font-bold text-lg mb-3 text-destructive">On Earth (1g)</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Bo ≫ 1: Gravity dominates, causing:
                        </p>
                        <ul className="text-sm space-y-2 text-muted-foreground">
                          <li>• Droplet deformation</li>
                          <li>• Structural instability</li>
                          <li>• Cell settling</li>
                          <li>• Poor shape retention</li>
                        </ul>
                      </div>

                      <div className="p-6 glass-card border-primary/30">
                        <h4 className="font-bold text-lg mb-3 text-primary">In Microgravity (10⁻⁶g)</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Bo ≪ 1: Surface tension dominates, enabling:
                        </p>
                        <ul className="text-sm space-y-2 text-muted-foreground">
                          <li>• Perfect spherical droplets</li>
                          <li>• Self-assembly via surface forces</li>
                          <li>• Stable complex geometries</li>
                          <li>• Precise morphology control</li>
                        </ul>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm">
                        <span className="font-semibold text-primary">Critical Insight:</span> In microgravity, Bo drops from ~1000 to ~0.001,
                        reducing gravitational effects by 6 orders of magnitude. Surface tension becomes the dominant force.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="capillary">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="glass-card p-8 border-primary/30">
                  <div className="flex items-start gap-4 mb-6">
                    <Droplet className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-orbitron font-bold text-2xl mb-2">Capillary Number (Ca)</h3>
                      <p className="text-muted-foreground">
                        Ratio of viscous forces to surface tension forces
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-lg font-mono mb-4">Ca = (μ × v) / σ</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-primary font-semibold">μ:</span> Dynamic viscosity (Pa·s)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">v:</span> Flow velocity (m/s)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">σ:</span> Surface tension (N/m)
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-6 glass-card border-primary/30">
                        <h4 className="font-bold text-lg mb-3">Flow Regime Classification</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex items-start gap-3">
                            <div className="w-24 flex-shrink-0 font-mono text-primary">Ca ≪ 0.01</div>
                            <div className="text-muted-foreground">Surface tension dominates. Ideal for scaffold-free printing and droplet fusion.</div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-24 flex-shrink-0 font-mono text-accent">0.01 &lt; Ca &lt; 1</div>
                            <div className="text-muted-foreground">Balanced regime. Optimal for extrusion-based bioprinting with controlled flow.</div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-24 flex-shrink-0 font-mono text-destructive">Ca ≫ 1</div>
                            <div className="text-muted-foreground">Viscous forces dominate. Risk of cell damage from high shear stress.</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
                        <p className="text-sm">
                          <span className="font-semibold text-secondary">Microgravity Advantage:</span> Without gravity-driven flow,
                          capillary action becomes the primary transport mechanism, enabling precise fluid manipulation through surface
                          tension gradients (EWOD - electrowetting on dielectric).
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="weber">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="glass-card p-8 border-primary/30">
                  <div className="flex items-start gap-4 mb-6">
                    <Waves className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-orbitron font-bold text-2xl mb-2">Weber Number (We)</h3>
                      <p className="text-muted-foreground">
                        Ratio of inertial forces to surface tension forces
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-lg font-mono mb-4">We = (ρ × v² × L) / σ</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-primary font-semibold">ρ:</span> Fluid density (kg/m³)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">v:</span> Flow velocity (m/s)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">L:</span> Characteristic length (m)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">σ:</span> Surface tension (N/m)
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 glass-card">
                        <h4 className="font-bold text-lg mb-3">Droplet Formation</h4>
                        <div className="space-y-3 text-sm text-muted-foreground">
                          <p><span className="text-primary font-semibold">We &lt; 1:</span> Surface tension prevents droplet breakup. Stable jet formation.</p>
                          <p><span className="text-accent font-semibold">We ≈ 1-10:</span> Controlled droplet generation. Optimal for inkjet bioprinting.</p>
                          <p><span className="text-destructive font-semibold">We &gt; 10:</span> Inertia dominates. Uncontrolled splashing and satellite droplets.</p>
                        </div>
                      </div>

                      <div className="p-6 glass-card">
                        <h4 className="font-bold text-lg mb-3">Microgravity Impact</h4>
                        <div className="space-y-3 text-sm text-muted-foreground">
                          <p>Without gravitational acceleration, We values are significantly lower for the same velocity.</p>
                          <p className="text-primary">This enables:</p>
                          <ul className="space-y-1 ml-4">
                            <li>• Slower, gentler printing speeds</li>
                            <li>• Reduced mechanical stress on cells</li>
                            <li>• Higher viability post-printing</li>
                            <li>• Precise droplet size control</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="sedimentation">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="glass-card p-8 border-primary/30">
                  <div className="flex items-start gap-4 mb-6">
                    <TrendingDown className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-orbitron font-bold text-2xl mb-2">Sedimentation Velocity</h3>
                      <p className="text-muted-foreground">
                        Terminal velocity of cells falling through bioink under gravity (Stokes' Law)
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-lg font-mono mb-4">v_s = (2 × r² × Δρ × g) / (9 × μ)</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-primary font-semibold">r:</span> Cell radius (m)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">Δρ:</span> Density difference (kg/m³)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">g:</span> Gravitational acceleration (m/s²)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">μ:</span> Dynamic viscosity (Pa·s)
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 glass-card border-destructive/30">
                        <h4 className="font-bold text-lg mb-3 text-destructive">Earth Problem</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          With g = 9.8 m/s², cells sediment rapidly:
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Hepatocyte (15 μm):</span>
                            <span className="font-mono text-destructive">~3 μm/s</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Cardiomyocyte (20 μm):</span>
                            <span className="font-mono text-destructive">~5 μm/s</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Time to settle 1mm:</span>
                            <span className="font-mono text-destructive">~5-10 min</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-4">
                          Result: Non-uniform cell distribution, gradient formation, failed constructs
                        </p>
                      </div>

                      <div className="p-6 glass-card border-primary/30">
                        <h4 className="font-bold text-lg mb-3 text-primary">Microgravity Solution</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          With g = 10⁻⁶ m/s², sedimentation is eliminated:
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Sedimentation rate:</span>
                            <span className="font-mono text-primary">~10⁻⁶ slower</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Cell distribution:</span>
                            <span className="font-mono text-primary">Uniform</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Print time limit:</span>
                            <span className="font-mono text-primary">Hours-days</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-4">
                          Result: Perfect cell distribution maintained throughout printing process
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="shear">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="glass-card p-8 border-primary/30">
                  <div className="flex items-start gap-4 mb-6">
                    <Wind className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-orbitron font-bold text-2xl mb-2">Wall Shear Rate</h3>
                      <p className="text-muted-foreground">
                        Rate of fluid deformation at nozzle walls - critical for cell survival
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-lg font-mono mb-4">γ_w = (4 × Q) / (π × r³)</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-primary font-semibold">γ_w:</span> Wall shear rate (s⁻¹)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">Q:</span> Volumetric flow rate (m³/s)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">r:</span> Nozzle radius (m)
                        </div>
                      </div>
                    </div>

                    <div className="p-6 glass-card border-accent/30">
                      <h4 className="font-bold text-lg mb-4">Cell Viability vs Shear Rate</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-32 font-mono text-primary">&lt; 100 s⁻¹</div>
                          <div className="flex-1 h-4 bg-primary/30 rounded"></div>
                          <div className="w-20 text-right">~95%</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-32 font-mono text-accent">100-500 s⁻¹</div>
                          <div className="flex-1 h-4 bg-accent/30 rounded" style={{width: '80%'}}></div>
                          <div className="w-20 text-right">~85%</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-32 font-mono text-secondary">500-1000 s⁻¹</div>
                          <div className="flex-1 h-4 bg-secondary/30 rounded" style={{width: '65%'}}></div>
                          <div className="w-20 text-right">~70%</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-32 font-mono text-destructive">&gt; 1000 s⁻¹</div>
                          <div className="flex-1 h-4 bg-destructive/30 rounded" style={{width: '40%'}}></div>
                          <div className="w-20 text-right">&lt;60%</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm">
                        <span className="font-semibold text-primary">Microgravity Benefit:</span> Without gravity-driven pressure requirements,
                        lower extrusion pressures can be used, reducing wall shear rates and improving cell viability by 10-30%.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="reynolds">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="glass-card p-8 border-primary/30">
                  <div className="flex items-start gap-4 mb-6">
                    <Repeat className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-orbitron font-bold text-2xl mb-2">Reynolds Number</h3>
                      <p className="text-muted-foreground">
                        Ratio of inertial forces to viscous forces - determines flow regime
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-lg font-mono mb-4">Re = (ρ × v × D) / μ</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-primary font-semibold">ρ:</span> Fluid density (kg/m³)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">v:</span> Flow velocity (m/s)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">D:</span> Nozzle diameter (m)
                        </div>
                        <div>
                          <span className="text-primary font-semibold">μ:</span> Dynamic viscosity (Pa·s)
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-6 glass-card border-primary/30">
                        <h4 className="font-bold text-lg mb-3 text-primary">Re &lt; 1</h4>
                        <p className="text-sm text-muted-foreground mb-2">Stokes Flow (Creeping)</p>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          <li>• Viscous forces dominate</li>
                          <li>• Highly predictable</li>
                          <li>• Ideal for bioprinting</li>
                        </ul>
                      </div>
                      <div className="p-6 glass-card border-accent/30">
                        <h4 className="font-bold text-lg mb-3 text-accent">1 &lt; Re &lt; 2000</h4>
                        <p className="text-sm text-muted-foreground mb-2">Laminar Flow</p>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          <li>• Orderly flow layers</li>
                          <li>• Good controllability</li>
                          <li>• Standard printing regime</li>
                        </ul>
                      </div>
                      <div className="p-6 glass-card border-destructive/30">
                        <h4 className="font-bold text-lg mb-3 text-destructive">Re &gt; 2000</h4>
                        <p className="text-sm text-muted-foreground mb-2">Turbulent Flow</p>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          <li>• Chaotic mixing</li>
                          <li>• Unpredictable deposition</li>
                          <li>• Avoid in bioprinting</li>
                        </ul>
                      </div>
                    </div>

                    <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
                      <p className="text-sm">
                        <span className="font-semibold text-secondary">Bioprinting Context:</span> Most bioinks are highly viscous (μ = 0.1-10 Pa·s),
                        resulting in Re ≪ 1 (Stokes flow). This ensures laminar, predictable deposition - a key advantage for precision printing.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Microgravity Advantage Summary */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <Card className="backdrop-blur-xl bg-gradient-to-br from-primary/20 via-card/80 to-secondary/20 p-10 md:p-12 border-2 border-primary/30 shadow-2xl shadow-primary/10">
            <h2 className="font-orbitron font-black text-3xl md:text-4xl mb-8 text-center text-gradient-neon">
              The Microgravity Advantage: Summary
            </h2>

            <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer}>
              <motion.div className="p-6 glass-card border-primary/30" variants={staggerItem}>
                <div className="text-4xl font-bold text-primary mb-2">10⁶×</div>
                <div className="font-semibold mb-2">Reduced Gravity</div>
                <p className="text-sm text-muted-foreground">From 9.8 to 10⁻⁶ m/s² eliminates sedimentation</p>
              </motion.div>

              <motion.div className="p-6 glass-card border-secondary/30" variants={staggerItem}>
                <div className="text-4xl font-bold text-secondary mb-2">+35%</div>
                <div className="font-semibold mb-2">Cell Viability</div>
                <p className="text-sm text-muted-foreground">Lower shear stress, no settling damage</p>
              </motion.div>

              <motion.div className="p-6 glass-card border-accent/30" variants={staggerItem}>
                <div className="text-4xl font-bold text-accent mb-2">∞</div>
                <div className="font-semibold mb-2">Geometry Freedom</div>
                <p className="text-sm text-muted-foreground">No collapse, any overhang angle possible</p>
              </motion.div>

              <motion.div className="p-6 glass-card border-nebula/30" variants={staggerItem}>
                <div className="text-4xl font-bold text-nebula mb-2">Bo ≪ 1</div>
                <div className="font-semibold mb-2">Surface Tension Dominates</div>
                <p className="text-sm text-muted-foreground">Self-assembly and perfect droplet formation</p>
              </motion.div>

              <motion.div className="p-6 glass-card border-mission/30" variants={staggerItem}>
                <div className="text-4xl font-bold text-mission mb-2">24/7</div>
                <div className="font-semibold mb-2">Extended Print Time</div>
                <p className="text-sm text-muted-foreground">No time pressure from sedimentation</p>
              </motion.div>

              <motion.div className="p-6 glass-card border-primary/30" variants={staggerItem}>
                <div className="text-4xl font-bold text-primary mb-2">3D</div>
                <div className="font-semibold mb-2">True Vascularization</div>
                <p className="text-sm text-muted-foreground">Open channels maintain shape for blood vessels</p>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
