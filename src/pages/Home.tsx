import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calculator, Brain, Beaker, Shield, Zap, Orbit, Satellite } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Home() {
  const { scrollY } = useScroll();
  
  // Create parallax transforms with different speeds
  const y1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 100]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y4 = useTransform(scrollY, [0, 1000], [0, 80]);
  const y5 = useTransform(scrollY, [0, 1000], [0, -120]);

  // Constellation line opacity based on scroll
  const lineOpacity = useTransform(scrollY, [0, 300, 600], [0.3, 0.6, 0.2]);
  const dashOffset = useTransform(scrollY, [0, 1000], [0, 100]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Constellation Lines */}
        <motion.svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ opacity: lineOpacity }}
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Line from icon 1 to icon 2 */}
          <motion.line
            x1="10%" y1="20%"
            x2="85%" y2="40%"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            strokeOpacity="0.3"
            strokeDasharray="5,5"
            style={{ strokeDashoffset: dashOffset }}
            filter="url(#glow)"
          />
          
          {/* Line from icon 2 to icon 4 */}
          <motion.line
            x1="85%" y1="40%"
            x2="92%" y2="50%"
            stroke="hsl(var(--secondary))"
            strokeWidth="1"
            strokeOpacity="0.3"
            strokeDasharray="5,5"
            style={{ strokeDashoffset: dashOffset }}
            filter="url(#glow)"
          />
          
          {/* Line from icon 3 to icon 5 */}
          <motion.line
            x1="20%" y1="80%"
            x2="75%" y2="68%"
            stroke="hsl(var(--accent))"
            strokeWidth="1"
            strokeOpacity="0.3"
            strokeDasharray="5,5"
            style={{ strokeDashoffset: dashOffset }}
            filter="url(#glow)"
          />
          
          {/* Line from icon 1 to icon 3 */}
          <motion.line
            x1="10%" y1="20%"
            x2="20%" y2="80%"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="5,5"
            style={{ strokeDashoffset: dashOffset }}
            filter="url(#glow)"
          />
          
          {/* Line from icon 4 to icon 5 */}
          <motion.line
            x1="92%" y1="50%"
            x2="75%" y2="68%"
            stroke="hsl(var(--mission))"
            strokeWidth="1"
            strokeOpacity="0.3"
            strokeDasharray="5,5"
            style={{ strokeDashoffset: dashOffset }}
            filter="url(#glow)"
          />
        </motion.svg>

        {/* Floating Space Elements */}
        <motion.div
          className="absolute top-20 left-[10%] text-primary/30"
          style={{ y: y1 }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Orbit className="h-16 w-16" />
        </motion.div>

        <motion.div
          className="absolute top-40 right-[15%] text-secondary/30"
          style={{ y: y2 }}
          animate={{
            y: [0, 30, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Satellite className="h-12 w-12" />
        </motion.div>

        <motion.div
          className="absolute bottom-20 left-[20%] text-accent/20"
          style={{ y: y3 }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, -360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Orbit className="h-20 w-20" />
        </motion.div>

        <motion.div
          className="absolute top-1/2 right-[8%] text-mission/25"
          style={{ y: y4 }}
          animate={{
            y: [0, 20, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Satellite className="h-14 w-14" />
        </motion.div>

        <motion.div
          className="absolute bottom-32 right-[25%] text-nebula/20"
          style={{ y: y5 }}
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Orbit className="h-10 w-10" />
        </motion.div>

        {/* Shooting Stars */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`shooting-star-${i}`}
            className="absolute pointer-events-none"
            initial={{
              top: `${Math.random() * 40}%`,
              left: i % 2 === 0 ? "-5%" : "105%",
              opacity: 0,
            }}
            animate={{
              top: `${Math.random() * 60 + 40}%`,
              left: i % 2 === 0 ? "105%" : "-5%",
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.5 + Math.random() * 0.5,
              delay: i * 8 + Math.random() * 3,
              repeat: Infinity,
              repeatDelay: 35 + Math.random() * 10,
              ease: "easeInOut",
            }}
          >
            <div className="relative">
              {/* Star head */}
              <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_2px_hsl(var(--primary))]" />
              {/* Trail */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-primary/80 via-primary/40 to-transparent"
                style={{
                  width: "60px",
                  right: i % 2 === 0 ? "100%" : "auto",
                  left: i % 2 === 0 ? "auto" : "100%",
                  transformOrigin: i % 2 === 0 ? "right" : "left",
                }}
                animate={{
                  scaleX: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.5 + Math.random() * 0.5,
                  delay: i * 8 + Math.random() * 3,
                  repeat: Infinity,
                  repeatDelay: 35 + Math.random() * 10,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        ))}

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">Microgravity Bioprinting Platform</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1]">
              Space as a Biological
              <br />
              <span className="text-gradient">Factory</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Advanced platform combining microgravity physics, 3D bioprinting, and AI knowledge for deep space medical capability
            </p>

            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Link to="/calculator">
                <Button size="lg" className="gap-2 shadow-lg">
                  <Calculator className="h-5 w-5" />
                  Calculator
                </Button>
              </Link>
              <Link to="/physics">
                <Button size="lg" variant="outline" className="gap-2">
                  <Beaker className="h-5 w-5" />
                  Physics
                </Button>
              </Link>
              <Link to="/ai-assistant">
                <Button size="lg" variant="outline" className="gap-2">
                  <Brain className="h-5 w-5" />
                  AI Assistant
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-8 text-center border-muted hover:shadow-lg transition-shadow">
              <div className="text-4xl font-semibold text-primary mb-2">68%</div>
              <div className="text-sm text-muted-foreground">Mission medical emergency risk</div>
            </Card>
            <Card className="p-8 text-center border-muted hover:shadow-lg transition-shadow">
              <div className="text-4xl font-semibold text-secondary mb-2">10⁻⁶g</div>
              <div className="text-sm text-muted-foreground">Microgravity on ISS</div>
            </Card>
            <Card className="p-8 text-center border-muted hover:shadow-lg transition-shadow">
              <div className="text-4xl font-semibold text-accent mb-2">+35%</div>
              <div className="text-sm text-muted-foreground">Cell viability improvement</div>
            </Card>
          </div>
        </div>
      </section>

      {/* The Paradox */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12 border-muted shadow-lg">
            <h2 className="text-3xl font-semibold mb-6">The Paradox of Microgravity</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">On Earth:</span> Gravity crushes precision bioprinting.
                Cells sediment, structures collapse, vascularization fails under 9.8 m/s².
              </p>
              <p>
                <span className="font-semibold text-foreground">In Space:</span> Surface tension dominates.
                Bond number drops below 1, enabling impossible geometries and superior tissue architectures.
              </p>
              <p className="text-lg font-medium text-foreground pt-4">
                Space flips the rules of physics. What's impossible on Earth becomes routine 400 km above it.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-4">Platform Capabilities</h2>
            <p className="text-muted-foreground">
              Comprehensive tools for microgravity bioprinting research
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/physics">
              <Card className="p-6 border-muted hover:shadow-lg transition-all h-full">
                <Beaker className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Microgravity Physics</h3>
                <p className="text-sm text-muted-foreground">
                  Bond, Capillary, Weber numbers. Earth vs Space comparisons.
                </p>
              </Card>
            </Link>

            <Link to="/calculator">
              <Card className="p-6 border-muted hover:shadow-lg transition-all h-full">
                <Calculator className="h-10 w-10 text-secondary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Bioprinting Calculator</h3>
                <p className="text-sm text-muted-foreground">
                  Interactive protocol generator with stability analysis.
                </p>
              </Card>
            </Link>

            <Link to="/ai-assistant">
              <Card className="p-6 border-muted hover:shadow-lg transition-all h-full">
                <Brain className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-2">AI Assistant</h3>
                <p className="text-sm text-muted-foreground">
                  Chat with AI powered by research knowledge base.
                </p>
              </Card>
            </Link>

            <Link to="/technology">
              <Card className="p-6 border-muted hover:shadow-lg transition-all h-full">
                <Zap className="h-10 w-10 text-mission mb-4" />
                <h3 className="font-semibold text-lg mb-2">Technology Stack</h3>
                <p className="text-sm text-muted-foreground">
                  μSTE, FRESH, EWOD, ISS BFF experiments.
                </p>
              </Card>
            </Link>

            <Link to="/safety">
              <Card className="p-6 border-muted hover:shadow-lg transition-all h-full">
                <Shield className="h-10 w-10 text-nebula mb-4" />
                <h3 className="font-semibold text-lg mb-2">Safety & Standards</h3>
                <p className="text-sm text-muted-foreground">
                  ISO 13485, FDA guidelines, NASA HRP requirements.
                </p>
              </Card>
            </Link>

            <Card className="p-6 border-primary/50 bg-primary/5 hover:shadow-lg transition-all h-full">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Mission Ready</h3>
              <p className="text-sm text-muted-foreground">
                Built on proven ISS experiments and NASA research.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold mb-4">Ready to Explore?</h2>
          <p className="text-muted-foreground mb-8">
            Start calculating, exploring physics, or chat with our AI assistant
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/calculator">
              <Button size="lg" className="gap-2">
                <Calculator className="h-5 w-5" />
                Start Calculating
              </Button>
            </Link>
            <Link to="/ai-assistant">
              <Button size="lg" variant="outline" className="gap-2">
                <Brain className="h-5 w-5" />
                Ask AI
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}