import { Github, Mail, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-primary/20 bg-card/50 backdrop-blur-sm mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-orbitron font-bold text-lg mb-4 text-gradient-neon">
              BioSpaceMed AI
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Revolutionizing deep space medical capability through microgravity bioprinting.
              Space as a biological factory for human survival.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/physics" className="text-muted-foreground hover:text-primary transition-colors">
                  Microgravity Physics
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="text-muted-foreground hover:text-primary transition-colors">
                  Bioprinting Calculator
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="text-muted-foreground hover:text-primary transition-colors">
                  AI Knowledge Assistant
                </Link>
              </li>
              <li>
                <Link to="/technology" className="text-muted-foreground hover:text-primary transition-colors">
                  Technology Stack
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Research & Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:contact@biospacemed.ai"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                contact@biospacemed.ai
              </a>
              <a
                href="https://github.com/biospacemed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-4 w-4" />
                Research Repository
              </a>
              <a
                href="/safety"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <FileText className="h-4 w-4" />
                Standards & Compliance
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2025 BioSpaceMed AI. All rights reserved.</p>
            <p className="text-center">
              <span className="text-destructive font-semibold">Research Tool Disclaimer:</span> This is a research and educational platform, not a clinical medical device.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
