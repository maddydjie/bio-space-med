import { Github, Mail, FileText, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">BioSpaceMed AI</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Microgravity bioprinting platform for deep space medical capability
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/physics" className="hover:text-foreground transition-colors">
                  Physics
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-foreground transition-colors">
                  Calculator
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="hover:text-foreground transition-colors">
                  AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Research</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/technology" className="hover:text-foreground transition-colors">
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/safety" className="hover:text-foreground transition-colors">
                  Safety & Standards
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>© 2025 BioSpaceMed AI</div>
              <div>Research Tool Only</div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>This is a research and educational platform - not a clinical medical device.</p>
        </div>
      </div>
    </footer>
  );
};
