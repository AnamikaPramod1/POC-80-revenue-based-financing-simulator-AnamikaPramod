"use client";

type Props = {
  revenue: number;
};

export default function StressTest({ revenue }: Props) {
  const base = revenue;
  const slowdown = revenue * 0.8;
  const crisis = revenue * 0.5;

  return (
    <div className="space-y-4 text-white">

      <h2 className="text-white font-semibold">
        Downside Stress Cases
      </h2>

      <div className="space-y-2 text-sm">

        {/* BASE (FIXED VISIBILITY) */}
        <div className="flex justify-between items-center">
          <span className="text-white/60">Base</span>
          <span className="text-cyan-300 font-semibold">
            ${base.toLocaleString()}
          </span>
        </div>

        {/* SLOWDOWN */}
        <div className="flex justify-between items-center">
          <span className="text-white/60">Slowdown (-20%)</span>
          <span className="text-yellow-300 font-semibold">
            ${slowdown.toLocaleString()}
          </span>
        </div>

        {/* CRISIS */}
        <div className="flex justify-between items-center">
          <span className="text-white/60">Crisis (-50%)</span>
          <span className="text-red-300 font-semibold">
            ${crisis.toLocaleString()}
          </span>
        </div>

      </div>

      <p className="text-xs text-white/50 leading-relaxed">
        Simulates revenue shocks to evaluate repayment risk and financing stability.
      </p>

    </div>
  );
}