import { Github, Mail, FileText, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="relative border-t border-primary/30 glass-card mt-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/30 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/20 glow-cyan">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-orbitron font-bold text-xl text-gradient-neon">
                BioSpaceMed AI
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4 max-w-md">
              Revolutionizing deep space medical capability through <span className="text-primary font-semibold">microgravity bioprinting physics</span>, advanced tissue engineering, and AI-driven knowledge systems.
            </p>
            <p className="text-sm text-muted-foreground/80 italic">
              Space as a biological factory for human survival
            </p>
          </div>

          <div>
            <h4 className="font-orbitron font-semibold mb-6 text-foreground">Explore Platform</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/physics" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  Microgravity Physics
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  Bioprinting Calculator
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  AI Knowledge Assistant
                </Link>
              </li>
              <li>
                <Link to="/technology" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  Technology Stack
                </Link>
              </li>
              <li>
                <Link to="/safety" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  Safety & Standards
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron font-semibold mb-6 text-foreground">Connect & Research</h4>
            <div className="space-y-4">
              <a
                href="mailto:contact@biospacemed.ai"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-all group"
              >
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <span>contact@biospacemed.ai</span>
              </a>
              <a
                href="https://github.com/biospacemed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-all group"
              >
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Github className="h-4 w-4" />
                </div>
                <span>Research Repository</span>
              </a>
              <Link
                to="/safety"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-all group"
              >
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <FileText className="h-4 w-4" />
                </div>
                <span>Standards & Compliance</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <p className="text-muted-foreground">© 2025 BioSpaceMed AI. All rights reserved.</p>
            <div className="flex items-center gap-3 px-6 py-3 rounded-lg glass-card border border-destructive/30">
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <p className="text-center">
                <span className="text-destructive font-semibold">Research Tool Disclaimer:</span>
                <span className="text-muted-foreground ml-2">Educational platform - not a clinical medical device</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
