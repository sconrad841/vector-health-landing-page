import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/70 backdrop-blur-md border-border/80 py-3 shadow-premium"
          : "bg-white/30 backdrop-blur-sm border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center border border-border group-hover:border-primary/30 transition-all duration-300 shadow-premium">
            <Activity className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#151515]">
            Vector <span className="text-primary">Health</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: "Features", id: "features" },
            { name: "Analytics", id: "analytics" },
            { name: "Protocol", id: "protocol" },
            { name: "Coach", id: "coach" },
            { name: "Early Access", id: "waitlist" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            onClick={() => handleNavClick("waitlist")}
            className="rounded-full bg-primary hover:bg-[#1F5F2E] text-white font-medium px-5 shadow-premium transition-all duration-300 hover:shadow-lg hover:shadow-[#2E7D3B]/10 hover:translate-y-[-1px]"
          >
            Join Waitlist
            <ArrowUpRight className="h-4 w-4 ml-1.5 opacity-80" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1.5 rounded-lg border border-border bg-white/80 hover:bg-secondary transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5 text-[#151515]" />
          ) : (
            <Menu className="h-5 w-5 text-[#151515]" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[calc(100%+1px)] left-0 w-full bg-white border-b border-border shadow-lg p-6 flex flex-col gap-5 animate-in fade-in-50 duration-200">
          <div className="flex flex-col gap-4">
            {[
              { name: "Features", id: "features" },
              { name: "Analytics", id: "analytics" },
              { name: "Protocol", id: "protocol" },
              { name: "Coach", id: "coach" },
              { name: "Early Access", id: "waitlist" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-left text-base font-medium py-2 border-b border-border/40 text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>
          <Button
            onClick={() => handleNavClick("waitlist")}
            className="w-full rounded-xl bg-primary hover:bg-[#1F5F2E] text-white font-medium py-6 shadow-premium transition-all"
          >
            Join Waitlist
            <ArrowUpRight className="h-4 w-4 ml-1.5" />
          </Button>
        </div>
      )}
    </header>
  );
}
