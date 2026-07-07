import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="mt-32 border-t border-border/60">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Manifesto */}
          <div className="md:col-span-5">
            <div className="eyebrow mb-4">Colophon</div>
            <p className="font-display text-3xl md:text-4xl leading-[1.05] tracking-tight max-w-md">
              Space flips the rules of physics. What's impossible on Earth becomes routine{" "}
              <span className="italic text-primary">400 km above it.</span>
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-4">Platform</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/physics" className="story-link">Physics</Link></li>
              <li><Link to="/calculator" className="story-link">Calculator</Link></li>
              <li><Link to="/ai-assistant" className="story-link">Assistant</Link></li>
              <li><Link to="/technology" className="story-link">Technology</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-4">Index</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>ISS BFF</li>
              <li>μSTE / FRESH</li>
              <li>EWOD</li>
              <li>NASA HRP</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-4">Notice</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Research and educational platform. Not a clinical medical device.
            </p>
          </div>
        </div>

        {/* Baseline */}
        <div className="mt-16 pt-6 border-t border-border/60 flex flex-col md:flex-row justify-between gap-4 text-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <div>© 2026 BioSpaceMed — Microgravity Bioprinting</div>
          <div className="flex gap-6">
            <span>Vol. 01</span>
            <span>Issue 01</span>
            <span>Ed. Space</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
