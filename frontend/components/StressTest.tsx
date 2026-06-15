"use client";

type Props = {
revenue: number;
};

export default function StressTest({ revenue }: Props) {
const base = revenue;
const slowdown = revenue * 0.8;
const crisis = revenue * 0.5;

return ( <div className="space-y-4 text-white">


  <h2 className="font-semibold text-white">
    Downside Stress Cases
  </h2>

  <div className="space-y-3">

    <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-3 flex justify-between">
      <span className="text-white/70">Base</span>
      <span className="text-cyan-300 font-semibold">
        ${base.toLocaleString()}
      </span>
    </div>

    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-3 flex justify-between">
      <span className="text-white/70">
        Slowdown (-20%)
      </span>
      <span className="text-yellow-300 font-semibold">
        ${slowdown.toLocaleString()}
      </span>
    </div>

    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex justify-between">
      <span className="text-white/70">
        Crisis (-50%)
      </span>
      <span className="text-red-300 font-semibold">
        ${crisis.toLocaleString()}
      </span>
    </div>

  </div>

  <p className="text-xs text-white/50 leading-relaxed">
    Simulates revenue shocks to evaluate repayment
    risk, cash-flow resilience, and financing stability.
  </p>

</div>


);
}
