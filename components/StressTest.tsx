"use client";

type Props = {
  revenue: number;
};

export default function StressTest({ revenue }: Props) {
  const base = revenue;
  const slowdown = revenue * 0.8;
  const crisis = revenue * 0.5;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">
        Downside Stress Cases
      </h2>

      <div className="text-sm space-y-2">
        <div>Base: <span className="text-white">${base.toLocaleString()}</span></div>
        <div>Slowdown (-20%): <span className="text-yellow-300">${slowdown.toLocaleString()}</span></div>
        <div>Crisis (-50%): <span className="text-red-300">${crisis.toLocaleString()}</span></div>
      </div>

      <p className="text-xs text-white/60">
        Stress model simulates revenue shock scenarios affecting repayment ability and risk exposure.
      </p>
    </div>
  );
}