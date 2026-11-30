"use client";

import React from "react";

export default function HeaderNotice() {
  return (
    <>
      {/* Top Compliance Bar (Clean Light Style) */}
      <div className="bg-emerald-50 border-b border-emerald-100 text-xs py-1.5 px-3 text-center text-emerald-900">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-600"></span>
            <span className="font-bold text-emerald-800">Pure Market Education Only:</span>
            <span className="text-emerald-700">No Tips • No Signals • No Advisory</span>
          </div>
          <div className="hidden md:flex items-center gap-3 text-emerald-800 text-[11px] font-medium">
            <span>✓ NISM-Qualified Mentor</span>
            <span>•</span>
            <span>Offline & Live Online Batches</span>
            <span>•</span>
            <a href="#counselling-form" className="text-emerald-700 hover:text-emerald-900 underline font-semibold">
              Next Batch Starting Soon
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header (Clean White, No WhatsApp button) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-black text-lg sm:text-xl shadow-md shadow-emerald-600/20">
              T
            </div>
            <div>
              <div className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                Traders Trusted <span className="text-emerald-600">Academy</span>
              </div>
              <div className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-0.5">
                Market Education & Mentorship
              </div>
            </div>
          </div>

          {/* Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#curriculum" className="hover:text-emerald-600 transition">Curriculum</a>
            <a href="#why-us" className="hover:text-emerald-600 transition">Why Choose Us</a>
            <a href="#mentor" className="hover:text-emerald-600 transition">Meet Bharat Sharma</a>
            <a href="#learning-modes" className="hover:text-emerald-600 transition">Learning Modes</a>
            <a href="/best-forex-broker" className="text-emerald-600 hover:text-emerald-700 font-bold transition flex items-center gap-1">
              <span>Best Forex Broker</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold">Regulated</span>
            </a>
            <a href="#faq" className="hover:text-emerald-600 transition">FAQ</a>
          </nav>

          {/* Quick Action Button */}
          <div className="flex items-center">
            <a
              href="#counselling-form"
              className="hidden sm:inline-flex px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-600/20 transition transform active:scale-95"
            >
              Book Free Counselling
            </a>
          </div>

        </div>
      </header>
    </>
  );
}
