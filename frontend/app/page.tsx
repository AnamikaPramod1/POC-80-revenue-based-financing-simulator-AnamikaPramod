"use client";

import { useMemo, useState } from "react";

import Filters from "@/components/Filters";
import RevenueSlider from "@/components/RevenueSlider";
import PaybackChart from "@/components/PaybackChart";
import Sidebar from "@/components/Sidebar";
import StressTest from "@/components/StressTest";
import EquityComparison from "@/components/EquityComparison";
import ExportPanel from "@/components/ExportPanel";
import WhyThisMatters from "@/components/WhyThisMatters";
import WhoControlsRail from "@/components/WhoControlsRail";


export default function Home() {
const [revenue, setRevenue] = useState(50000);
const [sector, setSector] = useState("SaaS");
const [showSignature, setShowSignature] = useState(false);
const chartData = useMemo(() => {
return Array.from({ length: 12 }, (_, i) => ({
month: i + 1,
revenue: Math.round(revenue * (1 + i * 0.08)),
}));
}, [revenue]);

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

return ( <main className="min-h-screen bg-[#030712] text-white"> <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">


    {/* HEADER */}
    <div className="bg-gradient-to-r from-cyan-950/50 via-slate-900 to-blue-950/50 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 shadow-2xl">

  <div className="flex justify-between items-start">


<div>
  <h1 className="text-4xl font-bold text-white">
    Revenue-Based Financing Simulator
  </h1>

  <p className="text-cyan-300 mt-3">
    Real-Time Revenue-Based Financing Analytics Platform
  </p>

  <p className="text-white/60 mt-3 max-w-2xl">
    Explore repayment schedules, investor returns,
    ownership preservation and downside risk through
    interactive financing simulations.
  </p>
</div>

<button
  onClick={() => setShowSignature(true)}
  className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition"
>
  i
</button>


  </div>

</div>
{showSignature && (

  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">


<div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-[380px]">

  <h3 className="text-xl font-bold text-white mb-3">
    Digital Signature
  </h3>

  <div className="space-y-2 text-white/70">

    <div>
      Developed by:
      <span className="text-cyan-300 ml-2">
        Anamika Pramod E
      </span>
    </div>

    <div>
      Infocreon Internship Project
    </div>

    <div>
      Revenue-Based Financing Simulator
    </div>

  </div>

  <button
    onClick={() => setShowSignature(false)}
    className="mt-5 w-full rounded-xl bg-cyan-600 py-2 hover:bg-cyan-500 transition"
  >
    Close
  </button>

</div>


  </div>
)}


    {/* KPI ROW */}

<div className="grid grid-cols-1 md:grid-cols-4 gap-4">

  <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-500/10 rounded-2xl p-5 shadow-lg hover:border-cyan-500/30 transition">
    <div className="text-white/50 text-sm mb-2">
      Revenue
    </div>


<div className="text-3xl font-bold text-cyan-300">
  ${revenue.toLocaleString()}
</div>

<div className="text-xs text-white/40 mt-2">
  Monthly recurring revenue
</div>


  </div>

  <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 rounded-2xl p-5 shadow-lg hover:border-white/20 transition">
    <div className="text-white/50 text-sm mb-2">
      Payback
    </div>


<div className="text-3xl font-bold text-white">
  {payback}
  <span className="text-lg ml-1 text-white/50">
    Mo
  </span>
</div>

<div className="text-xs text-white/40 mt-2">
  Estimated repayment period
</div>


  </div>

  <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-green-500/10 rounded-2xl p-5 shadow-lg hover:border-green-500/30 transition">
    <div className="text-white/50 text-sm mb-2">
      Investor Return
    </div>


<div className="text-3xl font-bold text-green-400">
  {investorReturn}
</div>

<div className="text-xs text-white/40 mt-2">
  Expected return multiple
</div>


  </div>

  <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-amber-500/10 rounded-2xl p-5 shadow-lg hover:border-amber-500/30 transition">
    <div className="text-white/50 text-sm mb-2">
      Risk Level
    </div>


<div className="text-3xl font-bold text-amber-300">
  {risk}
</div>

<div className="text-xs text-white/40 mt-2">
  Portfolio risk assessment
</div>


  </div>

</div>

    {/* MAIN GRID 70:30 */}
    <div className="grid grid-cols-12 gap-6">

      {/* LEFT SIDE */}
      <div className="col-span-12 lg:col-span-8 space-y-6">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-3">
            Monthly Revenue
          </h2>

          <RevenueSlider
            value={revenue}
            onChange={setRevenue}
          />
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-3">
            Payback Curve
          </h2>

          <PaybackChart data={chartData} />
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
            <h2 className="text-white font-semibold ">
              Stress Test
            </h2>

            <StressTest revenue={revenue} />
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
            <h2 className="text-white font-semibold mb-3">
              Equity Comparison
            </h2>

            <EquityComparison revenue={revenue} />
          </div>

        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-3">
            Export Plan
          </h2>

          <ExportPanel revenue={revenue} />
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="col-span-12 lg:col-span-4 space-y-6">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-3">
            AI Intelligence Stream
          </h2>

          <Sidebar revenue={revenue} />
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <Filters
            sector={sector}
            setSector={setSector}
          />
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-3">
            Why This Matters
          </h2>

          <WhyThisMatters />
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-3">
            Who Controls the Rail
          </h2>

          <WhoControlsRail />
        </div>

        {/* DATA ATTRIBUTION */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-5">
          <h2 className="text-white font-semibold mb-2">
            Data Sources
          </h2>

          <p className="text-sm text-white/60">
            Economic reference indicators sourced from
            World Bank Open Data and FRED.
          </p>

          <p className="mt-3 text-xs text-cyan-300">
            Revenue, financing contracts, repayment
            schedules and investment scenarios are
            simulated for demonstration purposes.
          </p>
        </div>

      </div>

    </div>

  </div>
</main>


);
}
