import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, signOut, loading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { path: "/", label: "Overview", num: "01" },
    { path: "/physics", label: "Physics", num: "02" },
    { path: "/calculator", label: "Calculator", num: "03" },
    { path: "/ai-assistant", label: "Assistant", num: "04" },
    { path: "/technology", label: "Technology", num: "05" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out", description: "You have been signed out successfully." });
    navigate("/");
  };

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          {/* Wordmark */}
          <Link to="/" className="flex items-baseline gap-2 group">
            <span className="font-display text-xl tracking-tight leading-none">
              BioSpace<span className="text-primary italic">med</span>
            </span>
            <span className="text-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground hidden sm:inline">
              / est. 2026
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group flex items-baseline gap-1.5 text-sm"
              >
                <span className="text-mono text-[10px] text-muted-foreground/70">
                  {item.num}
                </span>
                <span
                  className={cn(
                    "story-link transition-colors",
                    isActive(item.path)
                      ? "text-primary"
                      : "text-foreground/80 hover:text-foreground"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {!loading &&
              (user ? (
                <>
                  <Link to="/history">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-9 text-mono text-[11px] uppercase tracking-widest"
                    >
                      History
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSignOut}
                    className="gap-2 h-9 text-mono text-[11px] uppercase tracking-widest"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </Button>
                </>
              ) : (
                <Link to="/auth">
                  <Button
                    size="sm"
                    className="h-9 rounded-none gap-2 text-mono text-[11px] uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    Enter
                  </Button>
                </Link>
              ))}
          </div>

          {/* Mobile toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-6 space-y-1 border-t border-border animate-fade-in">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-baseline gap-3 px-2 py-3 border-b border-border/50",
                  isActive(item.path) ? "text-primary" : "text-foreground"
                )}
              >
                <span className="text-mono text-[10px] text-muted-foreground">
                  {item.num}
                </span>
                <span className="font-display text-2xl">{item.label}</span>
              </Link>
            ))}
            {!loading && (
              <div className="pt-4">
                {user ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full gap-2 rounded-none"
                  >
                    <LogOut className="h-4 w-4" /> Sign out
                  </Button>
                ) : (
                  <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full gap-2 rounded-none bg-foreground text-background">
                      <LogIn className="h-4 w-4" /> Enter
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
