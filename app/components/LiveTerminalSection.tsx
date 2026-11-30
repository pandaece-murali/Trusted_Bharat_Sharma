"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function LiveTerminalSection() {
  const [activeTab, setActiveTab] = useState<"eurusd" | "gold" | "nifty">("eurusd");

  const chartData = {
    eurusd: {
      title: "EUR/USD — 15-Minute Institutional Setup",
      session: "London & New York Overlap Session",
      model: "Liquidity Sweep + Fair Value Gap (FVG) Retest",
      entry: "1.08200",
      stopLoss: "1.08050 (15 pips)",
      target: "1.08770 (57 pips)",
      rr: "1 : 3.8 Risk-to-Reward",
      status: "Take Profit Target Achieved",
      candleSequence: [
        { height: 40, y: 70, isBullish: true, x: 30 },
        { height: 60, y: 50, isBullish: true, x: 65 },
        { height: 35, y: 45, isBullish: false, x: 100 },
        { height: 75, y: 30, isBullish: true, x: 135 },
        { height: 90, y: 20, isBullish: false, x: 170, sweep: true },
        { height: 45, y: 75, isBullish: false, x: 205 },
        { height: 30, y: 95, isBullish: true, x: 240, fvg: true },
        { height: 70, y: 65, isBullish: true, x: 275 },
        { height: 95, y: 35, isBullish: true, x: 310 },
        { height: 110, y: 10, isBullish: true, x: 345, target: true },
      ],
    },
    gold: {
      title: "XAU/USD (Gold) — 5-Minute Algorithmic Delivery",
      session: "US CPI Release Volatility Capture",
      model: "Asian Range Sweep + Expansion Phase",
      entry: "2,732.50",
      stopLoss: "2,726.00 ($6.50 risk)",
      target: "2,758.50 ($26.00 gain)",
      rr: "1 : 4.0 Risk-to-Reward",
      status: "High Probability Expansion",
      candleSequence: [
        { height: 30, y: 80, isBullish: false, x: 30 },
        { height: 40, y: 75, isBullish: true, x: 65 },
        { height: 50, y: 65, isBullish: false, x: 100 },
        { height: 100, y: 15, isBullish: true, x: 135, sweep: true },
        { height: 60, y: 60, isBullish: false, x: 170 },
        { height: 35, y: 85, isBullish: true, x: 205, fvg: true },
        { height: 80, y: 50, isBullish: true, x: 240 },
        { height: 105, y: 25, isBullish: true, x: 275 },
        { height: 125, y: 5, isBullish: true, x: 310, target: true },
        { height: 50, y: 20, isBullish: false, x: 345 },
      ],
    },
    nifty: {
      title: "NIFTY 50 — 5-Minute Opening Range Shift",
      session: "Indian Market Open (09:15 - 10:30 IST)",
      model: "Previous Day High (PDH) Sweep + Inversion",
      entry: "24,280",
      stopLoss: "24,250 (30 pts)",
      target: "24,400 (120 pts)",
      rr: "1 : 4.0 Risk-to-Reward",
      status: "Intraday Trend Continuation",
      candleSequence: [
        { height: 55, y: 65, isBullish: true, x: 30 },
        { height: 45, y: 50, isBullish: false, x: 65 },
        { height: 85, y: 20, isBullish: true, x: 100, sweep: true },
        { height: 40, y: 60, isBullish: false, x: 135 },
        { height: 30, y: 85, isBullish: true, x: 170, fvg: true },
        { height: 60, y: 65, isBullish: true, x: 205 },
        { height: 90, y: 40, isBullish: true, x: 240 },
        { height: 115, y: 15, isBullish: true, x: 275, target: true },
        { height: 50, y: 35, isBullish: false, x: 310 },
        { height: 40, y: 50, isBullish: true, x: 345 },
      ],
    },
  };

  const current = chartData[activeTab];

  return (
    <section className="py-10 sm:py-16 bg-[#050811] text-white relative overflow-hidden border-y border-slate-800">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-teal-500/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2.5 animate-float">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Real-Market Practical Execution
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Inside Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Institutional Analysis</span> Desk
          </h2>
          <p className="text-xs sm:text-base text-slate-300 mt-2 leading-relaxed">
            We don’t rely on retail indicator lag. We teach you how banks, market makers, and institutional algorithms deliver price through order blocks, liquidity sweeps, and fair value gaps.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex p-1 rounded-2xl bg-slate-900 border border-slate-850 shadow-inner">
            <button
              onClick={() => setActiveTab("eurusd")}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeTab === "eurusd"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Forex: EUR/USD
            </button>
            <button
              onClick={() => setActiveTab("gold")}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeTab === "gold"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Commodity: Gold (XAU)
            </button>
            <button
              onClick={() => setActiveTab("nifty")}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeTab === "nifty"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Indices: NIFTY 50
            </button>
          </div>
        </div>

        {/* Dark Terminal Interactive Display */}
        <div className="rounded-3xl bg-[#090e1c] border border-slate-800 dark-terminal-shadow overflow-hidden">
          
          {/* Terminal Window Header Bar */}
          <div className="px-5 py-3.5 bg-[#060a14] border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              <span className="ml-3 text-xs font-mono text-slate-400 font-semibold hidden sm:inline">
                {current.title}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full font-bold">
                ● LIVE ANALYSIS
              </span>
              <span className="text-slate-400 hidden md:inline">{current.session}</span>
            </div>
          </div>

          {/* Grid Layout: Visual Chart Simulator + Execution Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
            
            {/* Visual SVG Candlestick Chart with SMC Annotations */}
            <div className="lg:col-span-7 bg-[#040711] rounded-2xl p-5 border border-slate-800/90 relative overflow-hidden">
              
              {/* Background grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

              {/* Chart Overlay Annotations */}
              <div className="relative z-10 mb-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Model: <strong className="text-white">{current.model}</strong></span>
                <span className="text-emerald-400 font-bold">{current.rr}</span>
              </div>

              {/* SVG Candlestick Simulation */}
              <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 380 180" fill="none">
                  {/* Target Horizontal Line */}
                  <line x1="20" y1="20" x2="360" y2="20" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
                  <text x="25" y="16" fill="#10b981" fontSize="9" fontFamily="monospace" fontWeight="bold">TARGET (TP) {current.target}</text>

                  {/* Entry Horizontal Line */}
                  <line x1="20" y1="105" x2="360" y2="105" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                  <text x="25" y="101" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">ENTRY {current.entry}</text>

                  {/* Stop Loss Line */}
                  <line x1="20" y1="145" x2="360" y2="145" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
                  <text x="25" y="141" fill="#f43f5e" fontSize="9" fontFamily="monospace" fontWeight="bold">STOP LOSS (SL) {current.stopLoss}</text>

                  {/* Candlesticks */}
                  {current.candleSequence.map((c, i) => (
                    <g key={i} className="animate-candle">
                      <line
                        x1={c.x + 8}
                        y1={c.y - 12}
                        x2={c.x + 8}
                        y2={c.y + c.height + 12}
                        stroke={c.isBullish ? "#10b981" : "#f43f5e"}
                        strokeWidth="1.5"
                      />
                      <rect
                        x={c.x}
                        y={c.y}
                        width="16"
                        height={c.height}
                        rx="2"
                        fill={c.isBullish ? "#10b981" : "#f43f5e"}
                        opacity="0.95"
                      />
                      {c.sweep && (
                        <g>
                          <rect x={c.x - 30} y={c.y - 18} width="76" height="14" rx="4" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
                          <text x={c.x - 26} y={c.y - 8} fill="#f59e0b" fontSize="7" fontFamily="monospace" fontWeight="bold">LIQUIDITY SWEEP</text>
                        </g>
                      )}
                      {c.fvg && (
                        <g>
                          <rect x={c.x - 12} y={c.y + c.height + 4} width="40" height="14" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                          <text x={c.x - 8} y={c.y + c.height + 14} fill="#38bdf8" fontSize="7" fontFamily="monospace" fontWeight="bold">FVG TAP</text>
                        </g>
                      )}
                      {c.target && (
                        <g>
                          <circle cx={c.x + 8} cy={c.y - 8} r="6" fill="#10b981" className="animate-ping" opacity="0.75" />
                          <circle cx={c.x + 8} cy={c.y - 8} r="4" fill="#10b981" />
                        </g>
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              {/* Status footer badge inside chart */}
              <div className="mt-3 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Execution Status:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  {current.status}
                </span>
              </div>
            </div>

            {/* Execution Rules & Framework Highlights */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-emerald-400 font-bold block mb-1">
                  1. LIQUIDITY DISCOVERY
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Identify where retail stop-losses sit (equal highs/lows) before entering. Trade with the institutional sweep rather than being trapped by it.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-teal-400 font-bold block mb-1">
                  2. STRICT 1:3+ ASYMMETRIC PAYOFF
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every trade must mathematically offer at least 1:3 reward-to-risk. Even a 40% strike rate results in sustained long-term capital expansion.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs font-mono text-cyan-400 font-bold block mb-1">
                  3. FIXED 1% RISK ALLOCATION
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Position sizing calculated in lots/contracts prior to clicking buy/sell. Prop firm drawdown limits respected unconditionally.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#counselling-form"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Learn This Complete Framework 1-on-1</span>
                  <span>→</span>
                </a>
              </div>
            </div>

          </div>

          {/* Institutional Multi-Screen Floor Banner */}
          <div className="border-t border-slate-800/80 bg-slate-950/90 p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-slate-800">
                <Image
                  src="/trading-floor.jpg"
                  alt="Traders Trusted Academy Institutional Multi-Screen Trading Room"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  loading="lazy"
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700/80 backdrop-blur-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Live Academy Trading Room</span>
                </div>
              </div>
              <div className="md:col-span-7 space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Physical & Virtual Trading Floors
                </span>
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  Real Charts, Real Screens, Real Mentorship
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Students don&apos;t just watch video recordings. You experience active market sessions with multi-timeframe correlation, liquidity mapping, and trade execution under the direct guidance of NISM-qualified mentor Bharat Sharma.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] text-slate-300 border border-slate-700">
                    ✓ Multi-screen setups
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] text-slate-300 border border-slate-700">
                    ✓ Live London & NY sessions
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] text-slate-300 border border-slate-700">
                    ✓ Instant mentor feedback
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
