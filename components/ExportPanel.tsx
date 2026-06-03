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

  const downloadFile = (
    filename: string,
    content: string,
    type: string
  ) => {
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
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Export Plan
      </h2>

      <p className="text-sm text-gray-600 mb-5">
        Download simulation outputs for reporting, analysis,
        presentations, and investor discussions.
      </p>

      <div className="flex gap-3">
        <button
          onClick={exportCSV}
          className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-white font-medium hover:bg-blue-700 transition shadow-sm"
        >
          Export CSV
        </button>

        <button
          onClick={exportJSON}
          className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-white font-medium hover:bg-emerald-700 transition shadow-sm"
        >
          Export JSON
        </button>
      </div>
    </div>
  );
}