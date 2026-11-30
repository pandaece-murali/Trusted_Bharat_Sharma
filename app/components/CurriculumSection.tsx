"use client";

import React, { useState } from "react";
import Image from "next/image";
import { InfoIcon } from "./Icons";

export default function CurriculumSection() {
  const [activeCourse, setActiveCourse] = useState(0);

  const courses = [
    {
      name: "Forex Trading Courses",
      badge: "High Demand",
      image: "/offline-classroom.jpg",
      imageAlt: "Forex trading masterclass curriculum session",
      summary: "Master major and minor currency market structure, session liquidity, and institutional SMC frameworks.",
      covers: "Currency market structure, technical analysis, price behaviour, strategy building, risk control.",
      topics: [
        "Major & Minor FX Pairs dynamics",
        "London & New York session volume shifts",
        "Institutional order blocks & liquidity sweeps",
        "Position sizing & lot size risk calculator",
        "High-probability entry & invalidation rules",
      ],
    },
    {
      name: "Stock Market Trading",
      badge: "Foundational",
      image: "/chart-analysis.jpg",
      imageAlt: "Stock market chart analysis and swing trading",
      summary: "Comprehensive market mechanics, equity chart reading, and practical swing/intraday execution concepts.",
      covers: "Market mechanics, chart reading, technical analysis, practical execution concepts.",
      topics: [
        "Equity price action & volume spread analysis",
        "Breakout vs. fakeout identification",
        "Sector rotation & relative strength",
        "Support, resistance & trendline dynamics",
        "Multi-timeframe swing trading systems",
      ],
    },
    {
      name: "Gold (XAU/USD) Trading",
      badge: "Specialized",
      image: "/trading-floor.jpg",
      imageAlt: "Gold commodity liquidity and algorithmic moves",
      summary: "Understand the unique volatility, liquidity behavior, and algorithmic delivery of Gold.",
      covers: "Gold market behaviour, liquidity, price action and strategy frameworks.",
      topics: [
        "XAU/USD specific liquidity behavior",
        "High-impact macroeconomic news handling (CPI, NFP, FOMC)",
        "Asian range accumulation & NY session expansions",
        "Fixed risk frameworks for high-volatility moves",
      ],
    },
    {
      name: "Options Trading Courses",
      badge: "Risk-Defined",
      image: "/live-online-class.jpg",
      imageAlt: "Options derivatives and defined-risk spreads",
      summary: "Focus on contract mechanics, risk management, and structural strategies — not directional guessing.",
      covers: "Options fundamentals, strategy construction, market structure, risk management.",
      topics: [
        "Options Greeks (Delta, Theta, Gamma, Vega) in plain English",
        "Defined-risk non-directional strategies (Spreads, Condors)",
        "Hedging techniques & drawdown protection",
        "Implied volatility (IV) & premium decay exploitation",
      ],
      note: "Our options trading classes and training modules focus on understanding contract mechanics and risk — not on predicting market direction.",
    },
    {
      name: "Crypto Trading",
      badge: "24/7 Markets",
      image: "/crypto-trading.jpg",
      imageAlt: "24/7 Crypto market structure and trend execution",
      summary: "Navigate 24/7 volatility using institutional market structure, trend reading, and technical discipline.",
      covers: "Crypto market structure, price action, technical analysis, trend reading.",
      topics: [
        "Bitcoin & Ethereum liquidity cycles",
        "Order flow & exchange funding rates",
        "Managing extreme volatility & leverage risks",
        "High-timeframe trend continuation frameworks",
      ],
    },
    {
      name: "Index Trading",
      badge: "Intraday Focus",
      image: "/trading-floor.jpg",
      imageAlt: "Index trading and opening range breakout setups",
      summary: "Disciplined execution on major indices (Nifty, BankNifty, US30, NAS100) using opening ranges and price action.",
      covers: "Index movement, setup identification, chart analysis, disciplined execution.",
      topics: [
        "Opening range breakout & mean reversion",
        "Heavyweight component tracking",
        "Intraday scalp vs intraday trend setups",
        "Strict daily maximum loss rules",
      ],
    },
  ];

  const syllabusPoints = [
    { title: "Technical Analysis", desc: "Foundational chart basics to advanced multi-timeframe analysis" },
    { title: "Wave Analysis", desc: "Elliott wave principles, impulse waves and corrective cycles" },
    { title: "Demand & Supply Zones", desc: "True institutional imbalance areas rather than retail lines" },
    { title: "Liquidity Concepts", desc: "Buy-side & sell-side liquidity, stop hunts, and fair value gaps (FVG)" },
    { title: "Smart Money Concepts (SMC)", desc: "Market structure shift (MSS), break of structure (BOS), order blocks" },
    { title: "Options & Gold Frameworks", desc: "Specialized strategy playbooks tailored to commodity & derivative assets" },
    { title: "Risk Management & Sizing", desc: "Strict position sizing, risk-to-reward ratios (1:2 minimum) & capital preservation" },
    { title: "Trading Psychology & Discipline", desc: "Overcoming fear, greed, FOMO, and revenge trading via rule checklists" },
  ];

  const selected = courses[activeCourse];

  return (
    <section id="curriculum" className="py-10 sm:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold mb-2.5">
            <span>Comprehensive Market Syllabus</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Explore Our Trading Courses & Curriculum
          </h2>
          <p className="text-xs sm:text-base text-slate-600 mt-2 leading-relaxed">
            Every course is engineered with one core objective: <span className="text-slate-900 font-bold">Independence</span>. You learn how to dissect charts, identify setups, and manage risk without depending on any external advisory signals.
          </p>
        </div>

        {/* Mobile Horizontal Tabs Pill Bar */}
        <div className="lg:hidden mb-4 -mx-4 px-4 overflow-x-auto flex gap-2 pb-2 scrollbar-none">
          {courses.map((course, idx) => {
            const isSelected = activeCourse === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveCourse(idx)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "bg-white text-slate-700 border border-slate-200"
                }`}
              >
                <span>{course.name}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`}>
                  {course.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tabbed Interactive Courses View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-10">
          
          {/* Desktop Course Selector Tabs */}
          <div className="hidden lg:block lg:col-span-5 space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
              Select Market Segment
            </h3>
            {courses.map((course, idx) => {
              const isSelected = activeCourse === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveCourse(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition duration-200 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-emerald-600 border-emerald-600 text-white shadow-md"
                      : "bg-white border-slate-200 hover:border-slate-300 text-slate-800 clean-card-shadow"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm sm:text-base">{course.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isSelected ? "bg-white text-emerald-800" : "bg-slate-100 text-slate-600"
                      }`}>
                        {course.badge}
                      </span>
                    </div>
                    <p className={`text-xs line-clamp-1 mt-1 ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                      {course.covers}
                    </p>
                  </div>
                  <span className={`text-lg font-bold transition ${isSelected ? "text-white translate-x-1" : "text-slate-400"}`}>
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Course Details Card with Dynamic Image */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 overflow-hidden clean-card-shadow">
            
            {/* Header Image for Active Course - Guaranteed full head & instructor visibility */}
            <div className="relative h-56 sm:h-72 md:h-80 w-full bg-slate-900 overflow-hidden">
              <Image
                src={selected.image}
                alt={selected.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
                loading="lazy"
                className="object-cover object-top"
                style={{ objectPosition: "center 8%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
              <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-end justify-between">
                <div>
                  <span className="text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-emerald-500 text-slate-950 shadow-sm">
                    {selected.badge}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-black text-white mt-1 drop-shadow-sm">
                    {selected.name}
                  </h3>
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-200 hidden sm:inline bg-slate-900/60 px-2.5 py-1 rounded-md backdrop-blur-xs">
                  Offline & Online
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-7">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selected.summary}
              </p>

              <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-700 font-bold block mb-1">What the Curriculum Covers:</span>
                <p className="text-slate-600">{selected.covers}</p>
              </div>

              <div className="mt-4">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Key Modules & Frameworks:
                </h4>
                <ul className="space-y-2">
                  {selected.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        ✓
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.note && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-start gap-2">
                  <InfoIcon className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{selected.note}</span>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-500 text-center sm:text-left">
                  Want to see the full syllabus PDF with week-by-week module breakdown?
                </div>
                <a
                  href="#counselling-form"
                  className="w-full sm:w-auto text-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-wide shadow-sm transition whitespace-nowrap cursor-pointer transform hover:scale-105 active:scale-95"
                >
                  Get Full Course Details & Fees →
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* The Curriculum at a Glance (8 Pillars from Page 3) */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              The Curriculum at a Glance
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Core conceptual mastery integrated across all our trading programs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {syllabusPoints.map((item, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 clean-card-shadow hover:-translate-y-1 transition duration-200"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto italic font-medium">
              &quot;The educational objective is independence: learning to analyse charts and build a personal trading plan rather than relying on third-party calls.&quot;
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
