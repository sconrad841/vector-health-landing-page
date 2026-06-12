import { useState } from "react";
import { Check, TrendingUp, BarChart2 } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Analytics() {
  const [activeTab, setActiveTab] = useState<"sleep" | "energy" | "protocol">("sleep");

  // Mock data for Recharts depending on activeTab
  const chartData = {
    sleep: [
      { day: "Mon", value: 6.8 },
      { day: "Tue", value: 7.2 },
      { day: "Wed", value: 7.0 },
      { day: "Thu", value: 7.5 },
      { day: "Fri", value: 7.8 },
      { day: "Sat", value: 8.2 },
      { day: "Sun", value: 8.0 },
    ],
    energy: [
      { day: "Mon", value: 5.5 },
      { day: "Tue", value: 6.0 },
      { day: "Wed", value: 5.8 },
      { day: "Thu", value: 6.5 },
      { day: "Fri", value: 6.2 },
      { day: "Sat", value: 7.0 },
      { day: "Sun", value: 6.8 },
    ],
    protocol: [
      { day: "Mon", value: 85 },
      { day: "Tue", value: 90 },
      { day: "Wed", value: 80 },
      { day: "Thu", value: 95 },
      { day: "Fri", value: 100 },
      { day: "Sat", value: 90 },
      { day: "Sun", value: 91 },
    ],
  };

  const getMetricDetails = () => {
    switch (activeTab) {
      case "sleep":
        return { label: "Sleep Quality", change: "+12%", color: "#2E7D3B", unit: "hrs" };
      case "energy":
        return { label: "Energy Index", change: "+6%", color: "#2E7D3B", unit: "/10" };
      case "protocol":
        return { label: "Protocol Consistency", change: "+9%", color: "#2E7D3B", unit: "%" };
    }
  };

  const currentDetails = getMetricDetails();

  return (
    <section id="analytics" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Copy and Benefits */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D3B] bg-[#EDF4ED] px-3.5 py-1.5 rounded-full border border-[#DCE8DC] mb-6">
              Advanced Analytics
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#151515] leading-[1.15] mb-5 tracking-tight">
              Detailed analytics without the complexity.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              Vector turns your protocol, goals, labs, scans, recovery signals, and daily check-ins into clear dashboards that are easy to understand at a glance.
            </p>

            {/* Benefit bullets */}
            <ul className="space-y-4 w-full">
              {[
                "See 7-day, 30-day, and long-term health trends",
                "Track protocol consistency over time",
                "Compare goals against daily routines",
                "Review recovery, sleep, energy, and activity patterns",
                "Upload labs and scans for a more complete picture",
                "Keep subjective and objective health data connected",
              ].map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#151515] font-medium">
                  <span className="h-5 w-5 shrink-0 rounded-full bg-[#EDF4ED] border border-[#DCE8DC] flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Interactive Dashboard Mockup */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-[#F8FAF8] border border-border rounded-[28px] p-6 shadow-premium relative">
              
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-5 mb-5">
                <div>
                  <h3 className="text-sm font-bold text-[#151515]">7-day Health Overview</h3>
                  <p className="text-[11px] text-muted-foreground">Interactive trends visualizer</p>
                </div>
                
                {/* Metric Selectors */}
                <div className="flex bg-[#EDF4ED]/50 border border-border p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab("sleep")}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                      activeTab === "sleep"
                        ? "bg-primary text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Sleep
                  </button>
                  <button
                    onClick={() => setActiveTab("energy")}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                      activeTab === "energy"
                        ? "bg-primary text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Energy
                  </button>
                  <button
                    onClick={() => setActiveTab("protocol")}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                      activeTab === "protocol"
                        ? "bg-primary text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Protocol
                  </button>
                </div>
              </div>

              {/* Grid overview of the metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[
                  { label: "Sleep Quality", value: "7.7 hrs", change: "+12%", sub: "Weekly Avg" },
                  { label: "Energy Index", value: "6.5/10", change: "+6%", sub: "Upward trend" },
                  { label: "Recovery", value: "78%", change: "-3%", sub: "Watch training" },
                  { label: "Consistency", value: "91%", change: "+9%", sub: "Superb adherence" },
                ].map((metric, i) => (
                  <div key={i} className="bg-white border border-border/80 rounded-xl p-3.5 shadow-sm text-left">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{metric.label}</p>
                    <p className="text-lg font-black text-[#151515] mt-1 tracking-tight">{metric.value}</p>
                    <p className={`text-[10px] font-bold mt-0.5 ${
                      metric.change.startsWith("+") ? "text-primary" : "text-destructive"
                    }`}>
                      {metric.change} <span className="text-muted-foreground font-normal">{metric.sub}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Recharts Trend Line Chart */}
              <div className="bg-white border border-border/80 rounded-2xl p-4 shadow-sm mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-[#151515] flex items-center gap-1.5">
                    <BarChart2 className="h-4 w-4 text-primary" />
                    {currentDetails.label} Trends
                  </span>
                  <span className="text-xs bg-[#EDF4ED] text-primary font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> {currentDetails.change}
                  </span>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData[activeTab]} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2E7D3B" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#2E7D3B" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6E8E6" />
                      <XAxis dataKey="day" stroke="#6F6F6F" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#6F6F6F" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          background: "#FFFFFF",
                          border: "1px solid #E6E8E6",
                          borderRadius: "12px",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                          fontSize: "11px",
                          fontWeight: "bold",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#2E7D3B"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Goal Progress Inside Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                {/* Progress Card */}
                <div className="bg-white border border-border/80 rounded-xl p-4 shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Active Goals</span>
                  <div className="mt-3 space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-[#151515]">Reduce body fat</span>
                        <span className="text-primary font-bold">80%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#EDF4ED] rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: "80%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-[#151515]">Sleep quality (5 &rarr; 8)</span>
                        <span className="text-primary font-bold">67%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#EDF4ED] rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: "67%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Signals Card */}
                <div className="bg-white border border-border/80 rounded-xl p-4 shadow-sm flex flex-col justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Recent Signals</span>
                  <div className="space-y-1.5">
                    {[
                      { text: "Training load elevated", type: "neutral" },
                      { text: "Sleep quality improved", type: "positive" },
                      { text: "Recovery slightly down (-3%)", type: "negative" },
                      { text: "Protocol consistency strong", type: "positive" },
                    ].map((sig, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                          sig.type === "positive" ? "bg-primary" : sig.type === "negative" ? "bg-destructive" : "bg-muted-foreground"
                        }`} />
                        <span className="text-[11px] font-bold text-[#151515]">{sig.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
