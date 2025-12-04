import { Card } from "@/components/ui/card";
import { Shield, FileText, AlertTriangle, CheckCircle2, XCircle, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { motion } from "framer-motion";
import { fadeInUp, fadeInScale, staggerContainer, staggerItem } from "@/lib/animations";

export default function Safety() {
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
            <span className="text-gradient-neon drop-shadow-[0_0_30px_rgba(0,255,255,0.6)]">Safety, Standards</span> & Regulatory
          </h1>
          <p className="text-xl font-montserrat text-foreground/80 max-w-3xl mx-auto">
            Comprehensive compliance framework for space bioprinting research and development
          </p>
        </motion.div>

        {/* Critical Disclaimer */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInScale}
        >
          <Alert className="mb-8 border-destructive/50 bg-destructive/10">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <AlertDescription className="text-destructive font-semibold ml-2">
              <span className="text-lg">RESEARCH TOOL DISCLAIMER</span>
              <p className="text-sm font-normal mt-2 text-foreground">
                BioSpaceMed AI is a research and educational platform designed for scientific exploration, protocol
                development, and knowledge dissemination. This is <span className="font-bold">NOT a clinical medical device</span>.
                It is not FDA approved, CE marked, or authorized for diagnostic, therapeutic, or clinical use. All
                calculations, protocols, and recommendations are for research purposes only.
              </p>
            </AlertDescription>
          </Alert>
        </motion.div>

        {/* ISO Standards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Card className="glass-card p-8 mb-8 border-primary/30">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="h-10 w-10 text-primary flex-shrink-0" />
              <div>
                <h2 className="font-orbitron font-bold text-2xl mb-2">ISO Standards Compliance</h2>
                <p className="text-muted-foreground">International quality and safety standards for medical devices and bioprinting</p>
              </div>
            </div>

            <motion.div 
              className="space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="p-6 glass-card border-primary/20" variants={staggerItem}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  ISO 13485:2016 - Medical Device Quality Management
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <span className="text-primary font-semibold">Scope:</span> Requirements for quality management systems
                    where organizations need to demonstrate ability to provide medical devices and related services that
                    consistently meet customer and regulatory requirements.
                  </p>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Key Requirements:</p>
                    <ul className="space-y-1 ml-4">
                      <li>• Document control and record management</li>
                      <li>• Risk management throughout product lifecycle</li>
                      <li>• Design and development validation</li>
                      <li>• Process validation and revalidation</li>
                      <li>• Supplier quality management</li>
                      <li>• Corrective and preventive actions (CAPA)</li>
                      <li>• Traceability of materials and processes</li>
                    </ul>
                  </div>
                  <p>
                    <span className="text-primary font-semibold">Application to Bioprinting:</span> Applies to bioprinter
                    hardware, bioink manufacturing, quality control procedures, and facility operations.
                  </p>
                </div>
              </motion.div>

              <motion.div className="p-6 glass-card border-secondary/20" variants={staggerItem}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-secondary" />
                  ISO 10993 Series - Biological Evaluation of Medical Devices
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <span className="text-secondary font-semibold">Purpose:</span> Standardized methods for assessing
                    biological safety of medical devices that contact human tissue.
                  </p>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Critical Parts for Bioprinting:</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-3 bg-muted/30 rounded">
                        <span className="font-semibold text-secondary">ISO 10993-5:</span>
                        <p className="text-xs mt-1">Cytotoxicity testing (cell viability, proliferation)</p>
                      </div>
                      <div className="p-3 bg-muted/30 rounded">
                        <span className="font-semibold text-secondary">ISO 10993-6:</span>
                        <p className="text-xs mt-1">Implantation testing (local tissue response)</p>
                      </div>
                      <div className="p-3 bg-muted/30 rounded">
                        <span className="font-semibold text-secondary">ISO 10993-10:</span>
                        <p className="text-xs mt-1">Irritation and skin sensitization</p>
                      </div>
                      <div className="p-3 bg-muted/30 rounded">
                        <span className="font-semibold text-secondary">ISO 10993-11:</span>
                        <p className="text-xs mt-1">Systemic toxicity testing</p>
                      </div>
                    </div>
                  </div>
                  <p>
                    <span className="text-secondary font-semibold">Bioink Requirements:</span> All biomaterials must pass
                    cytotoxicity screening. Extractables and leachables must be characterized and shown to be non-toxic.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>

        {/* FDA Requirements */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Card className="glass-card p-8 mb-8 border-accent/30">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="h-10 w-10 text-accent flex-shrink-0" />
              <div>
                <h2 className="font-orbitron font-bold text-2xl mb-2">FDA Regulatory Framework (USA)</h2>
                <p className="text-muted-foreground">U.S. Food and Drug Administration requirements for tissue-engineered products</p>
              </div>
            </div>

            <motion.div 
              className="space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="p-6 glass-card border-accent/20" variants={staggerItem}>
                <h3 className="font-bold text-lg mb-4">21 CFR Part 1271 - Human Cells, Tissues, and Cellular Products (HCT/Ps)</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    Regulations for products containing or consisting of human cells or tissues intended for implantation,
                    transplantation, infusion, or transfer into a human recipient.
                  </p>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Key Requirements:</p>
                    <ul className="space-y-2 ml-4">
                      <li>
                        <span className="text-accent font-semibold">Donor Screening:</span> Medical history, infectious
                        disease testing (HIV, Hepatitis B/C, syphilis)
                      </li>
                      <li>
                        <span className="text-accent font-semibold">Cell Processing:</span> Current Good Tissue Practice
                        (CGTP) compliance, environmental controls, aseptic technique
                      </li>
                      <li>
                        <span className="text-accent font-semibold">Sterility Assurance:</span> Validated sterilization
                        methods, bioburden testing, endotoxin limits (&lt;0.5 EU/mL)
                      </li>
                      <li>
                        <span className="text-accent font-semibold">Traceability:</span> Track from donor to recipient,
                        maintain records for 10 years minimum
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div className="p-6 glass-card border-accent/20" variants={staggerItem}>
                <h3 className="font-bold text-lg mb-4">Premarket Approval (PMA) Pathway</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    For implantable bioprinted constructs classified as Class III medical devices (highest risk category).
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mt-4">
                    <div className="p-4 glass-card">
                      <h4 className="font-semibold text-foreground mb-2">Preclinical</h4>
                      <ul className="text-xs space-y-1">
                        <li>• In vitro safety testing</li>
                        <li>• Animal studies (efficacy)</li>
                        <li>• Biocompatibility data</li>
                        <li>• Sterility validation</li>
                      </ul>
                    </div>
                    <div className="p-4 glass-card">
                      <h4 className="font-semibold text-foreground mb-2">Clinical Trials</h4>
                      <ul className="text-xs space-y-1">
                        <li>• Phase I: Safety (n=10-30)</li>
                        <li>• Phase II: Efficacy (n=50-100)</li>
                        <li>• Phase III: Confirmation (n=300+)</li>
                        <li>• Long-term follow-up</li>
                      </ul>
                    </div>
                    <div className="p-4 glass-card">
                      <h4 className="font-semibold text-foreground mb-2">Post-Market</h4>
                      <ul className="text-xs space-y-1">
                        <li>• Adverse event reporting</li>
                        <li>• Post-approval studies</li>
                        <li>• Manufacturing audits</li>
                        <li>• Updated safety data</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>

        {/* NASA Requirements */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Card className="glass-card p-8 mb-8 border-mission/30">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="h-10 w-10 text-mission flex-shrink-0" />
              <div>
                <h2 className="font-orbitron font-bold text-2xl mb-2">NASA Human Research Program (HRP)</h2>
                <p className="text-muted-foreground">Space medicine standards and mission medical requirements</p>
              </div>
            </div>

            <motion.div 
              className="space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="grid md:grid-cols-2 gap-6" variants={staggerItem}>
                <div className="p-6 glass-card border-mission/20">
                  <h3 className="font-bold mb-4">Medical Standards for Spaceflight</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-primary" />
                      Crew health monitoring and baseline data
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-primary" />
                      Radiation exposure limits (career: 1 Sv)
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-primary" />
                      Pharmaceutical stability in space environment
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-primary" />
                      Medical emergency response capabilities
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-primary" />
                      Telemedicine and ground support protocols
                    </li>
                  </ul>
                </div>

                <div className="p-6 glass-card border-mission/20">
                  <h3 className="font-bold mb-4">ISS Payloads Requirements</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-secondary" />
                      Safety Data Package (materials, hazards)
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-secondary" />
                      Biological containment (BSL-1 or BSL-2)
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-secondary" />
                      Fire safety and off-gassing limits
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-secondary" />
                      Electromagnetic compatibility testing
                    </li>
                    <li>
                      <CheckCircle2 className="h-4 w-4 inline mr-2 text-secondary" />
                      Crew time and resource constraints
                    </li>
                  </ul>
                </div>
              </motion.div>

              <motion.div className="p-6 glass-card border-mission/20" variants={staggerItem}>
                <h3 className="font-bold text-lg mb-4">Mission Medicine Constraints</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Volume/Mass Limits</h4>
                    <p className="text-muted-foreground text-xs">
                      Every kg costs $10,000+ to launch. Bioprinting systems must be compact and lightweight while
                      maintaining functionality.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Power/Cooling</h4>
                    <p className="text-muted-foreground text-xs">
                      Limited electrical power and thermal management. Systems must operate efficiently within ISS
                      environmental constraints.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Autonomy</h4>
                    <p className="text-muted-foreground text-xs">
                      Mars missions require autonomous operation with minimal crew intervention. AI-driven protocols
                      essential.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>

        {/* Risk Assessment */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Card className="glass-card p-8 mb-8 border-destructive/30">
            <div className="flex items-start gap-4 mb-6">
              <AlertTriangle className="h-10 w-10 text-destructive flex-shrink-0" />
              <div>
                <h2 className="font-orbitron font-bold text-2xl mb-2">Risk Assessment & Mitigation</h2>
                <p className="text-muted-foreground">Identified risks and safety controls for space bioprinting</p>
              </div>
            </div>

            <motion.div 
              className="grid md:grid-cols-2 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="space-y-4" variants={staggerItem}>
                <div className="p-4 glass-card border-destructive/20">
                  <div className="flex items-start gap-2 mb-2">
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <h4 className="font-bold">Biological Contamination</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Risk: Cell contamination, bacterial/fungal growth in closed spacecraft environment
                  </p>
                  <p className="text-xs text-primary">
                    <span className="font-semibold">Mitigation:</span> HEPA filtration, sterile technique, antimicrobial
                    bioinks, continuous monitoring
                  </p>
                </div>

                <div className="p-4 glass-card border-destructive/20">
                  <div className="flex items-start gap-2 mb-2">
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <h4 className="font-bold">Equipment Failure</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Risk: Printer malfunction during critical medical emergency, no repair capability
                  </p>
                  <p className="text-xs text-primary">
                    <span className="font-semibold">Mitigation:</span> Redundant systems, preventive maintenance,
                    extensive ground testing, backup protocols
                  </p>
                </div>

                <div className="p-4 glass-card border-destructive/20">
                  <div className="flex items-start gap-2 mb-2">
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <h4 className="font-bold">Radiation Effects</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Risk: Cosmic rays and solar particle events damaging cells and DNA during fabrication
                  </p>
                  <p className="text-xs text-primary">
                    <span className="font-semibold">Mitigation:</span> Shielding, rapid printing protocols,
                    DNA damage screening, antioxidant supplements
                  </p>
                </div>
              </motion.div>

              <motion.div className="space-y-4" variants={staggerItem}>
                <div className="p-4 glass-card border-destructive/20">
                  <div className="flex items-start gap-2 mb-2">
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <h4 className="font-bold">Bioink Degradation</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Risk: Material degradation during long-duration storage in space
                  </p>
                  <p className="text-xs text-primary">
                    <span className="font-semibold">Mitigation:</span> Lyophilized storage, temperature control,
                    stability testing, expiration tracking
                  </p>
                </div>

                <div className="p-4 glass-card border-destructive/20">
                  <div className="flex items-start gap-2 mb-2">
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <h4 className="font-bold">Immune Rejection</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Risk: Printed tissue rejection if non-autologous cells used
                  </p>
                  <p className="text-xs text-primary">
                    <span className="font-semibold">Mitigation:</span> Autologous cell banking, immunomodulatory
                    coatings, HLA matching, immunosuppression protocols
                  </p>
                </div>

                <div className="p-4 glass-card border-destructive/20">
                  <div className="flex items-start gap-2 mb-2">
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <h4 className="font-bold">Data Loss</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Risk: Loss of protocols, patient data, or operational parameters
                  </p>
                  <p className="text-xs text-primary">
                    <span className="font-semibold">Mitigation:</span> Redundant storage, Earth backup, checksums,
                    offline operation capability
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>

        {/* Compliance Checklist */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInScale}
        >
          <Card className="glass-card p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30">
            <div className="flex items-start gap-4 mb-6">
              <Info className="h-10 w-10 text-primary flex-shrink-0" />
              <div>
                <h2 className="font-orbitron font-bold text-2xl mb-2 text-gradient-neon">Research Compliance Checklist</h2>
                <p className="text-muted-foreground">Essential documentation for space bioprinting research projects</p>
              </div>
            </div>

            <motion.div 
              className="grid md:grid-cols-2 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="space-y-3" variants={staggerItem}>
                <h3 className="font-bold mb-3">Pre-Flight Documentation</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-primary rounded" />
                    <span>Institutional Review Board (IRB) approval</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-primary rounded" />
                    <span>Biosafety committee review</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-primary rounded" />
                    <span>NASA payload safety review</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-primary rounded" />
                    <span>Material safety data sheets (MSDS)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-primary rounded" />
                    <span>Standard operating procedures (SOPs)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-primary rounded" />
                    <span>Risk assessment documentation</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div className="space-y-3" variants={staggerItem}>
                <h3 className="font-bold mb-3">Ongoing Requirements</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-secondary rounded" />
                    <span>Batch release testing records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-secondary rounded" />
                    <span>Environmental monitoring logs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-secondary rounded" />
                    <span>Equipment calibration records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-secondary rounded" />
                    <span>Personnel training documentation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-secondary rounded" />
                    <span>Deviation and CAPA records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-secondary rounded" />
                    <span>Annual review and updates</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
