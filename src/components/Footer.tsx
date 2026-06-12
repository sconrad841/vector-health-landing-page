import { Activity } from "lucide-react";

export default function Footer() {
  const links = [
    { name: "Features", id: "features" },
    { name: "Analytics", id: "analytics" },
    { name: "Protocol", id: "protocol" },
    { name: "Coach", id: "coach" },
    { name: "Privacy Policy", id: "privacy" },
    { name: "Terms of Service", id: "terms" },
    { name: "Contact Support", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-white border-t border-border/60 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-12 border-b border-border/50">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-5 flex flex-col items-start text-left">
            <div
              className="flex items-center gap-2.5 cursor-pointer group mb-4"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="h-9 w-9 rounded-xl bg-secondary flex items-center justify-center border border-border">
                <Activity className="h-5 w-5 text-primary group-hover:scale-105 transition-transform" />
              </div>
              <span className="text-base font-bold tracking-tight text-[#151515]">
                Vector <span className="text-primary">Health</span>
              </span>
            </div>
            <p className="text-sm font-semibold text-[#151515] mb-2">
              Protocol tracking for health optimization.
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Vector Health gives users a clean, intelligent system for organizing daily inputs, tracking protocol consistency, and observing long-term trends.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-7 flex flex-wrap gap-x-8 gap-y-4 md:justify-end items-start text-left">
            {links.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.id)}
                className="text-xs font-bold text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
          </div>

        </div>

        {/* Disclaimer & Copyright compliance footer */}
        <div className="pt-8 text-left text-[11px] text-muted-foreground leading-relaxed space-y-4">
          <p className="max-w-4xl">
            <span className="font-bold text-[#151515] uppercase tracking-wider block mb-1">Medical Disclaimer</span>
            Vector Health is for tracking, layout organization, and educational purposes only. It is not a medical provider and does not diagnose, treat, cure, prescribe, recommend peptides, optimize hormones, reverse aging, or replace professional clinical guidance or medical advice. Always consult with a licensed physician or specialist before starting, stopping, or adjusting any clinical health routine, medication, supplement, or peptide regimen.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-border/40 text-[10px]">
            <p>&copy; {new Date().getFullYear()} Vector Health. All rights reserved.</p>
            <p className="font-semibold text-primary">Detailed health analytics without the complexity.</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
