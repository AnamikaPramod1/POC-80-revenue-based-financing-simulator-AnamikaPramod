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
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Who Controls the Rail</h2>

      <ul className="space-y-1 text-sm text-white/70">
        {actors.map((a) => (
          <li key={a}>• {a}</li>
        ))}
      </ul>

      <p className="text-xs text-white/50">
        Capital formation is distributed across multiple stakeholders influencing pricing and access.
      </p>
    </div>
  );
}