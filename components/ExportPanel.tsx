"use client";

type Props = {
  revenue: number;
};

export default function ExportPanel({ revenue }: Props) {
  const data = {
    revenue,
    timestamp: new Date().toISOString(),
    metrics: {
      paybackMonths: Math.max(6, Math.floor(500000 / revenue)),
      investorReturn: revenue > 100000 ? "1.8x" : "1.5x",
      risk: revenue > 100000 ? "Low" : "Medium",
    },
  };

  const downloadFile = (filename: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();

    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    downloadFile(
      "rbf-simulation.json",
      JSON.stringify(data, null, 2),
      "application/json"
    );
  };

  const exportCSV = () => {
    const csv = `
Revenue,${data.revenue}
Timestamp,${data.timestamp}
Payback Months,${data.metrics.paybackMonths}
Investor Return,${data.metrics.investorReturn}
Risk,${data.metrics.risk}
`.trim();

    downloadFile("rbf-simulation.csv", csv, "text/csv");
  };

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Export Plan</h2>

      <p className="text-sm text-white/70">
        Download simulation outputs for reporting, analysis, or presentation.
      </p>

      <div className="flex gap-2">
        <button
          onClick={exportCSV}
          className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-sm transition"
        >
          Export CSV
        </button>

        <button
          onClick={exportJSON}
          className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-sm transition"
        >
          Export JSON
        </button>
      </div>
    </div>
  );
}