import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Droplets, Magnet, Snowflake, Network, Boxes, Microscope, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, fadeInScale, staggerContainer, staggerItem } from "@/lib/animations";

export default function Technology() {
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
            <span className="text-gradient-mission drop-shadow-[0_0_30px_rgba(255,138,0,0.6)]">Technology Stack</span> Behind the Future
          </h1>
          <p className="text-xl font-montserrat text-foreground/80 max-w-3xl mx-auto">
            Advanced techniques, proven systems, and cutting-edge research driving microgravity bioprinting forward
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Tabs defaultValue="ground" className="mb-12">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 glass-card">
              <TabsTrigger value="ground">Ground Simulation</TabsTrigger>
              <TabsTrigger value="space">Space Systems</TabsTrigger>
              <TabsTrigger value="advanced">Advanced Techniques</TabsTrigger>
            </TabsList>

            <TabsContent value="ground" className="space-y-6">
              <motion.div 
                className="grid md:grid-cols-2 gap-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-primary/30 hover:border-primary/50 transition-all h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Magnet className="h-8 w-8 text-primary flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">μSTE System</h3>
                        <p className="text-sm text-muted-foreground">Microgravity Surface Tension Emulator</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <span className="text-primary font-semibold">Technology:</span> Magnetic levitation using superconducting magnets
                        to create gradient fields that counteract Earth's gravity.
                      </p>
                      <p>
                        <span className="text-primary font-semibold">Capability:</span> Simulates 10⁻⁴ to 10⁻⁶ g for diamagnetic materials
                        including water, cells, and bioinks.
                      </p>
                      <p>
                        <span className="text-primary font-semibold">Applications:</span> Protocol development, physics validation,
                        pre-flight testing, cost reduction vs orbital experiments.
                      </p>
                      <p>
                        <span className="text-primary font-semibold">Limitations:</span> Magnetic field effects on biology, limited sample
                        volume, field gradients create non-uniform apparent gravity.
                      </p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-secondary/30 hover:border-secondary/50 transition-all h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Sparkles className="h-8 w-8 text-secondary flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">RPM Neutral Gravity Cradle</h3>
                        <p className="text-sm text-muted-foreground">Random Positioning Machine</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <span className="text-secondary font-semibold">Principle:</span> Continuously rotates sample in random directions
                        to average gravity vector to near-zero over time.
                      </p>
                      <p>
                        <span className="text-secondary font-semibold">Modes:</span> 2D (single axis) or 3D (gimbal-mounted dual axis)
                        for complete randomization.
                      </p>
                      <p>
                        <span className="text-secondary font-semibold">Advantages:</span> No magnetic fields, larger samples, long-duration
                        experiments (days-weeks), cost-effective.
                      </p>
                      <p>
                        <span className="text-secondary font-semibold">Research Use:</span> Cell biology studies, bioink development,
                        organoid growth, protein crystallization.
                      </p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-accent/30 hover:border-accent/50 transition-all h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Droplets className="h-8 w-8 text-accent flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">Diamagnetic Levitation</h3>
                        <p className="text-sm text-muted-foreground">High-Field Magnetic Positioning</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <span className="text-accent font-semibold">Physics:</span> Diamagnetic materials (water, organic tissue) are
                        repelled by strong magnetic fields, achieving stable levitation.
                      </p>
                      <p>
                        <span className="text-accent font-semibold">Field Strength:</span> Typically 10-20 Tesla using superconducting
                        magnets (same as MRI machines).
                      </p>
                      <p>
                        <span className="text-accent font-semibold">Benefits:</span> True contactless levitation, visual access,
                        controllable position, room temperature operation.
                      </p>
                      <p>
                        <span className="text-accent font-semibold">Applications:</span> Cell sorting, drug delivery testing,
                        tissue assembly, studying cellular responses to magnetic fields.
                      </p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-nebula/30 hover:border-nebula/50 transition-all h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Zap className="h-8 w-8 text-nebula flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">EWOD Surface Control</h3>
                        <p className="text-sm text-muted-foreground">Electrowetting on Dielectric</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <span className="text-nebula font-semibold">Mechanism:</span> Electric fields modify surface tension locally,
                        enabling precise droplet manipulation without mechanical contact.
                      </p>
                      <p>
                        <span className="text-nebula font-semibold">Control:</span> Move, merge, split, and position droplets using
                        electrode arrays. Digital microfluidics.
                      </p>
                      <p>
                        <span className="text-nebula font-semibold">Microgravity Synergy:</span> Without gravity, EWOD becomes the
                        dominant force for fluid control - perfect for space bioprinting.
                      </p>
                      <p>
                        <span className="text-nebula font-semibold">Applications:</span> Droplet bioprinting, cell sorting, automated
                        biochemical assays, lab-on-chip systems.
                      </p>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="space" className="space-y-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInScale}
              >
                <Card className="glass-card p-8 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5">
                  <div className="flex items-start gap-4 mb-6">
                    <Microscope className="h-10 w-10 text-primary flex-shrink-0" />
                    <div>
                      <h2 className="font-orbitron font-bold text-2xl mb-2 text-gradient-neon">
                        ISS BioFabrication Facility (BFF)
                      </h2>
                      <p className="text-muted-foreground">First orbital tissue engineering and bioprinting platform</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold mb-2">Key Capabilities</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• Extrusion-based bioprinting in microgravity</li>
                          <li>• Temperature control: 4°C to 37°C</li>
                          <li>• Real-time imaging and monitoring</li>
                          <li>• Multiple bioink reservoirs</li>
                          <li>• Automated protocol execution</li>
                          <li>• Sample preservation and return to Earth</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-bold mb-2">Major Experiments</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• 3D Bioprinting (2019): First tissue printing in space</li>
                          <li>• Cardiac constructs with improved functionality</li>
                          <li>• Meniscus cartilage structures</li>
                          <li>• Thick vascularized tissues</li>
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold mb-2">Key Findings</h3>
                        <div className="space-y-2 text-sm">
                          <div className="p-3 glass-card rounded">
                            <span className="text-primary font-bold">+35%</span>
                            <span className="text-muted-foreground ml-2">cell viability improvement</span>
                          </div>
                          <div className="p-3 glass-card rounded">
                            <span className="text-secondary font-bold">Zero</span>
                            <span className="text-muted-foreground ml-2">sedimentation issues</span>
                          </div>
                          <div className="p-3 glass-card rounded">
                            <span className="text-accent font-bold">Better</span>
                            <span className="text-muted-foreground ml-2">vascular network formation</span>
                          </div>
                          <div className="p-3 glass-card rounded">
                            <span className="text-nebula font-bold">Enhanced</span>
                            <span className="text-muted-foreground ml-2">cellular organization</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div 
                className="grid md:grid-cols-2 gap-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-6 border-primary/30 h-full">
                    <h3 className="font-bold text-lg mb-4">NASA Research Contributions</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li>
                        <span className="text-primary font-semibold">Tissue Chips in Space:</span> Organ-on-chip systems
                        studying aging, disease, and drug responses in microgravity
                      </li>
                      <li>
                        <span className="text-primary font-semibold">Cell Science:</span> Investigations into stem cell
                        differentiation and tissue regeneration without gravity
                      </li>
                      <li>
                        <span className="text-primary font-semibold">Materials Science:</span> Novel biomaterials with
                        unique properties only achievable in space
                      </li>
                      <li>
                        <span className="text-primary font-semibold">Long-Duration Studies:</span> Effects of space
                        environment on engineered tissues over weeks-months
                      </li>
                    </ul>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-6 border-secondary/30 h-full">
                    <h3 className="font-bold text-lg mb-4">Future Missions</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li>
                        <span className="text-secondary font-semibold">Lunar Gateway:</span> Bioprinting facility for
                        Moon missions, testing protocols for Artemis program
                      </li>
                      <li>
                        <span className="text-secondary font-semibold">Mars Transit:</span> Autonomous bioprinting for
                        900-day missions, medical emergency response
                      </li>
                      <li>
                        <span className="text-secondary font-semibold">Commercial LEO:</span> Private space stations
                        enabling larger-scale tissue manufacturing
                      </li>
                      <li>
                        <span className="text-secondary font-semibold">Return to Earth:</span> Space-manufactured tissues
                        for clinical use on Earth (quality + rarity)
                      </li>
                    </ul>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-6">
              <motion.div 
                className="grid md:grid-cols-2 gap-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-primary/30 h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Droplets className="h-8 w-8 text-primary flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">FRESH Embedded Printing</h3>
                        <p className="text-sm text-muted-foreground">Freeform Reversible Embedding</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        Print soft bioinks inside thermoreversible gelatin support bath that liquefies at body temperature.
                      </p>
                      <p className="text-primary font-semibold">
                        Key Advantage in μg: Support particles don't settle, enabling unlimited print time and perfect
                        uniformity.
                      </p>
                      <p>
                        <span className="font-semibold">Achievements:</span> Full-scale human hearts (Lee 2019), complex
                        vascular networks (Grigoryan 2019), pediatric heart valves.
                      </p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-secondary/30 h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Snowflake className="h-8 w-8 text-secondary flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">Cryogenic Freeze-Printing</h3>
                        <p className="text-sm text-muted-foreground">Ultra-low Temperature Fabrication</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        Print bioinks at sub-zero temperatures, instantly freezing each layer for mechanical support.
                      </p>
                      <p className="text-secondary font-semibold">
                        Microgravity Benefit: No ice crystal sedimentation, uniform freezing throughout construct.
                      </p>
                      <p>
                        <span className="font-semibold">Applications:</span> Large organs, high-resolution features,
                        long-term storage during space transit.
                      </p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-accent/30 h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Network className="h-8 w-8 text-accent flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">Perfusable Vascular Networks</h3>
                        <p className="text-sm text-muted-foreground">Functional Blood Vessel Printing</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        Create branching vessel structures with open lumens for nutrient/waste transport - critical for
                        thick tissues.
                      </p>
                      <p className="text-accent font-semibold">
                        μg Advantage: Hollow channels maintain shape without collapse, branching angles impossible on Earth.
                      </p>
                      <p>
                        <span className="font-semibold">Techniques:</span> Sacrificial bioinks, coaxial nozzles, digital
                        light processing with fugitive inks.
                      </p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="glass-card p-8 border-nebula/30 h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <Boxes className="h-8 w-8 text-nebula flex-shrink-0" />
                      <div>
                        <h3 className="font-orbitron font-bold text-xl mb-2">Volumetric Printing</h3>
                        <p className="text-sm text-muted-foreground">Simultaneous 3D Patterning</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        Use intersecting light beams to cure photosensitive bioink throughout entire volume simultaneously -
                        no layer-by-layer.
                      </p>
                      <p className="text-nebula font-semibold">
                        Space Advantage: No gravity-induced sagging during cure, perfect optical alignment.
                      </p>
                      <p>
                        <span className="font-semibold">Speed:</span> Print centimeter-scale constructs in seconds vs hours
                        for extrusion methods.
                      </p>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Bioink Materials */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Card className="glass-card p-8 mb-8 border-primary/30">
            <h2 className="font-orbitron font-bold text-2xl mb-6 text-gradient-neon">Bioink Materials Library</h2>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="p-4 glass-card border-primary/20" variants={staggerItem}>
                <h4 className="font-bold mb-2 text-primary">Alginate</h4>
                <p className="text-xs text-muted-foreground mb-2">Seaweed-derived polysaccharide</p>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Rapid Ca²⁺ crosslinking</li>
                  <li>• Low immunogenicity</li>
                  <li>• Good printability</li>
                </ul>
              </motion.div>

              <motion.div className="p-4 glass-card border-secondary/20" variants={staggerItem}>
                <h4 className="font-bold mb-2 text-secondary">Collagen</h4>
                <p className="text-xs text-muted-foreground mb-2">Primary ECM protein</p>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Native tissue component</li>
                  <li>• Excellent cell adhesion</li>
                  <li>• Thermal gelation</li>
                </ul>
              </motion.div>

              <motion.div className="p-4 glass-card border-accent/20" variants={staggerItem}>
                <h4 className="font-bold mb-2 text-accent">GelMA</h4>
                <p className="text-xs text-muted-foreground mb-2">Gelatin methacrylate</p>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• UV crosslinkable</li>
                  <li>• Tunable stiffness</li>
                  <li>• Cell-friendly</li>
                </ul>
              </motion.div>

              <motion.div className="p-4 glass-card border-nebula/20" variants={staggerItem}>
                <h4 className="font-bold mb-2 text-nebula">dECM</h4>
                <p className="text-xs text-muted-foreground mb-2">Decellularized matrix</p>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Tissue-specific cues</li>
                  <li>• Growth factors retained</li>
                  <li>• Best differentiation</li>
                </ul>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>

        {/* Future Outlook */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInScale}
        >
          <Card className="glass-card p-8 bg-gradient-to-br from-mission/10 to-primary/10 border-mission/30">
            <h2 className="font-orbitron font-bold text-2xl mb-6 text-gradient-mission">Technology Roadmap</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-20 flex-shrink-0 text-sm font-mono text-mission">2024-25</div>
                <div className="flex-1 p-4 glass-card rounded">
                  <p className="font-semibold">Expanded ISS Operations</p>
                  <p className="text-sm text-muted-foreground">BFF upgrades, new bioink formulations, cardiac tissue focus</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-20 flex-shrink-0 text-sm font-mono text-primary">2026-28</div>
                <div className="flex-1 p-4 glass-card rounded">
                  <p className="font-semibold">Commercial Space Stations</p>
                  <p className="text-sm text-muted-foreground">Dedicated manufacturing modules, return-to-Earth tissue products</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-20 flex-shrink-0 text-sm font-mono text-secondary">2028-30</div>
                <div className="flex-1 p-4 glass-card rounded">
                  <p className="font-semibold">Lunar Gateway Integration</p>
                  <p className="text-sm text-muted-foreground">First deep-space bioprinting, Artemis mission medical support</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-20 flex-shrink-0 text-sm font-mono text-accent">2030+</div>
                <div className="flex-1 p-4 glass-card rounded">
                  <p className="font-semibold">Mars Mission Ready</p>
                  <p className="text-sm text-muted-foreground">Autonomous bioprinting systems, complete medical independence</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
