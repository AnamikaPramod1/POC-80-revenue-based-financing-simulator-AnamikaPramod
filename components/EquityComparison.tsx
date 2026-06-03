"use client";

type Props = {
  revenue: number;
};

export default function EquityComparison({ revenue }: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">
        RBF vs Equity Raise
      </h2>

      <div className="grid grid-cols-3 text-xs text-white/60 border-b border-white/10 pb-2">
        <span>Metric</span>
        <span>RBF</span>
        <span>Equity</span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="grid grid-cols-3">
          <span className="text-white/60">Ownership</span>
          <span className="text-green-400">0%</span>
          <span className="text-red-300">30–40%</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-white/60">Control</span>
          <span>High</span>
          <span>Lower</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-white/60">Return</span>
          <span>1.5x</span>
          <span>2.5x</span>
        </div>
      </div>

      <div className="text-xs text-cyan-300 pt-2">
        AI Insight: {revenue > 100000
          ? "Equity becomes more attractive at scale."
          : "RBF preserves ownership in early growth stages."}
      </div>
    </div>
  );
}