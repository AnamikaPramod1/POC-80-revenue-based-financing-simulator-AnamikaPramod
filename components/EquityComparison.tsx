"use client";

type Props = {
  revenue: number;
};

export default function EquityComparison({ revenue }: Props) {
  const insight =
    revenue > 100000
      ? "At scale, equity financing can unlock larger capital pools but dilutes ownership."
      : "RBF is more efficient for early-stage companies preserving control.";

  return (
    <div className="space-y-4">

      <h2 className="font-semibold text-gray-800">
        RBF vs Equity Raise
      </h2>

      {/* HEADER ROW */}
      <div className="grid grid-cols-3 text-xs text-gray-500 border-b border-gray-200 pb-2">
        <span>Metric</span>
        <span className="text-blue-700 font-medium">RBF</span>
        <span className="text-gray-700 font-medium">Equity</span>
      </div>

      {/* ROWS */}
      <div className="space-y-3 text-sm">

        <div className="grid grid-cols-3">
          <span className="text-gray-600">Ownership</span>
          <span className="text-green-600 font-medium">0%</span>
          <span className="text-red-500 font-medium">30–40%</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-gray-600">Control</span>
          <span className="text-gray-900 font-medium">High</span>
          <span className="text-gray-700">Lower</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-gray-600">Return</span>
          <span className="text-gray-900 font-medium">1.5x</span>
          <span className="text-gray-700">2.5x</span>
        </div>

        <div className="grid grid-cols-3">
          <span className="text-gray-600">Dilution Risk</span>
          <span className="text-green-600 font-medium">None</span>
          <span className="text-red-500 font-medium">High</span>
        </div>

      </div>

      {/* INSIGHT BOX */}
      <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-100">
        <div className="text-xs font-medium text-blue-700 mb-1">
          AI Insight
        </div>

        <p className="text-sm text-gray-700 leading-relaxed">
          {insight}
        </p>
      </div>

    </div>
  );
}