import { Shield, Sparkles, Navigation, Layers } from "lucide-react";

export default function EaseOfUse() {
  const cards = [
    {
      icon: <Layers className="h-5 w-5 text-primary" />,
      title: "Clean dashboard",
      desc: "The most important information appears first, with simple cards and clear progress indicators.",
    },
    {
      icon: <Sparkles className="h-5 w-5 text-primary" />,
      title: "Fast check-ins",
      desc: "Update completion, energy, recovery, and notes in seconds.",
    },
    {
      icon: <Navigation className="h-5 w-5 text-primary" />,
      title: "Simple navigation",
      desc: "Dashboard, Cabinet, Protocol, Trends, and Coach keep the app easy to understand.",
    },
    {
      icon: <Shield className="h-5 w-5 text-primary" />,
      title: "Smart summaries",
      desc: "Weekly views and AI summaries help users see what changed without manual analysis.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            The Design Tension
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            Built for daily use, not data overload.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Vector keeps the interface calm and focused so users can check in quickly, update routines easily, and understand progress without digging through complicated reports.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-[#F8FAF8] border border-border/80 rounded-[24px] p-6 shadow-premium shadow-card-hover group"
            >
              <div className="h-12 w-12 rounded-2xl bg-white border border-border/60 flex items-center justify-center p-3 mb-5 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                {card.icon}
              </div>
              <h3 className="text-base font-bold text-[#151515] mb-2.5 group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
