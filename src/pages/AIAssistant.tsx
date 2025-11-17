import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Brain, Send, User, Bot, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIAssistant() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm BioSpaceMed AI, your expert assistant in microgravity bioprinting physics, space medicine, and tissue engineering. I can help you with:\n\n• Explaining dimensionless numbers (Bond, Capillary, Weber, Reynolds)\n• Understanding sedimentation velocity and shear stress\n• Analyzing bioprinting protocols\n• Discussing ISS BFF experiments and NASA research\n• Exploring microgravity advantages for tissue fabrication\n• FRESH printing, μSTE, and other advanced techniques\n\nWhat would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response (in production, this would call Lovable AI)
    setTimeout(() => {
      const response = generateSimulatedResponse(input);
      const assistantMessage: Message = { role: "assistant", content: response };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const generateSimulatedResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes("bond") || lowerQuery.includes("bo")) {
      return "The Bond Number (Bo) is a critical dimensionless parameter in microgravity bioprinting:\n\nBo = (ρ × g × L²) / σ\n\nWhere:\n• ρ = fluid density (kg/m³)\n• g = gravitational acceleration (m/s²)\n• L = characteristic length (m)\n• σ = surface tension (N/m)\n\n**Key Insights:**\n\n**On Earth (g = 9.8 m/s²):**\nBo >> 1 means gravity dominates over surface tension. This causes:\n- Droplet deformation\n- Structural collapse\n- Poor shape retention\n\n**In Microgravity (g = 10⁻⁶ m/s²):**\nBo << 1 means surface tension dominates. This enables:\n- Perfect spherical droplets\n- Self-assembly via surface forces\n- Stable complex geometries\n- Precise morphology control\n\nThe Bo drops by 6 orders of magnitude in space, fundamentally changing bioprinting physics!";
    }

    if (lowerQuery.includes("capillary") || lowerQuery.includes("ca")) {
      return "The Capillary Number (Ca) describes the balance between viscous forces and surface tension:\n\nCa = (μ × v) / σ\n\nWhere:\n• μ = dynamic viscosity (Pa·s)\n• v = flow velocity (m/s)\n• σ = surface tension (N/m)\n\n**Flow Regime Classification:**\n\n• **Ca << 0.01:** Surface tension dominates. Ideal for scaffold-free printing and droplet fusion.\n\n• **0.01 < Ca < 1:** Balanced regime. Optimal for extrusion-based bioprinting with controlled flow.\n\n• **Ca >> 1:** Viscous forces dominate. Risk of cell damage from high shear stress.\n\n**Microgravity Advantage:**\nWithout gravity-driven flow, capillary action becomes the primary transport mechanism. This enables precise fluid manipulation through surface tension gradients using techniques like EWOD (electrowetting on dielectric).";
    }

    if (lowerQuery.includes("weber") || lowerQuery.includes("we")) {
      return "The Weber Number (We) relates inertial forces to surface tension forces:\n\nWe = (ρ × v² × L) / σ\n\n**Droplet Formation Regimes:**\n\n• **We < 1:** Surface tension prevents droplet breakup. Stable jet formation.\n\n• **We ≈ 1-10:** Controlled droplet generation. Optimal for inkjet bioprinting.\n\n• **We > 10:** Inertia dominates. Uncontrolled splashing and satellite droplets.\n\n**Impact on Bioprinting:**\n\nIn microgravity, lower velocities are required for the same print quality, resulting in lower We values. This means:\n\n✓ Gentler printing process\n✓ Reduced mechanical stress on cells\n✓ Higher post-print viability\n✓ Better control of droplet size distribution";
    }

    if (lowerQuery.includes("sedimentation") || lowerQuery.includes("stokes")) {
      return "Sedimentation velocity describes how fast cells fall through bioink under gravity (Stokes' Law):\n\nv_s = (2 × r² × Δρ × g) / (9 × μ)\n\nWhere:\n• r = cell radius (m)\n• Δρ = density difference between cell and medium (kg/m³)\n• g = gravitational acceleration (m/s²)\n• μ = dynamic viscosity (Pa·s)\n\n**The Microgravity Revolution:**\n\n**On Earth (g = 9.8 m/s²):**\n- Hepatocyte (15 μm): ~3 μm/s settling rate\n- Time to settle 1 mm: ~5-10 minutes\n- Result: Non-uniform distribution, gradient formation\n\n**In Microgravity (g = 10⁻⁶ m/s²):**\n- Settling rate: ~3 nm/s (10⁶× slower!)\n- Time to settle 1 mm: ~10 years\n- Result: Perfect cell suspension indefinitely\n\nThis is one of the most dramatic advantages of space bioprinting - unlimited working time without cell settling!";
    }

    if (lowerQuery.includes("shear") || lowerQuery.includes("stress") || lowerQuery.includes("viability")) {
      return "Shear rate (γ̇) is critical for cell viability during extrusion:\n\nγ̇ = (4 × Q) / (π × r³)\n\nWhere:\n• Q = volumetric flow rate (m³/s)\n• r = nozzle radius (m)\n\nShear stress: τ = μ × γ̇\n\n**Cell Viability Thresholds:**\n\n• **γ̇ < 1000 s⁻¹:** Safe zone. >95% viability. Minimal mechanical stress.\n\n• **1000-5000 s⁻¹:** Caution zone. 85-95% viability. Some membrane damage possible.\n\n• **γ̇ > 5000 s⁻¹:** Danger zone. <85% viability. Significant cell death.\n\n**Nozzle Diameter Impact:**\nShear rate scales with 1/r³, so:\n- 200 μm nozzle → γ̇ ≈ 1000 s⁻¹ ✓\n- 100 μm nozzle → γ̇ ≈ 8000 s⁻¹ ⚠\n- 50 μm nozzle → γ̇ ≈ 64000 s⁻¹ ✗\n\n**Microgravity Benefit:**\nLower required print speeds mean lower flow rates (Q), directly reducing shear stress for the same nozzle size!";
    }

    if (lowerQuery.includes("reynolds") || lowerQuery.includes("re ") || lowerQuery.includes("laminar") || lowerQuery.includes("turbulent")) {
      return "Reynolds Number (Re) determines whether flow is laminar or turbulent:\n\nRe = (ρ × v × d) / μ\n\nWhere:\n• ρ = fluid density (kg/m³)\n• v = flow velocity (m/s)\n• d = hydraulic diameter (m)\n• μ = dynamic viscosity (Pa·s)\n\n**Flow Regimes:**\n\n• **Re < 2300:** Laminar flow - smooth, predictable streamlines. Ideal for bioprinting.\n\n• **2300-4000:** Transitional - flow begins to destabilize. Avoid this regime.\n\n• **Re > 4000:** Turbulent flow - chaotic eddies destroy cells and precision.\n\n**Bioprinting Requirements:**\n- Maintain Re < 1000 for optimal control\n- Use high-viscosity bioinks to increase μ\n- Laminar flow preserves cell integrity\n\n**Microgravity Advantage:**\nLower velocities automatically keep Re in the laminar regime, ensuring stable, reproducible flow patterns with better cell viability.";
    }

    if (lowerQuery.includes("iss") || lowerQuery.includes("bff") || lowerQuery.includes("biofabrication")) {
      return "The ISS BioFabrication Facility (BFF) represents humanity's first orbital tissue engineering platform:\n\n**Key Achievements:**\n\n🚀 **Cardiac Tissue (2019):** First functional cardiac constructs printed in space with improved organization and contractility\n\n🚀 **Meniscus (2020):** Complex cartilage structures impossible to create on Earth\n\n🚀 **Thick Tissue (2021):** Multi-centimeter constructs without collapse\n\n**Critical Findings:**\n\n✓ 35% improvement in cell viability vs Earth controls\n✓ Better vascularization and perfusion\n✓ Enhanced cellular organization and maturation\n✓ Reduced printing time due to no sedimentation\n✓ Complex geometries (branching vessels, hollow organs)\n\n**Physics Behind Success:**\n- Bond number < 0.001 (surface tension dominant)\n- Zero sedimentation (unlimited working time)\n- Laminar flow (minimal cell damage)\n- Scaffold-free assembly via surface forces\n\nBFF proves microgravity bioprinting isn't science fiction - it's operational reality!";
    }

    if (lowerQuery.includes("fresh") || lowerQuery.includes("hinton") || lowerQuery.includes("embedded")) {
      return "FRESH (Freeform Reversible Embedding of Suspended Hydrogels) is a revolutionary printing technique:\n\n**Principle:**\nPrint soft bioinks inside a thermoreversible support bath (gelatin microparticles) that:\n1. Provides 360° support during fabrication\n2. Liquefies at 37°C to release the construct\n3. Doesn't interfere with bioink gelation\n\n**Earth Limitations:**\n- Support bath settles under gravity\n- Non-uniform density gradients\n- Limited print time before settling\n\n**Microgravity Advantages:**\n- Support particles remain suspended indefinitely\n- Uniform bath density throughout\n- Extended print time (hours vs minutes)\n- Better for vascular networks and hollow structures\n\n**Key Publications:**\n- Hinton et al. (2015): Original FRESH method\n- Lee et al. (2019): FRESH printing of full-scale human hearts\n- Grigoryan et al. (2019): Vascular networks via FRESH\n\n**Combined with μg:**\nFRESH in microgravity = ultimate freedom. No gravity, no support bath settling, perfect for complex vascular architectures!";
    }

    if (lowerQuery.includes("μste") || lowerQuery.includes("uste") || lowerQuery.includes("surface tension emulator")) {
      return "μSTE (Microgravity Surface Tension Emulator) is an Earth-based system that simulates space conditions:\n\n**Technology:**\n- Magnetic levitation of diamagnetic materials\n- Gradient magnetic fields counteract gravity\n- Cells and bioink experience apparent microgravity\n\n**Capabilities:**\n✓ Simulates g = 10⁻⁴ to 10⁻⁶\n✓ Tests bioprinting protocols before spaceflight\n✓ Validates physics models\n✓ Reduces experimental costs\n\n**Limitations vs True Microgravity:**\n- Magnetic fields may affect cellular behavior\n- Limited sample volume\n- Not perfect simulation (field gradients exist)\n\n**Alternative Ground Methods:**\n1. **RPM (Random Positioning Machine):** Rotates sample to average out gravity vector\n2. **Clinostats:** Continuous rotation around horizontal axis\n3. **Drop Towers:** Brief (seconds) of true microgravity\n4. **Parabolic Flights:** 20-30 seconds of microgravity per parabola\n\n**Best Use:**\nμSTE for protocol development → ISS validation → Mars/Moon deployment";
    }

    if (lowerQuery.includes("mars") || lowerQuery.includes("liver") || lowerQuery.includes("mission") || lowerQuery.includes("emergency")) {
      return "**The Mars Medical Crisis:**\n\nDuring a 900-day Mars mission, crew faces:\n• 68% probability of medical emergency requiring surgery\n• No resupply, no evacuation, no terrestrial support\n• Radiation damage to organs\n• Bone/muscle atrophy\n• Limited medical supplies\n\n**Scenario: Liver Failure on Mars**\n\nAstronaut develops acute liver failure (radiation damage, toxin exposure, or disease):\n\n❌ **Without Bioprinting:**\n- No donor organs available\n- Dialysis only temporary\n- Mission abort or death\n- Crew morale collapses\n\n✅ **With Microgravity Bioprinting:**\n- Print hepatocyte spheroids from crew cells\n- Bio-artificial liver support in days\n- Bridge to recovery or print full organ\n- Mission continues\n- Crew survives\n\n**Why Space Beats Earth:**\n1. Perfect cell distribution (no sedimentation)\n2. Complex vascular networks (surface tension assembly)\n3. Lower shear stress (higher viability)\n4. Extended print time (no rush)\n5. Better tissue maturation\n\n**Mission Medicine Philosophy:**\n*\"Space isn't just where we go - it's where we can save lives impossible to save on Earth.\"*\n\nMicrogravity bioprinting transforms space from hostile environment to biological manufacturing facility!";
    }

    if (lowerQuery.includes("iso") || lowerQuery.includes("fda") || lowerQuery.includes("safety") || lowerQuery.includes("regulatory")) {
      return "**Regulatory Framework for Space Bioprinting:**\n\n**ISO Standards:**\n\n• **ISO 13485:** Quality management for medical devices\n  - Applies to bioprinters and bioinks\n  - Documentation and traceability requirements\n\n• **ISO 10993:** Biological evaluation of medical devices\n  - Cytotoxicity testing\n  - Biocompatibility assessment\n  - Sterilization validation\n\n**FDA Requirements:**\n\n• **21 CFR Part 1271:** Human cells, tissues, and cellular products\n  - Donor screening\n  - Cell processing controls\n  - Sterility assurance\n\n• **Premarket Approval (PMA):** For implantable constructs\n  - Safety and efficacy data\n  - Clinical trial requirements\n\n**NASA Human Research Program (HRP):**\n\n• Crew health and performance standards\n• Radiation exposure limits\n• Medical emergency protocols\n• ISS safety requirements\n\n**Space-Specific Considerations:**\n\n⚠️ Microgravity effects on cell behavior\n⚠️ Radiation sterilization vs traditional methods\n⚠️ Long-duration storage in space\n⚠️ Contamination control in closed environment\n\n**CRITICAL DISCLAIMER:**\nBioSpaceMed AI is a **research and educational tool** - NOT a clinical medical device. Not FDA approved. Not for diagnostic or therapeutic use.";
    }

    // Default response for unrecognized queries
    return "Thank you for your question about microgravity bioprinting! While I have extensive knowledge from the BioSpaceMed AI knowledge base, I'd be happy to help if you could clarify or rephrase your question.\n\nHere are some topics I'm particularly knowledgeable about:\n\n• **Physics:** Bond, Capillary, Weber, Reynolds numbers, sedimentation, shear stress\n• **Technology:** ISS BFF, FRESH printing, μSTE, RPM, EWOD, diamagnetic levitation\n• **Medicine:** Space mission scenarios, organ failure, tissue engineering applications\n• **Standards:** ISO 13485/10993, FDA requirements, NASA HRP protocols\n• **Research:** Key papers, experiments, and findings in microgravity bioprinting\n\nWhat specifically would you like to explore?";
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="font-orbitron font-bold text-4xl md:text-5xl mb-4">
            <span className="text-gradient-neon">AI Knowledge</span> Assistant
          </h1>
          <p className="text-xl text-muted-foreground">
            Chat interface powered by comprehensive research knowledge base
          </p>
        </div>

        <Card className="glass-card border-primary/30 overflow-hidden">
          <ScrollArea className="h-[500px] p-6">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="p-2 rounded-lg bg-primary/20 h-fit">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      message.role === "user"
                        ? "bg-primary/20 border border-primary/30"
                        : "glass-card border-primary/20"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  {message.role === "user" && (
                    <div className="p-2 rounded-lg bg-secondary/20 h-fit">
                      <User className="h-5 w-5 text-secondary" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="p-2 rounded-lg bg-primary/20 h-fit">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <div className="glass-card border-primary/20 p-4 rounded-lg">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-primary/20">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
                placeholder="Ask about microgravity bioprinting, physics, or protocols..."
                className="glass-card border-primary/30"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="gap-2 glow-cyan"
              >
                <Send className="h-4 w-4" />
                Send
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              This is a simulated AI assistant. In production, this would connect to Lovable AI with your research knowledge base.
            </p>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <Card className="glass-card p-4 border-primary/20">
            <h3 className="font-bold text-sm mb-2 text-primary">Quick Topics</h3>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div>• Dimensionless numbers</div>
              <div>• ISS experiments</div>
              <div>• Cell viability factors</div>
            </div>
          </Card>
          <Card className="glass-card p-4 border-secondary/20">
            <h3 className="font-bold text-sm mb-2 text-secondary">Technologies</h3>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div>• FRESH printing</div>
              <div>• μSTE simulation</div>
              <div>• EWOD control</div>
            </div>
          </Card>
          <Card className="glass-card p-4 border-accent/20">
            <h3 className="font-bold text-sm mb-2 text-accent">Calculations</h3>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div>• Protocol optimization</div>
              <div>• Parameter analysis</div>
              <div>• Stability assessment</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
