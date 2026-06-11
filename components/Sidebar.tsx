"use client";

import { useEffect, useState } from "react";

type Props = {
  revenue: number;
};

export default function Sidebar({ revenue }: Props) {
  const [stage, setStage] = useState(0);

  const stages = [
    "Analyzing revenue stability...",
    "Evaluating repayment velocity...",
    "Simulating downside exposure...",
    "Mapping investor return curve...",
    "Calculating risk-adjusted pricing...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev + 1) % stages.length);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const payback = Math.max(6, Math.floor(600000 / revenue));

  const investorReturn =
    revenue > 120000 ? "2.2x" : revenue > 70000 ? "1.8x" : "1.5x";

  const risk =
    revenue > 120000 ? "Low" : revenue > 70000 ? "Medium" : "High";

  return (
    <div className="space-y-5 text-white">

      {/* AI STATUS */}
      <div className="text-sm text-cyan-300 animate-pulse">
        AI Analysis Running
      </div>

      <div className="text-sm text-white/60">
        {stages[stage]}
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-2 gap-3 pt-2">

        <div className="bg-white/5 border border-white/10 rounded-lg p-3">
          <div className="text-xs text-white/50">Revenue</div>
          <div className="text-cyan-300 font-semibold">
            ${revenue.toLocaleString()}
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3">
          <div className="text-xs text-white/50">Payback</div>
          <div className="text-white font-semibold">
            {payback} Mo
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3">
          <div className="text-xs text-white/50">Return</div>
          <div className="text-green-400 font-semibold">
            {investorReturn}
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3">
          <div className="text-xs text-white/50">Risk</div>
          <div className="text-amber-300 font-semibold">
            {risk}
          </div>
        </div>

      </div>

      {/* RISK BAR */}
      <div className="pt-2">
        <div className="text-xs text-white/50 mb-1">
          Portfolio Risk Score
        </div>

        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              risk === "Low"
                ? "w-1/4 bg-green-400"
                : risk === "Medium"
                ? "w-2/4 bg-yellow-400"
                : "w-3/4 bg-red-400"
            }`}
          />
        </div>

        <div className="text-xs text-white/60 mt-1">
          {risk}
        </div>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-2">
          Data Sources
        </h3>
      
        <p className="text-sm text-white/60">
          Economic reference indicators sourced from
          World Bank Open Data and FRED.
        </p>
      
        <div className="mt-3 text-xs text-cyan-300">
          Revenue and financing scenarios are simulated
          for demonstration purposes.
        </div>
      </div>

    </div>
    
  );
}