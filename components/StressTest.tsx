"use client";

type Props = {
  revenue: number;
};

export default function StressTest({ revenue }: Props) {
  const base = revenue;
  const slowdown = revenue * 0.8;
  const crisis = revenue * 0.5;

  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-gray-800">
        Downside Stress Cases
      </h2>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Base</span>
          <span className="font-medium text-gray-900">
            ${base.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Slowdown (-20%)</span>
          <span className="font-medium text-amber-600">
            ${slowdown.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Crisis (-50%)</span>
          <span className="font-medium text-red-600">
            ${crisis.toLocaleString()}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed">
        Simulates revenue shocks to evaluate repayment risk and financing stability.
      </p>
    </div>
  );
}