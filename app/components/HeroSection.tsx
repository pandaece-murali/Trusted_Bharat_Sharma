"use client";

import React from "react";
import Image from "next/image";
import LeadForm from "./LeadForm";
import { ShieldCheckIcon, StarIcon } from "./Icons";

export default function HeroSection() {
  return (
    <section className="relative pt-4 pb-8 sm:pt-6 sm:pb-12 lg:py-12 overflow-hidden hero-light-gradient border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          
          {/* Left Column: PPC Headline, Trust Signals & Value Propositions */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            
            {/* Top Qualification Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>Mentor-Led Market Education for Beginners & Self-Taught Learners</span>
            </div>

            {/* Main Google Ads High-Impact Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[2.75rem] font-black text-slate-900 tracking-tight leading-[1.2]">
              Structured <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700">Forex Trading</span> Courses, Stock Market Training & Options Trading Classes
            </h1>

            {/* Subtitle / Core Hook */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Traders Trusted Academy offers a step-by-step curriculum built around chart analysis, technical frameworks, risk management, and trading discipline — taught by active, <strong className="text-slate-900 font-bold">NISM-qualified market educator Bharat Sharma</strong>.
            </p>

            {/* Strict Regulatory Banner / Trust badge */}
            <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center gap-2.5 sm:gap-3 clean-card-shadow">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                <ShieldCheckIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700" />
              </div>
              <div className="text-left">
                <span className="font-bold text-slate-900 block text-xs">Strict Educational Integrity:</span>
                <span className="text-[11px] sm:text-xs text-slate-600">We provide market education only. No tips. No signals. No advisory services. Learn to trade independently.</span>
              </div>
            </div>

            {/* Key Value Pillars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 pt-1 text-left">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5 clean-card-shadow">
                <span className="text-emerald-600 text-base font-black">✓</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Live Chart Analysis</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Real-time breakdown, not static theory slides</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5 clean-card-shadow">
                <span className="text-emerald-600 text-base font-black">✓</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">NISM-Qualified Mentor</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Mentored by Bharat Sharma directly</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5 clean-card-shadow">
                <span className="text-emerald-600 text-base font-black">✓</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Prop Firm & Risk Rules</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Evaluation rules, position sizing & drawdowns</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5 clean-card-shadow">
                <span className="text-emerald-600 text-base font-black">✓</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">3 Flexible Formats</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Offline Classroom, Live Online & Recorded</p>
                </div>
              </div>
            </div>

            {/* Live Student Community Avatar Proof */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-slate-600">
              <div className="flex -space-x-2">
                <div className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-xs">
                  <Image src="/offline-classroom.jpg" alt="Student" fill sizes="32px" className="object-cover" />
                </div>
                <div className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-xs">
                  <Image src="/live-online-class.jpg" alt="Student" fill sizes="32px" className="object-cover" />
                </div>
                <div className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-xs">
                  <Image src="/chart-analysis.jpg" alt="Student" fill sizes="32px" className="object-cover" />
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center border-2 border-white shadow-xs">
                  500+
                </div>
              </div>
              <div className="text-left leading-tight">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                  <span className="text-slate-800 font-bold text-xs ml-1">4.9/5</span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">Mentored across Forex, Stocks & Options</span>
              </div>
            </div>

            {/* Quick CTAs and Modes */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#counselling-form"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm tracking-wide shadow-md shadow-emerald-600/20 transition transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                Book a Free Counselling Session
              </a>
              <a
                href="#curriculum"
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 hover:text-slate-900 font-bold text-sm transition cursor-pointer"
              >
                View Course Details ↓
              </a>
            </div>

            {/* Educational Disclaimer text right under Hero CTA */}
            <p className="text-[11px] text-slate-500 italic max-w-xl mx-auto lg:mx-0">
              *Educational content only. Trading in financial markets involves substantial risk, including loss of capital. No returns, profits or outcomes are promised or implied.
            </p>

          </div>

          {/* Right Column: Lead Generation Form (Immediate Conversion Driver) */}
          <div className="lg:col-span-5">
            <LeadForm
              id="counselling-form"
              sourceContext="Above the Fold Hero Form"
              title="Book Your Free Course Counselling Session"
              subtitle="Speak with our team to understand which course suits your current level, how batches run, and fee structures. Zero obligation."
            />
          </div>

        </div>
      </div>
    </section>
  );
}
