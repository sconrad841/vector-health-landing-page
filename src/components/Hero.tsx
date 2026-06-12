import { ArrowRight, CheckCircle2, Activity, ClipboardList, TrendingUp, LayoutGrid, Package, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-white">
      {/* Soft background glow */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/60 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[10%] left-[-15%] w-[400px] h-[400px] rounded-full bg-[#EDF4ED]/40 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary border border-border text-primary text-sm font-semibold mb-6 animate-fade-in">
              <span className="h-2 w-2 rounded-full bg-[#2E7D3B] animate-ping" />
              <span>Health protocol tracking, simplified</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#151515] leading-[1.1] mb-6">
              The operating system for your <span className="text-primary">health protocol</span>.
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground font-normal leading-relaxed mb-8 max-w-xl">
              Vector Health helps you organize peptides, supplements, labs, scans, goals, and recovery signals in one clean, intelligent dashboard.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
              <Button
                onClick={() => handleScrollTo("waitlist")}
                size="lg"
                className="rounded-full bg-primary hover:bg-[#1F5F2E] text-white text-base font-semibold px-8 py-6 shadow-premium transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5"
              >
                Join Early Access
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={() => handleScrollTo("features")}
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-white text-foreground hover:bg-secondary font-semibold text-base px-8 py-6 transition-all duration-300"
              >
                Explore Features
              </Button>
            </div>

            {/* Supporting Lines */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#6F6F6F] border-t border-border/60 pt-6 w-full max-w-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Track the inputs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>See the trends</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Stay consistent</span>
              </div>
            </div>
          </div>

          {/* Right Side: Premium Mobile App/Dashboard Mockup */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] animate-float">
              
              {/* Card Container simulating mobile interface */}
              <div className="w-full bg-white border border-border rounded-[32px] p-6 shadow-premium relative overflow-hidden bg-gradient-to-b from-white to-[#F8FAF8]">
                
                {/* Header of Mockup */}
                <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-5">
                  <div>
                    <h3 className="text-sm font-bold text-[#151515] tracking-tight">Vector Dashboard</h3>
                    <p className="text-[11px] text-muted-foreground">Today's health overview</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary border border-border">
                    <Activity className="h-3.5 w-3.5 text-primary" />
                    <span className="text-[10px] font-bold text-primary">Live Sync</span>
                  </div>
                </div>

                {/* Score Card */}
                <div className="bg-white border border-border/80 rounded-2xl p-4 shadow-sm mb-5 relative group overflow-hidden hover:border-primary/20 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-secondary rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity" />
                  <div className="flex justify-between items-start relative z-10">
                    <div>
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Vector Score</p>
                      <h4 className="text-4xl font-extrabold text-[#151515] mt-1.5 tracking-tight">84</h4>
                      <p className="text-[11px] text-primary font-medium mt-1 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        <span>Consistency is trending up this week.</span>
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#EDF4ED] text-primary font-bold text-xs">
                      On Track
                    </span>
                  </div>
                </div>

                {/* Goal Progress Section */}
                <div className="bg-white border border-border/80 rounded-2xl p-4 shadow-sm mb-5 hover:border-primary/20 transition-all duration-300">
                  <h4 className="text-xs font-bold text-[#151515] uppercase tracking-wider mb-3.5">Goal Progress</h4>
                  <div className="space-y-3.5">
                    {/* Goal 1 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-[#151515]">Reduce body fat</span>
                        <span className="text-primary font-bold">80%</span>
                      </div>
                      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full animate-width-grow" style={{ width: "80%" }} />
                      </div>
                    </div>
                    {/* Goal 2 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-[#151515]">Improve sleep quality</span>
                        <span className="text-primary font-bold">67%</span>
                      </div>
                      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full animate-width-grow" style={{ width: "67%" }} />
                      </div>
                    </div>
                    {/* Goal 3 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-[#151515]">Increase energy</span>
                        <span className="text-primary font-bold">50%</span>
                      </div>
                      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full animate-width-grow" style={{ width: "50%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Protocol Card */}
                <div className="bg-white border border-border/80 rounded-2xl p-4 shadow-sm mb-5 hover:border-primary/20 transition-all duration-300">
                  <h4 className="text-xs font-bold text-[#151515] uppercase tracking-wider mb-3.5">Today's Protocol</h4>
                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <div className="bg-[#F8FAF8] border border-border rounded-xl p-2.5">
                      <p className="font-extrabold text-primary uppercase text-[9px] tracking-wider mb-1.5">AM</p>
                      <ul className="space-y-1 font-medium text-[#151515]">
                        <li className="flex items-center gap-1">• GHK-Cu</li>
                        <li className="flex items-center gap-1">• NAD+</li>
                      </ul>
                    </div>
                    <div className="bg-[#F8FAF8] border border-border rounded-xl p-2.5">
                      <p className="font-extrabold text-primary uppercase text-[9px] tracking-wider mb-1.5">Daily</p>
                      <ul className="space-y-1 font-medium text-[#151515]">
                        <li className="flex items-center gap-1">• Creatine</li>
                        <li className="flex items-center gap-1">• Electro</li>
                      </ul>
                    </div>
                    <div className="bg-[#F8FAF8] border border-border rounded-xl p-2.5">
                      <p className="font-extrabold text-primary uppercase text-[9px] tracking-wider mb-1.5">PM</p>
                      <ul className="space-y-1 font-medium text-[#151515]">
                        <li className="flex items-center gap-1">• Magnesium</li>
                        <li className="flex items-center gap-1">• Recovery</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Bottom Navigation Mimic */}
                <div className="flex justify-between items-center border-t border-border/60 pt-3.5 px-1 mt-4">
                  {[
                    { label: "Dashboard", active: true, icon: <LayoutGrid className="h-4 w-4" /> },
                    { label: "Cabinet", active: false, icon: <Package className="h-4 w-4" /> },
                    { label: "Protocol", active: false, icon: <ClipboardList className="h-4 w-4" /> },
                    { label: "Trends", active: false, icon: <TrendingUp className="h-4 w-4" /> },
                    { label: "Coach", active: false, icon: <MessageSquare className="h-4 w-4" /> }
                  ].map((tab) => (
                    <div key={tab.label} className="flex flex-col items-center justify-center cursor-pointer gap-1 group/nav">
                      <div className={`transition-all ${tab.active ? "text-primary scale-110" : "text-muted-foreground group-hover/nav:text-foreground"}`}>
                        {tab.icon}
                      </div>
                      <span className={`text-[9px] font-bold tracking-tight transition-colors ${tab.active ? "text-primary" : "text-muted-foreground group-hover/nav:text-foreground"}`}>
                        {tab.label}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
