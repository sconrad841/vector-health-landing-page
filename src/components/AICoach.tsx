import { Sparkles, HeartPulse, Brain, Info } from "lucide-react";

export default function AICoach() {
  const chips = [
    { text: "Sleep improving", type: "positive" },
    { text: "Consistency strong", type: "positive" },
    { text: "Recovery needs attention", type: "neutral" },
  ];

  return (
    <section id="coach" className="py-20 md:py-28 bg-[#F8FAF8] border-y border-border/60 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC] mb-6">
              AI Coach
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] leading-[1.15] mb-5 tracking-tight">
              Know what changed. Know what to watch.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              Vector’s AI Coach helps summarize patterns across protocols, goals, labs, scans, and daily check-ins so users can better understand what may be moving.
            </p>

            {/* Note highlighting safe observation limits */}
            <div className="flex items-start gap-3 p-4 bg-white border border-border/80 rounded-2xl max-w-lg mb-4 shadow-sm">
              <Brain className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our models analyze purely subjective check-ins and objective trends to <span className="font-bold text-[#151515]">summarize, observe, help you notice patterns,</span> and highlight trends that <span className="font-bold text-[#151515]">may be worth watching.</span>
              </p>
            </div>

            {/* Disclaimer */}
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-semibold italic max-w-lg">
              <Info className="h-3.5 w-3.5" />
              <span>Vector is not a medical provider and does not replace clinical guidance.</span>
            </div>
          </div>

          {/* Right Column: Chatbot dialog bubble card */}
          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end">
            <div className="bg-white border border-border rounded-[28px] p-6 shadow-premium w-full max-w-[450px]">
              
              {/* Coach dialog header */}
              <div className="flex items-center gap-3 border-b border-border/50 pb-4 mb-4">
                <div className="h-10 w-10 bg-[#EDF4ED] border border-[#DCE8DC] rounded-xl flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#151515]">Vector AI Coach</h3>
                  <p className="text-[10px] text-primary font-bold">Active Insights Assistant</p>
                </div>
              </div>

              {/* Chat messages */}
              <div className="space-y-4 mb-5">
                {/* AI response bubble */}
                <div className="bg-[#F8FAF8] border border-border/50 rounded-2xl rounded-tl-sm p-5 text-left relative">
                  <span className="text-[9px] font-bold text-primary uppercase tracking-widest block mb-1.5">Coach Observations</span>
                  <p className="text-xs text-[#151515] leading-relaxed font-medium">
                    Your sleep quality has improved over the last 7 days while evening magnesium consistency increased. Energy is still trending flat, so it may be worth watching alongside training load and recovery.
                  </p>
                </div>

                {/* Insight chips */}
                <div className="flex flex-wrap gap-2">
                  {chips.map((chip, i) => (
                    <span
                      key={i}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-full border ${
                        chip.type === "positive"
                          ? "bg-[#EDF4ED] border-[#DCE8DC] text-primary"
                          : "bg-[#F8FAF8] border-border text-muted-foreground"
                      }`}
                    >
                      {chip.text}
                    </span>
                  ))}
                </div>
              </div>

              {/* Safety bar */}
              <div className="pt-3.5 border-t border-border/50 flex items-center gap-2 text-[10px] text-muted-foreground text-left">
                <HeartPulse className="h-3.5 w-3.5 text-muted-foreground/80" />
                <span>Observations are strictly trend-based summaries. Not medical advice.</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
