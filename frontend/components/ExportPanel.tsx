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
const csv = `Revenue,${data.revenue}
Timestamp,${data.timestamp}
Payback Months,${data.metrics.paybackMonths}
Investor Return,${data.metrics.investorReturn}
Risk,${data.metrics.risk}`.trim();


downloadFile(
  "rbf-simulation.csv",
  csv,
  "text/csv"
);


};

return ( <div className="space-y-5">


  <p className="text-sm text-white/60">
    Download simulation outputs for reporting,
    analysis, presentations, and investor
    discussions.
  </p>

  <div className="grid grid-cols-2 gap-3">

    <button
      onClick={exportCSV}
      className="rounded-xl bg-cyan-600 px-4 py-3 text-white font-medium hover:bg-cyan-500 transition shadow-lg"
    >
      Export CSV
    </button>

    <button
      onClick={exportJSON}
      className="rounded-xl bg-emerald-600 px-4 py-3 text-white font-medium hover:bg-emerald-500 transition shadow-lg"
    >
      Export JSON
    </button>

  </div>

</div>


);
}
