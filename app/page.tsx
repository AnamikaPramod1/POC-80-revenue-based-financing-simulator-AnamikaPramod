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
    return Array.from({ length: 12 }, (_, i) => {
      const growth = revenue * (1 + i * 0.08);
      return {
        month: i + 1,
        revenue: Math.round(growth),
      };
    });
  }, [revenue]);

  return (
    <main className="min-h-screen bg-[#050814] text-white relative overflow-hidden">

      {/* glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

      <div className="relative max-w-7xl mx-auto px-6 py-8 grid grid-cols-12 gap-6">

        {/* HEADER */}
        <div className="col-span-12">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
            <h1 className="text-3xl font-semibold tracking-tight">
              Revenue-Based Financing Simulator
            </h1>
            <p className="text-white/60 mt-2">
              Capital Formation Intelligence Dashboard • Investor-grade simulation engine
            </p>
          </div>
        </div>

        {/* LEFT */}
        <div className="col-span-8 space-y-6">

          {/* SLIDER */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-cyan-400/30 transition">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">Monthly Revenue</h2>
              <span className="text-cyan-300 font-semibold text-xl">
                ${revenue.toLocaleString()}
              </span>
            </div>

            <RevenueSlider value={revenue} onChange={setRevenue} />
          </div>

          {/* CHART */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
            <h2 className="text-lg font-medium mb-4">Payback Curve</h2>
            <PaybackChart data={chartData} />
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 gap-6">

            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <StressTest revenue={revenue} />
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <EquityComparison revenue={revenue} />
            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="col-span-4 space-y-6">

          {/* AI PANEL */}
          <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-b from-cyan-500/10 to-transparent backdrop-blur-xl p-5 shadow-[0_0_40px_rgba(34,211,238,0.08)]">
            <h2 className="text-cyan-300 font-medium mb-3">
              AI Intelligence Stream
            </h2>
            <Sidebar revenue={revenue} />
          </div>

          {/* WHY */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
            <WhyThisMatters />
          </div>

          {/* CONTROL */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
            <WhoControlsRail />
          </div>

          {/* EXPORT */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:border-white/20 transition">
            <ExportPanel revenue={revenue} />
          </div>

        </div>

      </div>
    </main>
  );
}