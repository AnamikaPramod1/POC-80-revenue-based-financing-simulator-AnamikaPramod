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

return ( <main className="min-h-screen bg-[#0b1220] text-white"> <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">


    {/* HEADER */}
    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
      <h1 className="text-3xl font-bold text-white">
        Revenue-Based Financing Simulator
      </h1>

      <p className="text-white/60 mt-1">
        Infocreon Internship Project
      </p>
    </div>

    {/* KPI ROW */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <div className="text-white/60 text-sm">Revenue</div>
        <div className="text-xl font-bold text-cyan-300">
          ${revenue.toLocaleString()}
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <div className="text-white/60 text-sm">Payback</div>
        <div className="text-xl font-bold text-white">
          {payback} Mo
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <div className="text-white/60 text-sm">Investor Return</div>
        <div className="text-xl font-bold text-green-400">
          {investorReturn}
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <div className="text-white/60 text-sm">Risk</div>
        <div className="text-xl font-bold text-amber-300">
          {risk}
        </div>
      </div>

    </div>

    {/* MAIN GRID 70:30 */}
    <div className="grid grid-cols-12 gap-6">

      {/* LEFT SIDE */}
      <div className="col-span-12 lg:col-span-8 space-y-6">

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-3">
            Monthly Revenue
          </h2>

          <RevenueSlider
            value={revenue}
            onChange={setRevenue}
          />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-3">
            Payback Curve
          </h2>

          <PaybackChart data={chartData} />
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-3">
              Stress Test
            </h2>

            <StressTest revenue={revenue} />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-3">
              Equity Comparison
            </h2>

            <EquityComparison revenue={revenue} />
          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-3">
            Export Plan
          </h2>

          <ExportPanel revenue={revenue} />
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="col-span-12 lg:col-span-4 space-y-6">

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-3">
            AI Intelligence Stream
          </h2>

          <Sidebar revenue={revenue} />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <Filters
            sector={sector}
            setSector={setSector}
          />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-3">
            Why This Matters
          </h2>

          <WhyThisMatters />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-3">
            Who Controls the Rail
          </h2>

          <WhoControlsRail />
        </div>

        {/* DATA ATTRIBUTION */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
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
