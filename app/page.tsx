"use client";

import { useMemo, useState } from "react";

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

  const chartData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      revenue: Math.round(revenue * (1 + i * 0.08)),
    }));
  }, [revenue]);

  const paybackMonths = Math.max(6, Math.floor(600000 / revenue));

  const investorReturn =
    revenue > 120000 ? "2.2x" : revenue > 70000 ? "1.8x" : "1.5x";

  const risk =
    revenue > 120000 ? "Low" : revenue > 70000 ? "Medium" : "High";

  return (
    <main className="min-h-screen bg-[#dbeafe] text-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-8">
{/* HERO HEADER */}
<div className="bg-gradient-to-r from-sky-100 via-cyan-50 to-blue-100 border border-blue-200 rounded-3xl p-8 shadow-lg mb-8">
  <h1 className="text-4xl font-bold text-slate-800 mb-2">
    Revenue-Based Financing Simulator
  </h1>

  <p className="text-blue-700 font-medium text-lg">
    Infocreon Internship Project
  </p>

  <p className="text-slate-600 mt-3 max-w-3xl leading-relaxed">
    Explore revenue-based financing scenarios, investor returns,
    payback periods, ownership retention, and downside risk
    through an interactive capital formation simulation.
  </p>

  <div className="flex flex-wrap gap-3 mt-5">
    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
      Capital Formation
    </span>

    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium">
      Revenue Simulation
    </span>

    <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-medium">
      Investor Analytics
    </span>
  </div>
</div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="text-sm text-gray-500 mb-1">
              Monthly Revenue
            </div>

            <div className="text-3xl font-bold text-blue-700">
              ${revenue.toLocaleString()}
            </div>
          </div>

          <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="text-sm text-gray-500 mb-1">
              Payback Period
            </div>

            <div className="text-3xl font-bold text-gray-900">
              {paybackMonths} Mo
            </div>
          </div>

          <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="text-sm text-gray-500 mb-1">
              Investor Return
            </div>

            <div className="text-3xl font-bold text-green-600">
              {investorReturn}
            </div>
          </div>

          <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="text-sm text-gray-500 mb-1">
              Risk Level
            </div>

            <div
              className={`text-3xl font-bold ${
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

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT SECTION */}
          <div className="lg:col-span-8 space-y-6">

            {/* Revenue Slider */}
            <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-6 hover:shadow-xl transition">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                  📈 Monthly Revenue
                </h2>

                <span className="text-blue-700 font-bold text-xl">
                  ${revenue.toLocaleString()}
                </span>
              </div>

              <RevenueSlider
                value={revenue}
                onChange={setRevenue}
              />
            </div>

            {/* Chart */}
            <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-6 hover:shadow-xl transition">

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">
                  📊 Payback Curve
                </h2>

                <div className="text-sm text-gray-600">
                  Growth Projection (12 Months)
                </div>
              </div>

              <PaybackChart data={chartData} />
            </div>

            {/* Stress + Equity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl transition">
                <StressTest revenue={revenue} />
              </div>

              <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl transition">
                <EquityComparison revenue={revenue} />
              </div>

            </div>

            {/* Export */}
            <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl transition">
              <ExportPanel revenue={revenue} />
            </div>

          </div>

          {/* RIGHT SECTION */}
          <div className="lg:col-span-4 space-y-6">

            <div className="bg-[#eff6ff] border border-blue-300 rounded-2xl shadow-md p-5 hover:shadow-xl transition">
              <h2 className="text-blue-700 font-semibold mb-4">
                🤖 AI Intelligence Stream
              </h2>

              <Sidebar revenue={revenue} />
            </div>

            <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl transition">
              <WhyThisMatters />
            </div>

            <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-xl transition">
              <WhoControlsRail />
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}