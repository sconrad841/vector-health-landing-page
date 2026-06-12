import { Check, ClipboardList, BarChart } from "lucide-react";

export default function ProtocolManagement() {
  const amRoutine = ["GHK-Cu", "NAD+", "Vitamin D3/K2"];
  const middayRoutine = ["Creatine", "Electrolytes"];
  const pmRoutine = ["Magnesium", "Recovery stack"];
  const weeklyRoutine = ["MOTS-C", "Progress scan", "Check-in"];

  return (
    <section id="protocol" className="py-20 md:py-28 bg-[#F8FAF8] border-y border-border/60">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: App-style protocol mockup */}
          <div className="lg:col-span-6 w-full flex justify-center">
            <div className="bg-white border border-border rounded-[28px] p-6 shadow-premium w-full max-w-[450px]">
              
              {/* Header of Mockup */}
              <div className="flex justify-between items-center border-b border-border/50 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  <h3 className="text-sm font-bold text-[#151515]">Today's Protocol</h3>
                </div>
                <span className="text-[10px] bg-primary text-white font-bold px-2 py-0.5 rounded-full">
                  9/11 Done
                </span>
              </div>

              {/* Protocol Lists */}
              <div className="space-y-4">
                
                {/* AM Section */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">AM Routine</span>
                    <span className="text-[9px] text-muted-foreground">Completed 8:30 AM</span>
                  </div>
                  <div className="space-y-1.5">
                    {amRoutine.map((item) => (
                      <div key={item} className="flex items-center justify-between p-2 rounded-xl bg-[#EDF4ED]/50 border border-[#DCE8DC]/50">
                        <div className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-primary" />
                          <span className="text-xs font-bold text-[#151515]">{item}</span>
                        </div>
                        <span className="text-[9px] bg-primary text-white font-extrabold px-1.5 py-0.5 rounded">Checked</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Midday Section */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Midday Stack</span>
                    <span className="text-[9px] text-muted-foreground">Completed 1:15 PM</span>
                  </div>
                  <div className="space-y-1.5">
                    {middayRoutine.map((item) => (
                      <div key={item} className="flex items-center justify-between p-2 rounded-xl bg-[#EDF4ED]/50 border border-[#DCE8DC]/50">
                        <div className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-primary" />
                          <span className="text-xs font-bold text-[#151515]">{item}</span>
                        </div>
                        <span className="text-[9px] bg-primary text-white font-extrabold px-1.5 py-0.5 rounded">Checked</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PM Section */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">PM Routine</span>
                    <span className="text-[9px] text-[#2E7D3B] font-bold">Upcoming 8:00 PM</span>
                  </div>
                  <div className="space-y-1.5">
                    {pmRoutine.map((item) => (
                      <div key={item} className="flex items-center justify-between p-2 rounded-xl bg-secondary/40 border border-border/40">
                        <div className="flex items-center gap-2">
                          <span className="h-3.5 w-3.5 rounded-full border border-border" />
                          <span className="text-xs font-bold text-muted-foreground">{item}</span>
                        </div>
                        <span className="text-[9px] bg-secondary text-[#6F6F6F] font-bold px-1.5 py-0.5 rounded">Pending</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Weekly Section */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Weekly & Cycle</span>
                    <span className="text-[9px] text-muted-foreground">Friday Check-in</span>
                  </div>
                  <div className="space-y-1.5">
                    {weeklyRoutine.map((item) => (
                      <div key={item} className="flex items-center justify-between p-2 rounded-xl bg-secondary/40 border border-border/40">
                        <div className="flex items-center gap-2">
                          <span className="h-3.5 w-3.5 rounded-full border border-border" />
                          <span className="text-xs font-bold text-muted-foreground">{item}</span>
                        </div>
                        <span className="text-[9px] bg-secondary text-[#6F6F6F] font-bold px-1.5 py-0.5 rounded">Pending</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Copy and bullets */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC] mb-6">
              Protocol Builder
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] leading-[1.15] mb-5 tracking-tight">
              Track the details without living in a spreadsheet.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              Vector helps users structure their daily and weekly routines so protocols are easier to follow, review, and adjust.
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              {[
                "Flexible AM / PM scheduling",
                "Daily, weekly, and cycle routines",
                "Dosage notes and history",
                "Inventory and restocking",
                "Reminder-ready structures",
                "Completion performance analytics",
                "Complex routines without clutter",
              ].map((bullet, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="h-5 w-5 rounded-full bg-[#EDF4ED] flex items-center justify-center border border-[#DCE8DC] shrink-0">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-[#151515]">{bullet}</span>
                </div>
              ))}
            </div>

            {/* Small UI Card Highlight */}
            <div className="bg-white border border-border rounded-2xl p-4 shadow-sm w-full flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="h-10 w-10 bg-[#EDF4ED] border border-[#DCE8DC] rounded-xl flex items-center justify-center">
                  <BarChart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#151515]">Protocol Completion</h4>
                  <p className="text-[10px] text-muted-foreground">Consistency Score</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-primary">91%</span>
                <p className="text-[9px] text-muted-foreground">This Week</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
