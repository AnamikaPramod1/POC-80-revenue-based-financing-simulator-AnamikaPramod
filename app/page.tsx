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

import { useCountUp } from "@/lib/useCountUp";

export default function Home() {
  const [revenue, setRevenue] = useState(50000);

  const chartData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      revenue: Math.round(revenue * (1 + i * 0.08)),
    }));
  }, [revenue]);

  // animated KPIs
  const animatedRevenue = useCountUp(revenue);
  const payback = Math.max(6, Math.floor(600000 / revenue));
  const animatedPayback = useCountUp(payback);

  const investorReturn =
    revenue > 120000 ? 2.2 : revenue > 70000 ? 1.8 : 1.5;

  const animatedReturn = useCountUp(investorReturn * 10) / 10;

  const risk =
    revenue > 120000 ? "Low" : revenue > 70000 ? "Medium" : "High";

  return (
    <main className="min-h-screen bg-[#eef6ff] text-gray-900">

      {/* PITCH HEADER */}
      <div className="max-w-7xl mx-auto px-6 pt-8">

        <div className="bg-gradient-to-r from-white to-blue-50 border border-blue-100 rounded-2xl p-6 shadow-sm">

          <div className="flex justify-between items-start">

            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Revenue-Based Financing Simulator
              </h1>

              <p className="text-gray-600 mt-1">
                Infocreon Internship • VC Pitch Mode
              </p>
            </div>

            <div className="text-right">
              <div className="text-xs text-gray-500">SYSTEM STATUS</div>
              <div className="text-green-600 font-semibold animate-pulse">
                LIVE SIMULATION
              </div>
            </div>

          </div>

          {/* QUICK INSIGHT STRIP */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
              Capital Formation Engine
            </span>

            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
              Revenue-Based Financing
            </span>

            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
              Investor Simulation Layer
            </span>
          </div>

        </div>

        {/* KPI STRIP */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">

          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-sm text-gray-500">Revenue</div>
            <div className="text-2xl font-bold text-blue-700">
              ${animatedRevenue.toLocaleString()}
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-sm text-gray-500">Payback Period</div>
            <div className="text-2xl font-bold">
              {animatedPayback} mo
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-sm text-gray-500">Investor Return</div>
            <div className="text-2xl font-bold text-green-600">
              {animatedReturn.toFixed(1)}x
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <div className="text-sm text-gray-500">Risk Score</div>
            <div className="text-2xl font-bold text-amber-600">
              {risk}
            </div>
          </div>

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">

          {/* LEFT (DEMO FLOW) */}
          <div className="lg:col-span-8 space-y-6">

            {/* CONTROL INPUT */}
            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <RevenueSlider value={revenue} onChange={setRevenue} />
            </div>

            {/* CORE CHART */}
            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <div className="flex justify-between mb-3">
                <h2 className="font-semibold">Payback Curve</h2>
                <span className="text-xs text-gray-500">
                  12-month projection
                </span>
              </div>

              <PaybackChart data={chartData} />
            </div>

            {/* ANALYTICS BLOCK */}
            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
                <StressTest revenue={revenue} />
              </div>

              <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
                <EquityComparison revenue={revenue} />
              </div>

            </div>

            {/* EXPORT */}
            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <ExportPanel revenue={revenue} />
            </div>

          </div>

          {/* RIGHT (VC INSIGHT PANEL) */}
          <div className="lg:col-span-4 space-y-6">

            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <Sidebar revenue={revenue} />
            </div>

            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <WhyThisMatters />
            </div>

            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <WhoControlsRail />
            </div>

            {/* VC FOOTER INSIGHT */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-4">
              <div className="text-xs text-gray-500 mb-1">
                VC INSIGHT
              </div>

              <div className="text-sm font-medium text-gray-800">
                Revenue-based financing reduces dilution risk while maintaining scalable repayment alignment.
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}