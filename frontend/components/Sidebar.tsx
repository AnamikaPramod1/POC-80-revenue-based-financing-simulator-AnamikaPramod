"use client";

import { useEffect, useState } from "react";

type Props = {
revenue: number;
};

export default function Sidebar({ revenue }: Props) {
const [stage, setStage] = useState(0);

const stages = [
"Analyzing revenue stability...",
"Evaluating repayment velocity...",
"Simulating downside exposure...",
"Mapping investor return curve...",
"Calculating risk-adjusted pricing...",
];

useEffect(() => {
const interval = setInterval(() => {
setStage((prev) => (prev + 1) % stages.length);
}, 1400);


return () => clearInterval(interval);


}, []);

const payback = Math.max(6, Math.floor(600000 / revenue));

const investorReturn =
revenue > 120000
? "2.2x"
: revenue > 70000
? "1.8x"
: "1.5x";

const risk =
revenue > 120000
? "Low"
: revenue > 70000
? "Medium"
: "High";

return ( <div className="space-y-5">


  <div>
    <div className="text-cyan-300 text-sm font-medium animate-pulse">
      AI Analysis Running
    </div>

    <div className="text-white/60 text-sm mt-2">
      {stages[stage]}
    </div>
  </div>

  <div className="grid grid-cols-2 gap-3">

    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <div className="text-xs text-white/50">Revenue</div>
      <div className="text-cyan-300 font-bold text-lg">
        ${revenue.toLocaleString()}
      </div>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <div className="text-xs text-white/50">Payback</div>
      <div className="text-white font-bold text-lg">
        {payback} Mo
      </div>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <div className="text-xs text-white/50">Return</div>
      <div className="text-green-400 font-bold text-lg">
        {investorReturn}
      </div>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <div className="text-xs text-white/50">Risk</div>
      <div className="text-amber-300 font-bold text-lg">
        {risk}
      </div>
    </div>

  </div>

  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4">
    <div className="text-xs text-white/50 mb-2">
      Portfolio Risk Score
    </div>

    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
      <div
        className={`h-full transition-all duration-700 ${
          risk === "Low"
            ? "w-1/4 bg-green-400"
            : risk === "Medium"
            ? "w-2/4 bg-yellow-400"
            : "w-3/4 bg-red-400"
        }`}
      />
    </div>

    <div className="text-sm text-white mt-2">
      {risk}
    </div>
  </div>

</div>


);
}
