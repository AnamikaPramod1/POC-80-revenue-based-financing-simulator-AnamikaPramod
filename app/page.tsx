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

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* HEADER */}
        <div className="relative bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">

          {/* DIGITAL SIGNATURE ICON */}
          <div className="absolute top-4 right-4">
            <div className="relative group cursor-pointer">

              {/* ICON */}
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold shadow-sm hover:bg-blue-200 transition">
                i
              </div>

              {/* TOOLTIP */}
              <div className="absolute right-0 mt-2 w-64 opacity-0 group-hover:opacity-100 transition bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs text-gray-700 z-50">
                <div className="font-semibold text-gray-900 mb-1">
                  Digital Signature
                </div>

                <div className="text-gray-600 leading-relaxed">
                  Built by <span className="font-medium">Anamika Pramod</span><br />
                  Infocreon Internship Project<br />
                  Revenue-Based Financing Simulator<br />
                  © 2026 All rights reserved
                </div>
              </div>

            </div>
          </div>

          {/* HEADER CONTENT */}
          <h1 className="text-3xl font-bold text-slate-900">
            Revenue-Based Financing Simulator
          </h1>

          <p className="text-gray-600 mt-1">
            Infocreon Internship • VC Pitch Mode
          </p>

        </div>

        {/* KPI STRIP */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT */}
          <div className="lg:col-span-8 space-y-6">

            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <RevenueSlider value={revenue} onChange={setRevenue} />
            </div>

            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <h2 className="font-semibold mb-3">Payback Curve</h2>
              <PaybackChart data={chartData} />
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
                <StressTest revenue={revenue} />
              </div>

              <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
                <EquityComparison revenue={revenue} />
              </div>

            </div>

            <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
              <ExportPanel revenue={revenue} />
            </div>

          </div>

          {/* RIGHT */}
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

          </div>

        </div>

      </div>
    </main>
  );
}