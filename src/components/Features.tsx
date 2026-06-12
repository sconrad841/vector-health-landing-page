import {
  Package,
  Calendar,
  Bell,
  Target,
  FileText,
  Activity,
  Zap,
  Gauge,
  Sparkles,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Package className="h-5 w-5 text-primary" />,
      title: "Medicine Cabinet",
      desc: "Organize peptides, supplements, medications, and supplies in one clean inventory.",
    },
    {
      icon: <Calendar className="h-5 w-5 text-primary" />,
      title: "Protocol Builder",
      desc: "Create AM, PM, weekly, cycle-based, and custom routines with flexible scheduling.",
    },
    {
      icon: <Gauge className="h-5 w-5 text-primary" />,
      title: "Vector Score",
      desc: "Get one simple read on protocol consistency, recovery, activity, goal progress, and momentum.",
    },
    {
      icon: <Target className="h-5 w-5 text-primary" />,
      title: "Goal Progress",
      desc: "Track body composition, sleep, energy, recovery, training, and custom health goals.",
    },
    {
      icon: <FileText className="h-5 w-5 text-primary" />,
      title: "Lab & Scan Uploads",
      desc: "Store labs, DEXA scans, body composition reports, and health documents in one place.",
    },
    {
      icon: <Activity className="h-5 w-5 text-primary" />,
      title: "Apple Health + Future Wearables",
      desc: "Connect Apple Health today, with future support for additional wearables and biometric integrations.",
    },
    {
      icon: <Zap className="h-5 w-5 text-primary" />,
      title: "Recovery Tracking",
      desc: "Log sleep quality, soreness, readiness, energy, and subjective recovery check-ins.",
    },
    {
      icon: <Bell className="h-5 w-5 text-primary" />,
      title: "Dose Reminders",
      desc: "Stay consistent with reminders for daily, weekly, and phase-based routines.",
    },
    {
      icon: <Sparkles className="h-5 w-5 text-primary" />,
      title: "AI Coach",
      desc: "Summarize patterns and changes across your inputs so you can better understand what may be moving.",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-[#F8FAF8] border-y border-border/60">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            The Core Features
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            Everything your protocol needs in one place.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Vector is designed to make complex health routines easier to follow, review, and understand.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <div
              key={i}
              className="bg-white border border-border/80 rounded-2xl p-6 shadow-premium transition-all duration-300 shadow-card-hover group relative overflow-hidden"
            >
              {/* Subtle top primary line accent on hover */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-[#EDF4ED] border border-[#DCE8DC] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#151515] mb-2 group-hover:text-primary transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
