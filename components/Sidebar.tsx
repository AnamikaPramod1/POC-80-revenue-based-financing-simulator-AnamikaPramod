"use client";

import { useEffect, useState } from "react";

type Props = {
  revenue: number;
};

export default function Sidebar({ revenue }: Props) {
  const [stage, setStage] = useState(0);

  const stages = [
    "Initializing capital formation model...",
    "Analyzing revenue stability curve...",
    "Mapping repayment probability distribution...",
    "Stress testing downside scenarios...",
    "Aligning investor return thresholds...",
    "Finalizing risk-adjusted pricing model...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev + 1) % stages.length);
    }, 1400);

    return () => clearInterval(interval);
  }, []);

  const risk =
    revenue > 120000 ? "Low" : revenue > 70000 ? "Medium" : "High";

  return (
    <div className="space-y-4 text-sm">

      <div className="text-white/70 animate-pulse">
        {stages[stage]}
      </div>

      <div className="space-y-2 pt-2 border-t border-white/10">
        <div>Revenue: <span className="text-cyan-300">${revenue.toLocaleString()}</span></div>
        <div>Payback Months: <span className="text-white">~{Math.max(6, Math.floor(600000 / revenue))}</span></div>
        <div>Investor Return: <span className="text-white">1.5x – 2.2x</span></div>
      </div>

      <div className="pt-2">
        <div className="text-white/60 text-xs mb-1">Risk Level</div>

        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-700 ${
              risk === "Low"
                ? "w-1/4 bg-green-400"
                : risk === "Medium"
                ? "w-2/4 bg-yellow-400"
                : "w-3/4 bg-red-400"
            }`}
          />
        </div>

        <div className="text-xs text-white/60 mt-1">{risk}</div>
      </div>
    </div>
  );
}