"use client";

type Props = {
  revenue: number;
};

export default function EquityComparison({ revenue }: Props) {
  return (
    <div className="space-y-4 text-white">

      <h2 className="text-white font-semibold">
        RBF vs Equity Raise
      </h2>

      {/* TABLE HEADER */}
      <div className="grid grid-cols-3 text-xs text-white/50 border-b border-white/10 pb-2">
        <span>Metric</span>
        <span>RBF</span>
        <span>Equity</span>
      </div>

      {/* ROWS */}
      <div className="space-y-2 text-sm text-white/80">

        <div className="grid grid-cols-3">
          <span className="text-white/50">Ownership</span>
          <span className="text-green-400">0%</span>
          <span className="text-red-300">30–40%</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-white/50">Control</span>
          <span>High</span>
          <span>Lower</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-white/50">Return</span>
          <span>1.5x</span>
          <span>2.5x</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-white/50">Dilution Risk</span>
          <span className="text-green-400">None</span>
          <span className="text-red-300">High</span>
        </div>

      </div>

      {/* AI INSIGHT (FIXED DARK CARD) */}
      <div className="mt-3 p-3 rounded-lg bg-white/5 border border-white/10">
        <div className="text-xs text-white/50 mb-1">
          AI Insight
        </div>

        <div className="text-sm text-cyan-300 leading-relaxed">
          RBF is more efficient for early-stage companies preserving control.
          It reduces dilution while maintaining flexible repayment.
        </div>
      </div>

    </div>
  );
}