import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calculator, Brain, Beaker, Shield, Zap } from "lucide-react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import HeroSection from "@/components/HeroSection";

// Animation variants for scroll reveal
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function Home() {
  const { scrollY } = useScroll();

  // Constellation line opacity based on scroll
  const lineOpacity = useTransform(scrollY, [0, 300, 600], [0.3, 0.6, 0.2]);
  const dashOffset = useTransform(scrollY, [0, 1000], [0, 100]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-16 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={staggerItem} whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}>
              <Card className="p-8 text-center card-elevated group cursor-default">
                <div className="text-5xl font-semibold text-gradient mb-3">68%</div>
                <div className="text-sm text-muted-foreground">Mission medical emergency risk</div>
              </Card>
            </motion.div>
            <motion.div variants={staggerItem} whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}>
              <Card className="p-8 text-center card-elevated group cursor-default">
                <div className="text-5xl font-semibold text-gradient-nebula mb-3">10⁻⁶g</div>
                <div className="text-sm text-muted-foreground">Microgravity on ISS</div>
              </Card>
            </motion.div>
            <motion.div variants={staggerItem} whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}>
              <Card className="p-8 text-center card-elevated group cursor-default">
                <div className="text-5xl font-semibold text-gradient mb-3">+35%</div>
                <div className="text-sm text-muted-foreground">Cell viability improvement</div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Paradox */}
      <section className="py-16 px-4 relative">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInScale}
          >
            <Card className="p-12 card-glow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-[80px] -z-10" />
              <motion.h2 
                className="text-3xl font-semibold mb-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                The Paradox of Microgravity
              </motion.h2>
              <div className="space-y-4 text-muted-foreground">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <span className="font-semibold text-foreground">On Earth:</span> Gravity crushes precision bioprinting.
                  Cells sediment, structures collapse, vascularization fails under 9.8 m/s².
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <span className="font-semibold text-foreground">In Space:</span> Surface tension dominates.
                  Bond number drops below 1, enabling impossible geometries and superior tissue architectures.
                </motion.p>
                <motion.p 
                  className="text-lg font-medium text-foreground pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  Space flips the rules of physics. What's impossible on Earth becomes routine 400 km above it.
                </motion.p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-semibold mb-4">Platform Capabilities</h2>
            <p className="text-muted-foreground">
              Comprehensive tools for microgravity bioprinting research
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={staggerItem} whileHover={{ scale: 1.03, y: -6 }} whileTap={{ scale: 0.98 }}>
              <Link to="/physics" className="group block h-full">
                <Card className="p-6 card-elevated h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px] -z-10" />
                  <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ duration: 0.3 }}>
                    <Beaker className="h-10 w-10 text-primary mb-4" />
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">Microgravity Physics</h3>
                  <p className="text-sm text-muted-foreground">
                    Bond, Capillary, Weber numbers. Earth vs Space comparisons.
                  </p>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={{ scale: 1.03, y: -6 }} whileTap={{ scale: 0.98 }}>
              <Link to="/calculator" className="group block h-full">
                <Card className="p-6 card-elevated h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-[60px] -z-10" />
                  <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ duration: 0.3 }}>
                    <Calculator className="h-10 w-10 text-secondary mb-4" />
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">Bioprinting Calculator</h3>
                  <p className="text-sm text-muted-foreground">
                    Interactive protocol generator with stability analysis.
                  </p>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={{ scale: 1.03, y: -6 }} whileTap={{ scale: 0.98 }}>
              <Link to="/ai-assistant" className="group block h-full">
                <Card className="p-6 card-elevated h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-[60px] -z-10" />
                  <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ duration: 0.3 }}>
                    <Brain className="h-10 w-10 text-accent mb-4" />
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">AI Assistant</h3>
                  <p className="text-sm text-muted-foreground">
                    Chat with AI powered by research knowledge base.
                  </p>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={{ scale: 1.03, y: -6 }} whileTap={{ scale: 0.98 }}>
              <Link to="/technology" className="group block h-full">
                <Card className="p-6 card-elevated h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-mission/5 rounded-full blur-[60px] -z-10" />
                  <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ duration: 0.3 }}>
                    <Zap className="h-10 w-10 text-mission mb-4" />
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">Technology Stack</h3>
                  <p className="text-sm text-muted-foreground">
                    μSTE, FRESH, EWOD, ISS BFF experiments.
                  </p>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={{ scale: 1.03, y: -6 }} whileTap={{ scale: 0.98 }}>
              <Link to="/safety" className="group block h-full">
                <Card className="p-6 card-elevated h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-nebula/5 rounded-full blur-[60px] -z-10" />
                  <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ duration: 0.3 }}>
                    <Shield className="h-10 w-10 text-nebula mb-4" />
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">Safety & Standards</h3>
                  <p className="text-sm text-muted-foreground">
                    ISO 13485, FDA guidelines, NASA HRP requirements.
                  </p>
                </Card>
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={{ scale: 1.03, y: -6 }} whileTap={{ scale: 0.98 }}>
              <Card className="p-6 card-glow h-full relative overflow-hidden group cursor-default">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px] -z-10" />
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Mission Ready</h3>
                <p className="text-sm text-muted-foreground">
                  Built on proven ISS experiments and NASA research.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <motion.div 
          className="container mx-auto max-w-2xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-semibold mb-4">Ready to Explore?</h2>
          <p className="text-muted-foreground mb-8">
            Start calculating, exploring physics, or chat with our AI assistant
          </p>
          <motion.div 
            className="flex gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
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
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
