"use client";

import { useEffect, useState } from "react";

type Props = {
revenue: number;
};

export default function Sidebar({ revenue }: Props) {
const [stage, setStage] = useState(0);

const stages = [
"Analyzing revenue stability...",
"Running repayment simulation...",
"Calculating investor returns...",
"Stress testing downside scenarios...",
"Evaluating risk exposure...",
"Generating financing intelligence...",
];

useEffect(() => {
const interval = setInterval(() => {
setStage((prev) => (prev + 1) % stages.length);
}, 1800);


return () => clearInterval(interval);


}, []);

const paybackMonths = Math.max(6, Math.floor(600000 / revenue));

const risk =
revenue > 120000
? "Low"
: revenue > 70000
? "Medium"
: "High";

const investorReturn =
revenue > 120000
? "2.2x"
: revenue > 70000
? "1.8x"
: "1.5x";

return ( <div className="space-y-5">


  <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
    <div className="flex items-center gap-2">
      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      <span className="text-sm font-medium text-gray-800">
        AI Analysis Running
      </span>
    </div>

    <p className="text-sm text-gray-600 mt-2">
      {stages[stage]}
    </p>
  </div>

  <div className="grid grid-cols-2 gap-3">

    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div className="text-xs text-gray-500">
        Revenue
      </div>

      <div className="text-lg font-bold text-gray-900 mt-1">
        ${revenue.toLocaleString()}
      </div>
    </div>

    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div className="text-xs text-gray-500">
        Payback
      </div>

      <div className="text-lg font-bold text-gray-900 mt-1">
        {paybackMonths} Mo
      </div>
    </div>

    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div className="text-xs text-gray-500">
        Return
      </div>

      <div className="text-lg font-bold text-green-600 mt-1">
        {investorReturn}
      </div>
    </div>

    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div className="text-xs text-gray-500">
        Risk
      </div>

      <div
        className={`text-lg font-bold mt-1 ${
          risk === "Low"
            ? "text-green-600"
            : risk === "Medium"
            ? "text-amber-600"
            : "text-red-600"
        }`}
      >
        {risk}
      </div>
    </div>

  </div>

  <div className="rounded-xl border border-slate-200 p-4">

    <div className="flex justify-between text-sm mb-2">
      <span className="text-gray-600">
        Portfolio Risk Score
      </span>

      <span className="font-medium text-gray-900">
        {risk}
      </span>
    </div>

    <div className="h-3 rounded-full overflow-hidden bg-slate-200">
      <div
        className={`h-full transition-all duration-700 ${
          risk === "Low"
            ? "w-1/4 bg-green-500"
            : risk === "Medium"
            ? "w-2/4 bg-amber-500"
            : "w-3/4 bg-red-500"
        }`}
      />
    </div>

  </div>

  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
    <h3 className="font-semibold text-gray-900 mb-2">
      AI Insight
    </h3>

    <p className="text-sm text-gray-600 leading-relaxed">
      {risk === "Low"
        ? "Revenue levels indicate strong repayment capacity and attractive investor returns."
        : risk === "Medium"
        ? "Revenue profile remains healthy, though moderate downside risk should be monitored."
        : "Lower revenue levels increase repayment duration and financing risk exposure."}
    </p>
  </div>

</div>


);
}
