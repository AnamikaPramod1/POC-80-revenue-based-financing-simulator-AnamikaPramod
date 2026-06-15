"use client";

type Props = {
revenue: number;
};

export default function EquityComparison({
revenue,
}: Props) {
return ( <div className="space-y-4 text-white">


  <h2 className="font-semibold">
    RBF vs Equity Raise
  </h2>

  <div className="grid grid-cols-3 text-xs text-white/50 border-b border-white/10 pb-2">
    <span>Metric</span>
    <span>RBF</span>
    <span>Equity</span>
  </div>

  <div className="space-y-3 text-sm">

    <div className="grid grid-cols-3">
      <span className="text-white/50">
        Ownership
      </span>
      <span className="text-green-400">
        0%
      </span>
      <span className="text-red-300">
        30–40%
      </span>
    </div>

    <div className="grid grid-cols-3">
      <span className="text-white/50">
        Control
      </span>
      <span>High</span>
      <span>Lower</span>
    </div>

    <div className="grid grid-cols-3">
      <span className="text-white/50">
        Return
      </span>
      <span>1.5x</span>
      <span>2.5x</span>
    </div>

    <div className="grid grid-cols-3">
      <span className="text-white/50">
        Dilution Risk
      </span>
      <span className="text-green-400">
        None
      </span>
      <span className="text-red-300">
        High
      </span>
    </div>

  </div>

  <div className="border-l-4 border-cyan-400 bg-cyan-500/10 rounded-r-xl p-4">
    <div className="text-xs text-white/50 mb-2">
      AI Insight
    </div>

    <div className="text-cyan-300 text-sm leading-relaxed">
      {revenue > 100000
        ? "Higher revenue businesses can evaluate both RBF and equity depending on growth ambitions."
        : "RBF is more efficient for early-stage companies because it preserves ownership and founder control."}
    </div>
  </div>

</div>


);
}
