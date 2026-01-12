import { motion, Variants, Easing } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import HeroSection from '@/components/HeroSection';
import { 
  Microscope, 
  Brain, 
  Calculator, 
  Rocket,
  Atom,
  Dna,
  HeartPulse,
  Sparkles
} from 'lucide-react';

const easeOut: Easing = [0.4, 0, 0.2, 1];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } }
};

const features = [
  {
    icon: Calculator,
    title: 'Physics Calculator',
    description: 'Calculate bioprinting parameters with precision for optimal cell viability in microgravity.',
    link: '/calculator',
    gradient: 'from-primary to-accent'
  },
  {
    icon: Brain,
    title: 'AI Assistant',
    description: 'Get expert guidance on space medicine and bioprinting from our specialized AI.',
    link: '/ai-assistant',
    gradient: 'from-accent to-primary'
  },
  {
    icon: Microscope,
    title: 'Technology Hub',
    description: 'Explore cutting-edge bioprinting technologies designed for space environments.',
    link: '/technology',
    gradient: 'from-primary to-secondary'
  },
  {
    icon: Atom,
    title: 'Physics Research',
    description: 'Deep dive into the physics principles enabling microgravity bioprinting.',
    link: '/physics',
    gradient: 'from-secondary to-primary'
  }
];

const stats = [
  { icon: Dna, value: '3D', label: 'Bioprinting Tech' },
  { icon: HeartPulse, value: '99.7%', label: 'Cell Viability' },
  { icon: Rocket, value: '10⁻⁶g', label: 'Microgravity Level' },
  { icon: Sparkles, value: 'AI', label: 'Powered Analysis' }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection />

      {/* The Paradox Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        
        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            The{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Microgravity Paradox
            </span>
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
          >
            On Earth, gravity collapses delicate cellular structures during bioprinting. 
            In microgravity, we transcend these limitations—enabling the creation of 
            complex tissues with unprecedented precision and cell viability.
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="p-6 rounded-2xl bg-card/50 backdrop-blur-md border border-border/50"
          >
            <p className="text-muted-foreground italic">
              "Space isn't just the final frontier for exploration—it's becoming 
              the ultimate laboratory for regenerative medicine."
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 rounded-2xl bg-card/30 backdrop-blur-md border border-border/50 hover:border-primary/50 transition-all duration-300 text-center"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <motion.div
          className="max-w-6xl mx-auto relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Platform{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Capabilities
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools for space medicine research and bioprinting optimization
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <Link to={feature.link}>
                  <Card className="p-6 h-full bg-card/50 backdrop-blur-md border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4`}>
                      <feature.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        
        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Ready to Explore the{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Future of Medicine
            </span>
            ?
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Start calculating bioprinting parameters or consult our AI assistant 
            for expert guidance on space medicine research.
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild size="lg" className="px-8 py-6 text-lg rounded-xl">
              <Link to="/calculator">
                <Calculator className="w-5 h-5 mr-2" />
                Try Calculator
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 py-6 text-lg rounded-xl">
              <Link to="/ai-assistant">
                <Brain className="w-5 h-5 mr-2" />
                Ask AI Assistant
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
