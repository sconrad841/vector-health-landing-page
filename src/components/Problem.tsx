import { AlertCircle, Clock, Link2, EyeOff } from "lucide-react";

export default function Problem() {
  const problems = [
    {
      icon: <EyeOff className="h-6 w-6 text-primary" />,
      title: "Scattered protocols",
      body: "Peptides, supplements, medications, and recovery routines are often spread across too many places.",
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Missed timing",
      body: "Daily, weekly, and cycle-based routines are hard to follow without a system built around consistency.",
    },
    {
      icon: <Link2 className="h-6 w-6 text-primary" />,
      title: "Disconnected data",
      body: "Labs, scans, sleep, energy, activity, and body composition rarely live in one clear view.",
    },
    {
      icon: <AlertCircle className="h-6 w-6 text-primary" />,
      title: "Unclear progress",
      body: "When everything is scattered, it is hard to know what is working, what changed, and what needs attention.",
    },
  ];

  return (
    <section id="problem" className="py-20 md:py-28 bg-[#F8FAF8] border-y border-border/60">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            The Challenge
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            Health optimization gets messy fast.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Protocols change. Doses shift. Labs come in. Supplements run out. Recovery signals fluctuate. Most people track it all across notes, spreadsheets, screenshots, reminders, and memory.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((prob, i) => (
            <div
              key={i}
              className="bg-white border border-border/80 rounded-3xl p-6 shadow-premium transition-all duration-300 shadow-card-hover group"
            >
              <div className="h-12 w-12 rounded-2xl bg-[#EDF4ED] border border-[#DCE8DC] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                {prob.icon}
              </div>
              <h3 className="text-lg font-bold text-[#151515] mb-3 group-hover:text-primary transition-colors">
                {prob.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {prob.body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
