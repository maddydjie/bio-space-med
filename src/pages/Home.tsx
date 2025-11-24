import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Rocket, Calculator, Brain, Beaker, Shield, Zap, Target, TrendingUp, Activity, Microscope, Orbit } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <ParticleField />
      
      {/* Hero Section with ISS/Mars Background */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background z-10" />
          <img 
            src="https://images.unsplash.com/photo-1446776709462-d6b525c57bd3?q=80&w=2070" 
            alt="Mars surface" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-background/50 to-transparent" />
          <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-[100px] animate-float glow-cyan" />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-[120px] animate-float glow-violet" style={{ animationDelay: "2s" }} />
          <div className="absolute top-40 right-1/4 w-72 h-72 bg-nebula/20 rounded-full blur-[80px] animate-pulse-slow" />
          
          {/* Orbiting particles */}
          <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-primary rounded-full animate-orbit opacity-60" />
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-secondary rounded-full animate-orbit opacity-40" style={{ animationDelay: "5s" }} />
          <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-mission rounded-full animate-orbit opacity-50" style={{ animationDelay: "10s" }} />
        </div>

        <div className="container mx-auto relative z-20">
          <div className="max-w-5xl mx-auto text-center space-y-10">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full backdrop-blur-xl bg-primary/10 border-2 border-primary/40 mb-6 shadow-2xl shadow-primary/30 glow-cyan">
              <Rocket className="h-6 w-6 text-primary drop-shadow-[0_0_10px_rgba(0,255,255,1)]" />
              <span className="text-sm font-montserrat font-bold tracking-wider text-primary">MISSION MEDICINE • MICROGRAVITY BIOPRINTING • SPACE BIOLOGY</span>
            </div>

            <h1 className="font-orbitron font-black text-6xl md:text-8xl lg:text-9xl leading-[1.1] animate-fade-in tracking-tight">
              <span className="text-gradient-neon drop-shadow-[0_0_40px_rgba(0,255,255,0.7)]">Space as a Biological Factory:</span>
              <br />
              <span className="text-foreground drop-shadow-2xl">Microgravity Bioprinting</span>
              <br />
              <span className="text-gradient-mission drop-shadow-[0_0_40px_rgba(255,119,48,0.7)]">for Human Survival</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Revolutionizing deep space medical capability through <span className="text-primary font-semibold">microgravity physics</span>, advanced <span className="text-secondary font-semibold">3D bioprinting</span>, and <span className="text-mission font-semibold">AI-driven knowledge</span>
            </p>

            <div className="flex flex-wrap gap-6 justify-center pt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Link to="/calculator">
                <Button size="lg" className="gap-3 bg-gradient-to-r from-primary via-accent to-primary hover:from-primary/90 hover:via-accent/90 hover:to-primary/90 hover:scale-110 transition-all duration-300 text-lg px-10 py-7 shadow-2xl shadow-primary/50 glow-cyan font-orbitron font-bold">
                  <Calculator className="h-7 w-7" />
                  Launch Bioprinting Calculator
                </Button>
              </Link>
              <Link to="/physics">
                <Button size="lg" variant="secondary" className="gap-3 bg-gradient-to-r from-secondary to-nebula hover:from-secondary/90 hover:to-nebula/90 hover:scale-110 transition-all duration-300 text-lg px-10 py-7 shadow-2xl shadow-secondary/50 glow-violet font-montserrat font-bold">
                  <Beaker className="h-7 w-7" />
                  Explore Microgravity Physics
                </Button>
              </Link>
              <Link to="/ai-assistant">
                <Button size="lg" variant="outline" className="gap-3 border-2 border-primary/60 backdrop-blur-xl bg-primary/5 hover:bg-primary/15 hover:border-primary hover:scale-110 transition-all duration-300 text-lg px-10 py-7 shadow-2xl glow-cyan font-montserrat font-bold">
                  <Brain className="h-7 w-7 text-primary" />
                  <span className="text-primary">Chat With BioSpaceMed AI</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Critical Mission Stats Section */}
      <section className="py-24 px-4 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-orbitron font-black text-5xl md:text-6xl mb-6 tracking-tight">
              The <span className="text-gradient-neon drop-shadow-[0_0_20px_rgba(0,255,255,0.6)]">Mission Critical</span> Challenge
            </h2>
            <p className="text-foreground/80 text-xl font-montserrat">Why microgravity bioprinting is essential for deep space survival</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="backdrop-blur-xl bg-card/60 p-10 border-2 border-destructive/50 hover:border-destructive transition-all hover:scale-110 hover:shadow-2xl hover:shadow-destructive/30 group">
              <div className="flex flex-col items-center text-center gap-5">
                <div className="p-5 rounded-3xl bg-gradient-to-br from-destructive/30 to-destructive/10 shadow-xl shadow-destructive/30 group-hover:scale-110 transition-transform glow-violet">
                  <Target className="h-10 w-10 text-destructive drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                </div>
                <div>
                  <h3 className="font-orbitron font-black text-6xl text-destructive mb-3 drop-shadow-[0_0_15px_rgba(239,68,68,0.7)]">68%</h3>
                  <p className="text-sm text-foreground/70 font-montserrat font-medium">Mission medical emergency risk during deep space exploration</p>
                </div>
              </div>
            </Card>

            <Card className="backdrop-blur-xl bg-card/60 p-10 border-2 border-primary/50 hover:border-primary transition-all hover:scale-110 hover:shadow-2xl hover:shadow-primary/30 group glow-cyan">
              <div className="flex flex-col items-center text-center gap-5">
                <div className="p-5 rounded-3xl bg-gradient-to-br from-primary/30 to-accent/20 shadow-xl shadow-primary/30 group-hover:scale-110 transition-transform">
                  <Zap className="h-10 w-10 text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.9)]" />
                </div>
                <div>
                  <h3 className="font-orbitron font-black text-6xl text-primary mb-3 drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]">10⁻⁶g</h3>
                  <p className="text-sm text-foreground/70 font-montserrat font-medium">Microgravity environment on ISS</p>
                </div>
              </div>
            </Card>

            <Card className="backdrop-blur-xl bg-card/60 p-10 border-2 border-secondary/50 hover:border-secondary transition-all hover:scale-110 hover:shadow-2xl hover:shadow-secondary/30 group glow-violet">
              <div className="flex flex-col items-center text-center gap-5">
                <div className="p-5 rounded-3xl bg-gradient-to-br from-secondary/30 to-nebula/20 shadow-xl shadow-secondary/30 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-10 w-10 text-secondary drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
                </div>
                <div>
                  <h3 className="font-orbitron font-black text-6xl text-secondary mb-3 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">+35%</h3>
                  <p className="text-sm text-foreground/70 font-montserrat font-medium">Cell viability improvement in μg</p>
                </div>
              </div>
            </Card>

            <Card className="backdrop-blur-xl bg-card/60 p-10 border-2 border-mission/50 hover:border-mission transition-all hover:scale-110 hover:shadow-2xl hover:shadow-mission/30 group">
              <div className="flex flex-col items-center text-center gap-5">
                <div className="p-5 rounded-3xl bg-gradient-to-br from-mission/30 to-mission/10 shadow-xl shadow-mission/30 group-hover:scale-110 transition-transform">
                  <Rocket className="h-10 w-10 text-mission drop-shadow-[0_0_10px_rgba(255,138,0,0.9)]" />
                </div>
                <div>
                  <h3 className="font-orbitron font-black text-5xl text-mission mb-3 drop-shadow-[0_0_15px_rgba(255,138,0,0.8)]">Mars</h3>
                  <p className="text-sm text-foreground/70 font-montserrat font-medium">Liver failure in deep space</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* The Paradox Section */}
      <section className="py-24 px-4 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <Card className="backdrop-blur-xl bg-card/70 p-12 md:p-16 border-2 border-primary/40 hover:border-primary/60 transition-all relative overflow-hidden shadow-2xl shadow-primary/10 glow-cyan">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] glow-cyan" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/15 rounded-full blur-[100px] glow-violet" />
            <div className="relative z-10">
              <h2 className="font-orbitron font-black text-4xl md:text-5xl mb-8 text-gradient-neon drop-shadow-[0_0_20px_rgba(0,255,255,0.6)] tracking-tight">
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
