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
    <div className="space-y-3 text-white">

      <ul className="space-y-1 text-sm text-white/70">
        {actors.map((a) => (
          <li key={a}>• {a}</li>
        ))}
      </ul>

      <p className="text-xs text-white/50 pt-2">
        Capital formation is distributed across multiple stakeholders influencing pricing, funding availability, and repayment structures.
      </p>

    </div>
  );
}