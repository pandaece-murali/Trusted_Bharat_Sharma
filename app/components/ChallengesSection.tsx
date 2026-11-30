"use client";

import React from "react";
import { TrendingDownIcon, TargetIcon, BrainIcon, SlidersIcon, CompassIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function ChallengesSection() {
  const challenges = [
    {
      icon: TrendingDownIcon,
      title: "No Defined Written Strategy",
      problem: "Entering trades randomly based on intuition, social media buzz, or half-understood chart patterns.",
      solution: "Develop a rule-based written trading plan with checklist criteria before risk is allocated.",
    },
    {
      icon: TargetIcon,
      title: "Guesswork in Entries & Exits",
      problem: "Chasing green candles, guessing stop-loss levels, and getting stopped out before the real expansion.",
      solution: "Master institutional liquidity zones, order blocks, and high-probability invalidation levels.",
    },
    {
      icon: BrainIcon,
      title: "Emotional Revenge Trading",
      problem: "Reacting impulsively after a losing trade, increasing lot sizes, and blowing trading accounts.",
      solution: "Rigid position sizing frameworks, fixed drawdown limits, and daily loss stop protocols.",
    },
    {
      icon: SlidersIcon,
      title: "Indicator Clutter & Overload",
      problem: "Stacking 6+ overlapping indicators (RSI, MACD, Bollinger Bands) giving conflicting signals.",
      solution: "Clean price action, market structure, wave analysis, and smart money flow on raw charts.",
    },
    {
      icon: CompassIcon,
      title: "Confusion Across Markets",
      problem: "Not knowing how currency sessions, gold liquidity, or derivative contracts differ.",
      solution: "Segment-specific training tailored specifically for Forex, Stocks, Gold (XAUUSD), or Options.",
    },
  ];

  return (
    <section className="py-10 sm:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold mb-2.5">
              <span>The Reality of Learning Markets Alone</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Common Challenges in Self-Taught Trading
            </h2>
            <p className="text-xs sm:text-base text-slate-600 mt-2 leading-relaxed">
              Many learners begin their trading journey through scattered social media clips, conflicting group messages, and painful trial-and-error. Our structured classes replace costly guesswork with an institutional, repeatable framework.
            </p>
          </div>
        </ScrollReveal>

        {/* Challenges Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((c, index) => {
            const Icon = c.icon;
            return (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="rounded-2xl bg-white border border-slate-200 p-6 clean-card-shadow hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 mb-4 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                      <Icon className="w-6 h-6 text-slate-700" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {c.title}
                    </h3>
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-900">
                        <span className="font-bold text-rose-700 block mb-0.5">The Trap:</span>
                        {c.problem}
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-900">
                        <span className="font-bold text-emerald-700 block mb-0.5">The Academy Fix:</span>
                        {c.solution}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}

          {/* Solution Callout Card */}
          <ScrollReveal delay={500}>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 text-white p-7 shadow-lg flex flex-col justify-between h-full hover:-translate-y-1 transition-all duration-300">
              <div>
                <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                  The Objective: Independence
                </span>
                <h3 className="text-xl font-black text-white mt-4 mb-2">
                  Replace Guesswork with Structured Repeatability
                </h3>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  You will not rely on tips, telegram groups, or external advisory calls. We train you to independently analyse raw charts, calculate exact position sizes, and manage risk like professional institutions.
                </p>
              </div>
              <div className="pt-6">
                <a
                  href="#counselling-form"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-xs tracking-wide transition shadow-md"
                >
                  <span>Enquire for Next Batch</span>
                  <svg className="w-4 h-4 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
