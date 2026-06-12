import { TrendingUp, Award, HelpCircle } from "lucide-react";

export default function VectorScore() {
  const breakdown = [
    { label: "Protocol Consistency", progress: 91 },
    { label: "Activity Tracker", progress: 85 },
    { label: "Recovery Signals", progress: 78 },
    { label: "Goal Progress", progress: 80 },
    { label: "Daily Consistency", progress: 95 },
  ];

  return (
    <section id="vector-score-section" className="py-20 md:py-28 bg-white relative">
      {/* Background soft pale green gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EDF4ED]/40 via-white to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            Vector Score
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            One score for your health momentum.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Vector Score gives users a simple read on how well their protocol, recovery, activity, goals, and consistency are aligning.
          </p>
        </div>

        {/* Content Centered Card Layout */}
        <div className="max-w-xl mx-auto">
          
          {/* Main Vector Score Card */}
          <div className="bg-white border border-border rounded-[28px] p-8 shadow-premium hover:border-primary/20 transition-all duration-300">
            
            {/* Top score info */}
            <div className="flex justify-between items-center pb-6 border-b border-border/60 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Overall Score</span>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <h3 className="text-5xl font-black text-[#151515] tracking-tight">84</h3>
                  <span className="text-sm font-bold text-primary flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" /> +4.2%
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs bg-[#EDF4ED] border border-[#DCE8DC] text-[#1F5F2E] font-bold px-3 py-1 rounded-full">
                  On Track
                </span>
                <span className="text-[10px] text-muted-foreground mt-1.5">Last 7 days</span>
              </div>
            </div>

            {/* Score Message */}
            <div className="bg-[#F8FAF8] border border-border/50 rounded-2xl p-4 mb-6 flex items-start gap-3">
              <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-[#151515] leading-relaxed">
                <span className="font-bold">Your consistency has improved over the last 7 days.</span> Strong adherence to your AM GHK-Cu routine and optimized sleep are driving the momentum.
              </p>
            </div>

            {/* Score Breakdown Bars */}
            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-bold text-[#151515] uppercase tracking-wider">Score Breakdown</h4>
              
              {breakdown.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#151515] flex items-center gap-1.5">
                      {item.label}
                    </span>
                    <span className="text-primary font-bold">{item.progress}%</span>
                  </div>
                  
                  {/* Progress Bar with soft green aesthetic */}
                  <div className="w-full h-2 bg-[#EDF4ED] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1F5F2E] rounded-full animate-width-grow"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Score Note Footer */}
            <div className="flex items-center gap-2 pt-4 border-t border-border/50 text-[11px] text-muted-foreground text-left">
              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground/80 shrink-0" />
              <span>Vector Score is a proprietary health momentum score generated from your consistency, activity, recovery, and progress data.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
