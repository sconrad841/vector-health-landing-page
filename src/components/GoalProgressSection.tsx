import { Target, TrendingUp, Sliders, Dumbbell, Shield, Clipboard, Sparkles } from "lucide-react";

export default function GoalProgressSection() {
  const mainGoals = [
    {
      title: "Reduce body fat",
      desc: "Target: 210 lbs → 195 lbs",
      current: "Currently: 198 lbs",
      progress: 80,
    },
    {
      title: "Improve sleep quality",
      desc: "Target: 5 score → 8 score",
      current: "Currently: 7 score",
      progress: 67,
    },
    {
      title: "Increase energy",
      desc: "Target: 5 index → 8 index",
      current: "Currently: 6.5 index",
      progress: 50,
    },
  ];

  const subGoals = [
    { name: "Body composition", icon: <Sliders className="h-3.5 w-3.5" /> },
    { name: "Sleep Quality", icon: <Shield className="h-3.5 w-3.5" /> },
    { name: "Daily Energy", icon: <Sparkles className="h-3.5 w-3.5" /> },
    { name: "Recovery signals", icon: <TrendingUp className="h-3.5 w-3.5" /> },
    { name: "Training load", icon: <Dumbbell className="h-3.5 w-3.5" /> },
    { name: "Labs & Markers", icon: <Clipboard className="h-3.5 w-3.5" /> },
    { name: "Custom goals", icon: <Target className="h-3.5 w-3.5" /> },
  ];

  return (
    <section id="goals" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC]">
            Goal Progress
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] mt-6 mb-5 tracking-tight">
            Turn goals into visible progress.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Whether users are tracking body composition, sleep, energy, recovery, training, or custom markers, Vector makes progress easy to see.
          </p>
        </div>

        {/* 3-Card Main Goal Progress Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {mainGoals.map((goal, idx) => (
            <div
              key={idx}
              className="bg-white border border-border/85 rounded-[24px] p-6 shadow-premium shadow-card-hover group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-primary bg-[#EDF4ED] border border-[#DCE8DC] px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5" /> Active Goal
                </span>
                <span className="text-sm font-black text-primary">{goal.progress}%</span>
              </div>
              
              <h3 className="text-lg font-bold text-[#151515] mb-2 group-hover:text-primary transition-colors">
                {goal.title}
              </h3>
              
              <p className="text-xs text-muted-foreground mb-1">{goal.desc}</p>
              <p className="text-xs font-bold text-[#151515] mb-5">{goal.current}</p>
              
              {/* Premium progress bar */}
              <div className="w-full h-2 bg-[#EDF4ED] rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full animate-width-grow"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Smaller goal type chips list */}
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6">
            Supported Trackable Goals
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
            {subGoals.map((sub, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-[#F8FAF8] hover:bg-white hover:border-primary/20 hover:shadow-sm transition-all duration-300 cursor-default"
              >
                <span className="text-primary">{sub.icon}</span>
                <span className="text-xs font-bold text-[#151515]">{sub.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
