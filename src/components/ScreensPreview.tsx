import { useState } from "react";
import { AppWindow, Package, Calendar, TrendingUp, Check } from "lucide-react";

export default function ScreensPreview() {
  const [activeScreen, setActiveScreen] = useState<"dashboard" | "cabinet" | "protocol" | "trends">("dashboard");

  const screens = [
    { id: "dashboard", label: "Dashboard", icon: <AppWindow className="h-4 w-4" /> },
    { id: "cabinet", label: "Cabinet", icon: <Package className="h-4 w-4" /> },
    { id: "protocol", label: "Protocol", icon: <Calendar className="h-4 w-4" /> },
    { id: "trends", label: "Trends", icon: <TrendingUp className="h-4 w-4" /> },
  ];

  return (
    <section id="previews" className="py-20 md:py-28 bg-[#F8FAF8] border-y border-border/60">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            App Preview
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            A clean interface for a complex routine.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Vector is designed around simple screens that make health tracking feel organized instead of overwhelming.
          </p>
        </div>

        {/* Interactive App Screen Toggles */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14">
          {screens.map((scr) => (
            <button
              key={scr.id}
              onClick={() => setActiveScreen(scr.id as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold border transition-all duration-300 ${
                activeScreen === scr.id
                  ? "bg-primary text-white border-primary shadow-md hover:translate-y-[-1px]"
                  : "bg-white text-muted-foreground border-border hover:text-foreground hover:bg-[#EDF4ED]/20 shadow-sm"
              }`}
            >
              {scr.icon}
              <span>{scr.label}</span>
            </button>
          ))}
        </div>

        {/* High-Fidelity App Mockup Visualizer */}
        <div className="max-w-lg mx-auto bg-white border border-border rounded-[32px] p-6 shadow-premium relative bg-gradient-to-b from-white to-[#F8FAF8] min-h-[480px] flex flex-col justify-between">
          
          {/* Mockup Sticky Top Area */}
          <div>
            <div className="flex justify-between items-center border-b border-border/50 pb-4 mb-5">
              <div>
                <h3 className="text-xs font-black text-[#151515] uppercase tracking-wider">
                  Vector &bull; {screens.find((s) => s.id === activeScreen)?.label}
                </h3>
                <p className="text-[10px] text-muted-foreground">Premium Health Tracking</p>
              </div>
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            </div>

            {/* Screen Content Renderers */}
            {activeScreen === "dashboard" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* Score */}
                <div className="bg-secondary/40 border border-border/60 rounded-2xl p-4 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Vector Score</span>
                    <h4 className="text-2xl font-black text-[#151515] mt-0.5">84</h4>
                  </div>
                  <span className="text-[10px] bg-primary text-white font-bold px-2 py-0.5 rounded-full">On Track</span>
                </div>
                
                {/* Goal progress */}
                <div className="bg-white border border-border/60 rounded-2xl p-4 space-y-3 shadow-sm">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Goal Progress</span>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold mb-1">
                      <span>Reduce body fat</span>
                      <span className="text-primary font-bold">80%</span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "80%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold mb-1">
                      <span>Increase energy</span>
                      <span className="text-primary font-bold">50%</span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "50%" }} />
                    </div>
                  </div>
                </div>

                {/* Today's Protocol */}
                <div className="bg-white border border-border/60 rounded-2xl p-4 shadow-sm">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground block mb-2">Today's Protocol</span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 bg-secondary/30 rounded-lg">
                      <p className="font-bold text-primary uppercase text-[8px] mb-1">AM Routine</p>
                      <p className="text-muted-foreground font-semibold">GHK-Cu &bull; NAD+</p>
                    </div>
                    <div className="p-2 bg-secondary/30 rounded-lg">
                      <p className="font-bold text-primary uppercase text-[8px] mb-1">Daily stack</p>
                      <p className="text-muted-foreground font-semibold">Creatine &bull; Electro</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeScreen === "cabinet" && (
              <div className="space-y-3.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">Active Supplies & Cabinet</p>
                
                {[
                  { name: "GHK-Cu peptide", type: "Vials", qty: "4 left", bar: 40, label: "Running Low" },
                  { name: "NAD+ sublingual", type: "Capsules", qty: "60 left", bar: 100, label: "Stocked" },
                  { name: "Magnesium glycinate", type: "Powder", qty: "18 days left", bar: 75, label: "Stocked" },
                  { name: "Creatine monohydrate", type: "Powder", qty: "2 days left", bar: 15, label: "Restock soon" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white border border-border/60 rounded-xl p-3 shadow-sm flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-extrabold text-[#151515]">{item.name}</h4>
                      <p className="text-[9px] text-muted-foreground mt-0.5">{item.type} &bull; {item.qty}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                        item.bar < 25 ? "bg-red-50 text-red-700" : item.bar < 50 ? "bg-amber-50 text-amber-700" : "bg-[#EDF4ED] text-primary"
                      }`}>
                        {item.label}
                      </span>
                      <div className="w-16 h-1 bg-secondary rounded-full mt-1.5 overflow-hidden">
                        <div className={`h-full rounded-full ${
                          item.bar < 25 ? "bg-red-500" : item.bar < 50 ? "bg-amber-500" : "bg-primary"
                        }`} style={{ width: `${item.bar}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeScreen === "protocol" && (
              <div className="space-y-3.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">My Schedules</span>
                  <span className="text-[10px] text-primary font-bold">12 Active Tasks</span>
                </div>

                <div className="bg-white border border-border/60 rounded-xl p-3.5 shadow-sm">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-primary">AM (Completed)</span>
                  <div className="mt-2 space-y-1.5">
                    {["GHK-Cu dosage", "NAD+ capsule", "Vitamin D3/K2"].map((task) => (
                      <div key={task} className="flex items-center gap-2 text-xs font-bold text-[#151515]">
                        <Check className="h-4 w-4 text-primary bg-[#EDF4ED] rounded-full p-0.5" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-border/60 rounded-xl p-3.5 shadow-sm">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-700">PM (8:00 PM)</span>
                  <div className="mt-2 space-y-1.5">
                    {["Magnesium", "Recovery capsule stack"].map((task) => (
                      <div key={task} className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
                        <span className="h-4 w-4 rounded-full border border-border shrink-0" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeScreen === "trends" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">Consistency & Analytics</span>
                
                {/* Score trend highlight */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border border-border/60 rounded-xl p-3 shadow-sm text-left">
                    <p className="text-[9px] text-muted-foreground font-bold uppercase">7-Day Consistency</p>
                    <p className="text-xl font-black text-primary mt-1">91%</p>
                    <p className="text-[9px] text-primary font-bold mt-0.5">&uarr; 3.5% vs Last week</p>
                  </div>
                  <div className="bg-white border border-border/60 rounded-xl p-3 shadow-sm text-left">
                    <p className="text-[9px] text-muted-foreground font-bold uppercase">Sleep Quality Avg</p>
                    <p className="text-xl font-black text-primary mt-1">7.8/10</p>
                    <p className="text-[9px] text-primary font-bold mt-0.5">&uarr; 1.2 hrs vs Last week</p>
                  </div>
                </div>

                {/* Sub metrics list */}
                <div className="bg-[#EDF4ED]/40 border border-[#DCE8DC]/50 rounded-2xl p-4 space-y-2.5">
                  <span className="text-[9px] font-extrabold text-primary uppercase tracking-widest block">Biometric signals</span>
                  {[
                    { label: "Resting Heart Rate (RHR)", val: "54 bpm", status: "Optimal" },
                    { label: "Heart Rate Variability (HRV)", val: "72 ms", status: "Normal" },
                    { label: "Subjective Daily Energy", val: "6.8 / 10", status: "Optimal" },
                  ].map((bio, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-[#151515]">{bio.label}</span>
                      <div className="text-right">
                        <span className="text-[#151515]">{bio.val}</span>
                        <span className="text-[9px] text-primary font-bold ml-1.5">({bio.status})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Mockup Fixed Bottom Nav Bar */}
          <div className="flex justify-between items-center border-t border-border/60 pt-4 px-2 mt-4 bg-white relative z-10">
            {screens.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveScreen(s.id as any)}
                className="flex flex-col items-center cursor-pointer"
              >
                <div className={`h-1 w-1 rounded-full mb-1 ${activeScreen === s.id ? "bg-primary" : "bg-transparent"}`} />
                <span className={`text-[10px] font-bold ${activeScreen === s.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                  {s.label}
                </span>
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
