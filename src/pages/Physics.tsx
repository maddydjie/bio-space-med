import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, Droplet, Waves, TrendingDown, Wind, Repeat } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";

export default function Physics() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative">
      <ParticleField />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h1 className="font-orbitron font-black text-5xl md:text-7xl mb-6 tracking-tight">
            <span className="text-gradient-neon drop-shadow-[0_0_30px_rgba(0,255,255,0.6)]">Microgravity Bioprinting</span> Physics
          </h1>
          <p className="text-xl font-montserrat text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Understanding the fundamental dimensionless numbers and physical phenomena that make microgravity superior for 3D bioprinting
          </p>
        </div>

        {/* Gravity: The Enemy */}
        <Card className="backdrop-blur-xl bg-card/70 p-10 md:p-12 mb-12 border-2 border-destructive/50 hover:border-destructive transition-all shadow-2xl shadow-destructive/20">
          <h2 className="font-orbitron font-black text-3xl md:text-4xl mb-6 text-destructive drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]">
            Gravity is the Enemy: Why Earth Fails
          </h2>
          <div className="space-y-4 text-foreground/70 font-inter">
            <p className="text-lg">
              On Earth, gravitational acceleration (g = 9.8 m/s²) creates fundamental limitations in bioprinting:
            </p>
            <ul className="list-none space-y-3 ml-0">
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold text-xl">•</span>
                <span><span className="text-foreground font-bold font-montserrat">Cell Sedimentation:</span> Cells settle to the bottom of bioink suspensions before printing completes</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold text-xl">•</span>
                <span><span className="text-foreground font-bold font-montserrat">Structural Collapse:</span> Printed constructs deform under their own weight</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold text-xl">•</span>
                <span><span className="text-foreground font-bold font-montserrat">Limited Geometries:</span> Complex overhangs and hollow structures fail due to gravity-driven instabilities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold text-xl">•</span>
                <span><span className="text-foreground font-bold font-montserrat">Poor Vascularization:</span> Cannot maintain open channels for blood vessel networks</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold text-xl">•</span>
                <span><span className="text-foreground font-bold font-montserrat">Reduced Viability:</span> Mechanical stress from gravity reduces cell survival rates</span>
              </li>
            </ul>
          </div>
        </Card>

        {/* Dimensionless Numbers */}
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
          </TabsContent>

          <TabsContent value="capillary">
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
          </TabsContent>

          <TabsContent value="weber">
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
          </TabsContent>

          <TabsContent value="sedimentation">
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
                      Result: Non-uniform cell distribution, gradient formation, failed prints
                    </p>
                  </div>

                  <div className="p-6 glass-card border-primary/30">
                    <h4 className="font-bold text-lg mb-3 text-primary">Microgravity Solution</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      With g = 10⁻⁶ m/s², sedimentation becomes negligible:
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">v_s reduction:</span>
                        <span className="font-mono text-primary">10⁶ times slower</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Effective v_s:</span>
                        <span className="font-mono text-primary">~3 nm/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time to settle 1mm:</span>
                        <span className="font-mono text-primary">~10 years</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Result: Perfect cell suspension, unlimited working time, homogeneous distribution
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-sm">
                    <span className="font-semibold text-primary">Critical Advantage:</span> In microgravity, cells remain uniformly
                    distributed throughout the bioink for hours to days, eliminating the need for rapid printing and enabling
                    complex, multi-step fabrication processes.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="shear">
            <Card className="glass-card p-8 border-primary/30">
              <div className="flex items-start gap-4 mb-6">
                <Wind className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-orbitron font-bold text-2xl mb-2">Shear Rate (γ̇)</h3>
                  <p className="text-muted-foreground">
                    Rate of change of velocity gradient in flowing bioink - critical for cell viability
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-muted/50 rounded-lg">
                  <p className="text-lg font-mono mb-4">γ̇ = (4 × Q) / (π × r³)</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-primary font-semibold">Q:</span> Volumetric flow rate (m³/s)
                    </div>
                    <div>
                      <span className="text-primary font-semibold">r:</span> Nozzle radius (m)
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Also: τ = μ × γ̇ (shear stress = viscosity × shear rate)
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 glass-card">
                    <h4 className="font-bold text-lg mb-3">Cell Viability Thresholds</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <div className="w-32 flex-shrink-0 font-mono text-primary">γ̇ &lt; 1000 s⁻¹</div>
                        <div className="text-muted-foreground">Safe zone. &gt;95% viability. Minimal mechanical stress.</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-32 flex-shrink-0 font-mono text-accent">1000-5000 s⁻¹</div>
                        <div className="text-muted-foreground">Caution zone. 85-95% viability. Some membrane damage possible.</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-32 flex-shrink-0 font-mono text-destructive">γ̇ &gt; 5000 s⁻¹</div>
                        <div className="text-muted-foreground">Danger zone. &lt;85% viability. Significant cell death and lysis.</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 glass-card border-primary/30">
                      <h4 className="font-bold mb-3">Nozzle Size Impact</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Shear rate scales with 1/r³, so nozzle diameter is critical:
                      </p>
                      <div className="space-y-2 text-xs font-mono">
                        <div>200 μm nozzle → γ̇ ≈ 1000 s⁻¹</div>
                        <div>100 μm nozzle → γ̇ ≈ 8000 s⁻¹</div>
                        <div>50 μm nozzle → γ̇ ≈ 64000 s⁻¹</div>
                      </div>
                    </div>

                    <div className="p-6 glass-card border-primary/30">
                      <h4 className="font-bold mb-3">Microgravity Benefit</h4>
                      <p className="text-sm text-muted-foreground">
                        Lower required print speeds in μg mean lower flow rates (Q), directly reducing shear rate
                        for the same nozzle size. This enables:
                      </p>
                      <ul className="text-sm space-y-1 mt-3 text-muted-foreground">
                        <li>• Smaller nozzles (better resolution)</li>
                        <li>• Higher cell viability</li>
                        <li>• Gentler extrusion process</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="reynolds">
            <Card className="glass-card p-8 border-primary/30">
              <div className="flex items-start gap-4 mb-6">
                <Repeat className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-orbitron font-bold text-2xl mb-2">Reynolds Number (Re)</h3>
                  <p className="text-muted-foreground">
                    Ratio of inertial forces to viscous forces - determines flow regime
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-muted/50 rounded-lg">
                  <p className="text-lg font-mono mb-4">Re = (ρ × v × d) / μ</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-primary font-semibold">ρ:</span> Fluid density (kg/m³)
                    </div>
                    <div>
                      <span className="text-primary font-semibold">v:</span> Flow velocity (m/s)
                    </div>
                    <div>
                      <span className="text-primary font-semibold">d:</span> Hydraulic diameter (m)
                    </div>
                    <div>
                      <span className="text-primary font-semibold">μ:</span> Dynamic viscosity (Pa·s)
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-6 glass-card">
                    <h4 className="font-bold text-lg mb-3">Flow Regime Classification</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <div className="w-24 flex-shrink-0 font-mono text-primary">Re &lt; 2300</div>
                        <div className="text-muted-foreground">
                          <span className="font-semibold text-primary">Laminar flow:</span> Smooth, predictable streamlines.
                          Ideal for bioprinting. No mixing or turbulence.
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-24 flex-shrink-0 font-mono text-accent">2300-4000</div>
                        <div className="text-muted-foreground">
                          <span className="font-semibold text-accent">Transitional:</span> Flow begins to destabilize.
                          Avoid this regime in precision bioprinting.
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-24 flex-shrink-0 font-mono text-destructive">Re &gt; 4000</div>
                        <div className="text-muted-foreground">
                          <span className="font-semibold text-destructive">Turbulent flow:</span> Chaotic eddies and vortices.
                          Destroys cells and print precision.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 glass-card">
                      <h4 className="font-bold mb-3">Bioprinting Requirements</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        For successful bioprinting:
                      </p>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        <li>• Maintain Re &lt; 1000 for optimal control</li>
                        <li>• Use high-viscosity bioinks (increases μ)</li>
                        <li>• Control print speed carefully (affects v)</li>
                        <li>• Laminar flow preserves cell integrity</li>
                      </ul>
                    </div>

                    <div className="p-6 glass-card border-primary/30">
                      <h4 className="font-bold mb-3">Microgravity Advantage</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Lower velocities in microgravity mean:
                      </p>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        <li>• Re values automatically stay in laminar regime</li>
                        <li>• More stable flow patterns</li>
                        <li>• Better reproducibility</li>
                        <li>• Can use lower viscosity inks (less additives)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* The Revolution Section */}
        <Card className="glass-card p-8 md:p-12 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5">
          <h2 className="font-orbitron font-bold text-3xl mb-6 text-gradient-mission text-center">
            The Physics Revolution: Impossible → Routine
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 glass-card">
              <h3 className="font-bold text-lg mb-3 text-primary">Surface Tension Wins</h3>
              <p className="text-sm text-muted-foreground">
                Bond number drops 6 orders of magnitude. Surface forces dominate, enabling impossible geometries
                and perfect self-assembly through capillary action.
              </p>
            </div>
            <div className="p-6 glass-card">
              <h3 className="font-bold text-lg mb-3 text-secondary">Zero Sedimentation</h3>
              <p className="text-sm text-muted-foreground">
                Cells remain suspended indefinitely. Uniform distribution guaranteed. Hours to days of working time
                instead of minutes.
              </p>
            </div>
            <div className="p-6 glass-card">
              <h3 className="font-bold text-lg mb-3 text-accent">Gentle Processing</h3>
              <p className="text-sm text-muted-foreground">
                Lower print speeds reduce shear stress. Higher cell viability. Better tissue quality.
                Less mechanical damage during fabrication.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
