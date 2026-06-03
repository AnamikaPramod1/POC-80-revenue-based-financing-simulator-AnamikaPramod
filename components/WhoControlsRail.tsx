"use client";

export default function WhoControlsRail() {
  const actors = [
    "Founders",
    "Revenue Financing Platforms",
    "Institutional Investors",
    "Banks",
    "Regulators",
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Who Controls the Rail
      </h2>

      <div className="space-y-3">
        {actors.map((actor) => (
          <div
            key={actor}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
          >
            <span className="text-sm font-medium text-gray-800">
              {actor}
            </span>

            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
              Active
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-600 leading-relaxed">
        Capital formation is distributed across multiple stakeholders.
        Each participant influences pricing, funding availability,
        risk allocation, and repayment structures.
      </p>
    </div>
  );
}