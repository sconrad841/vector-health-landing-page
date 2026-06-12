import { CheckCircle2, TrendingUp, CalendarRange } from "lucide-react";

export default function Solution() {
  return (
    <section id="solution" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            The Solution
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            Vector brings your health system into focus.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            A clean command center for managing protocols, tracking consistency, monitoring progress, and understanding what is actually changing over time.
          </p>
        </div>

        {/* 3-Card Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Organize the Inputs */}
          <div className="bg-[#F8FAF8] border border-border/80 rounded-[28px] p-8 flex flex-col justify-between shadow-premium shadow-card-hover group">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <h3 className="text-xl font-bold text-[#151515]">Organize the inputs</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Keep peptides, supplements, medications, labs, scans, goals, and recovery notes in one structured system.
              </p>
            </div>

            {/* Visual: Mini Cabinet list with categories */}
            <div className="bg-white border border-border/60 rounded-2xl p-4 shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Cabinet</span>
                <span className="text-[9px] bg-[#EDF4ED] text-primary font-bold px-1.5 py-0.5 rounded-full">12 Items</span>
              </div>
              <div className="space-y-2">
                {/* Item 1 */}
                <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-secondary/40 border border-border/40">
                  <span className="font-bold text-[#151515]">BPC-157</span>
                  <span className="text-[9px] bg-primary text-white font-extrabold px-1.5 py-0.5 rounded">Peptide</span>
                </div>
                {/* Item 2 */}
                <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-secondary/40 border border-border/40">
                  <span className="font-bold text-[#151515]">Vitamin D3 + K2</span>
                  <span className="text-[9px] bg-[#EDF4ED] text-primary font-extrabold px-1.5 py-0.5 rounded">Supplement</span>
                </div>
                {/* Item 3 */}
                <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-secondary/40 border border-border/40">
                  <span className="font-bold text-[#151515]">Lisinopril</span>
                  <span className="text-[9px] bg-amber-50 text-amber-800 border border-amber-200/50 font-extrabold px-1.5 py-0.5 rounded">Medication</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Track the routine */}
          <div className="bg-[#F8FAF8] border border-border/80 rounded-[28px] p-8 flex flex-col justify-between shadow-premium shadow-card-hover group">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <h3 className="text-xl font-bold text-[#151515]">Track the routine</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Build daily, weekly, and cycle-based protocols with reminders, completion history, and inventory visibility.
              </p>
            </div>

            {/* Visual: Mini protocol schedule */}
            <div className="bg-white border border-border/60 rounded-2xl p-4 shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Protocol Schedule</span>
                <span className="text-[9px] text-[#2E7D3B] font-bold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D3B]" /> Today
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#EDF4ED]/50 border border-[#DCE8DC]/50">
                  <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 text-primary" /> AM Routine
                  </span>
                  <span className="text-[9px] font-bold text-primary">Done 8:30 AM</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#EDF4ED]/50 border border-[#DCE8DC]/50">
                  <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 text-primary" /> Daily Stack
                  </span>
                  <span className="text-[9px] font-bold text-primary">Done 1:15 PM</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#F8FAF8] border border-border/40">
                  <span className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                    <CalendarRange className="h-3 w-3 text-muted-foreground" /> PM Stack
                  </span>
                  <span className="text-[9px] font-bold text-muted-foreground">8:00 PM (Scheduled)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Understand the trends */}
          <div className="bg-[#F8FAF8] border border-border/80 rounded-[28px] p-8 flex flex-col justify-between shadow-premium shadow-card-hover group">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <h3 className="text-xl font-bold text-[#151515]">Understand the trends</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                See progress across body composition, sleep, energy, training, recovery, and custom health goals.
              </p>
            </div>

            {/* Visual: Mini trend graph and progress bars */}
            <div className="bg-white border border-border/60 rounded-2xl p-4 shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Analytics Insights</span>
                <span className="text-[9px] text-[#2E7D3B] font-bold flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +12% Sleep
                </span>
              </div>
              {/* Mini visual trend graph */}
              <div className="h-10 flex items-end gap-1 mb-2.5 px-2">
                <div className="w-full bg-[#EDF4ED] h-[30%] rounded-sm" />
                <div className="w-full bg-[#EDF4ED] h-[45%] rounded-sm" />
                <div className="w-full bg-[#EDF4ED] h-[35%] rounded-sm" />
                <div className="w-full bg-[#EDF4ED] h-[60%] rounded-sm" />
                <div className="w-full bg-primary h-[85%] rounded-sm" />
                <div className="w-full bg-[#EDF4ED] h-[70%] rounded-sm" />
                <div className="w-full bg-primary h-[95%] rounded-sm animate-pulse" />
              </div>
              {/* Mini progress bars */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-semibold text-muted-foreground">
                  <span>Energy level (target: 8)</span>
                  <span className="font-bold text-[#151515]">6.5 / 8</span>
                </div>
                <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "81%" }} />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
