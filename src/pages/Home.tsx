import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Rocket, Calculator, Brain, Beaker, Shield, Zap, Target, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-4">
              <Rocket className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Mission Medicine + Microgravity Bioprinting</span>
            </div>

            <h1 className="font-orbitron font-bold text-5xl md:text-7xl leading-tight">
              <span className="text-gradient-neon">Space as a Biological Factory:</span>
              <br />
              <span className="text-foreground">Microgravity Bioprinting</span>
              <br />
              <span className="text-gradient-mission">for Human Survival</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Advanced platform combining microgravity bioprinting physics, space medicine, and AI knowledge retrieval to revolutionize deep space medical capability
            </p>

            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Link to="/calculator">
                <Button size="lg" className="gap-2 glow-cyan hover:scale-105 transition-transform">
                  <Calculator className="h-5 w-5" />
                  Launch Bioprinting Calculator
                </Button>
              </Link>
              <Link to="/physics">
                <Button size="lg" variant="secondary" className="gap-2 hover:scale-105 transition-transform">
                  <Beaker className="h-5 w-5" />
                  Explore Microgravity Physics
                </Button>
              </Link>
              <Link to="/ai-assistant">
                <Button size="lg" variant="outline" className="gap-2 border-primary/50 hover:bg-primary/10 hover:scale-105 transition-transform">
                  <Brain className="h-5 w-5" />
                  Chat With BioSpaceMed AI
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Section */}
      <section className="py-16 px-4 relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="glass-card p-6 border-primary/20 hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-destructive/20">
                  <Target className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-2xl text-destructive mb-1">68%</h3>
                  <p className="text-sm text-muted-foreground">Mission medical emergency risk</p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6 border-primary/20 hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/20">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-2xl text-primary mb-1">10⁻⁶g</h3>
                  <p className="text-sm text-muted-foreground">Microgravity environment on ISS</p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6 border-primary/20 hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary/20">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-2xl text-secondary mb-1">+35%</h3>
                  <p className="text-sm text-muted-foreground">Cell viability improvement in μg</p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6 border-primary/20 hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-mission/20">
                  <Rocket className="h-6 w-6 text-mission" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-2xl text-mission mb-1">Mars</h3>
                  <p className="text-sm text-muted-foreground">Liver failure in deep space</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* The Paradox Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <Card className="glass-card p-8 md:p-12 border-primary/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-orbitron font-bold text-3xl md:text-4xl mb-6 text-gradient-neon">
                The Paradox of Microgravity
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  <span className="text-primary font-semibold">On Earth:</span> Gravity crushes precision bioprinting.
                  Cells sediment, structures collapse, and vascularization fails under 9.8 m/s².
                </p>
                <p>
                  <span className="text-primary font-semibold">In Space:</span> Surface tension dominates over gravitational forces.
                  The Bond number drops below 1, enabling impossible geometries and superior tissue architectures.
                </p>
                <p className="text-xl font-semibold text-foreground pt-4">
                  <span className="text-gradient-mission">Space flips the rules of physics.</span> What's impossible on Earth becomes routine 400 km above it.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-orbitron font-bold text-4xl mb-4">
              <span className="text-gradient-neon">Mission-Critical</span> Capabilities
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive tools for microgravity bioprinting research and mission planning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/physics">
              <Card className="glass-card p-8 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 h-full">
                <Beaker className="h-12 w-12 text-primary mb-4" />
                <h3 className="font-orbitron font-bold text-xl mb-3">Microgravity Physics</h3>
                <p className="text-muted-foreground">
                  Bond, Capillary, Weber numbers. Sedimentation velocity, shear rate, Reynolds analysis.
                  Earth vs Space comparisons.
                </p>
              </Card>
            </Link>

            <Link to="/calculator">
              <Card className="glass-card p-8 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 h-full">
                <Calculator className="h-12 w-12 text-secondary mb-4" />
                <h3 className="font-orbitron font-bold text-xl mb-3">Bioprinting Calculator</h3>
                <p className="text-muted-foreground">
                  Interactive protocol generator. Input tissue parameters, get stability scores, print speeds,
                  and optimized protocols.
                </p>
              </Card>
            </Link>

            <Link to="/ai-assistant">
              <Card className="glass-card p-8 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 h-full">
                <Brain className="h-12 w-12 text-accent mb-4" />
                <h3 className="font-orbitron font-bold text-xl mb-3">AI Knowledge Assistant</h3>
                <p className="text-muted-foreground">
                  Chat interface with embedded research knowledge. Answers questions, explains calculations,
                  generates reports.
                </p>
              </Card>
            </Link>

            <Link to="/technology">
              <Card className="glass-card p-8 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 h-full">
                <Zap className="h-12 w-12 text-mission mb-4" />
                <h3 className="font-orbitron font-bold text-xl mb-3">Technology Stack</h3>
                <p className="text-muted-foreground">
                  μSTE, RPM, FRESH printing, EWOD control, diamagnetic levitation, ISS BFF experiments,
                  NASA studies.
                </p>
              </Card>
            </Link>

            <Link to="/safety">
              <Card className="glass-card p-8 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 h-full">
                <Shield className="h-12 w-12 text-nebula mb-4" />
                <h3 className="font-orbitron font-bold text-xl mb-3">Safety & Standards</h3>
                <p className="text-muted-foreground">
                  ISO 13485, ISO 10993, FDA guidelines, NASA HRP requirements. Full regulatory compliance
                  framework.
                </p>
              </Card>
            </Link>

            <Card className="glass-card p-8 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 h-full bg-gradient-to-br from-primary/10 to-secondary/10">
              <Rocket className="h-12 w-12 text-primary mb-4 animate-pulse-glow" />
              <h3 className="font-orbitron font-bold text-xl mb-3 text-gradient-neon">Mission Ready</h3>
              <p className="text-muted-foreground">
                From prototype to Mars: built on proven ISS experiments and NASA research. Production-grade
                space medicine.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="glass-card p-12 border-primary/30 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            <div className="relative z-10">
              <h2 className="font-orbitron font-bold text-3xl md:text-4xl mb-4 text-gradient-mission">
                Ready to Explore the Future?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Start calculating dimensionless numbers, exploring microgravity physics, or chatting with our AI assistant
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/calculator">
                  <Button size="lg" className="gap-2 glow-cyan">
                    <Calculator className="h-5 w-5" />
                    Start Calculating
                  </Button>
                </Link>
                <Link to="/ai-assistant">
                  <Button size="lg" variant="secondary" className="gap-2">
                    <Brain className="h-5 w-5" />
                    Ask AI Assistant
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
