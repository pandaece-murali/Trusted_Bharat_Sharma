"use client";

import React from "react";
import { WhatsAppIcon } from "./Icons";

export default function HeaderNotice() {
  return (
    <>
      {/* Top Compliance Bar (Clean Light Style) */}
      <div className="bg-emerald-50 border-b border-emerald-100 text-xs py-2 px-4 text-center text-emerald-900">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-600"></span>
            <span className="font-bold text-emerald-800">Pure Market Education Only:</span>
            <span className="text-emerald-700">No Tips • No Signals • No Advisory Services</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-emerald-800 text-[11px] font-medium">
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

      {/* Main Navigation Header (Clean White) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-black text-xl shadow-md shadow-emerald-600/20">
              T
            </div>
            <div>
              <div className="font-black text-lg sm:text-xl tracking-tight text-slate-900 leading-none">
                Traders Trusted <span className="text-emerald-600">Academy</span>
              </div>
              <div className="text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-1">
                Market Education & Mentorship
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#curriculum" className="hover:text-emerald-600 transition">Curriculum</a>
            <a href="#why-us" className="hover:text-emerald-600 transition">Why Choose Us</a>
            <a href="#mentor" className="hover:text-emerald-600 transition">Meet Bharat Sharma</a>
            <a href="#learning-modes" className="hover:text-emerald-600 transition">Learning Modes</a>
            <a href="#faq" className="hover:text-emerald-600 transition">FAQ</a>
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/919999999999?text=Hello%20Traders%20Trusted%20Academy%2C%20I%20want%20to%20know%20more%20about%20trading%20courses."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#counselling-form"
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-600/20 transition transform active:scale-95"
            >
              Book Free Counselling
            </a>
          </div>

        </div>
      </header>
    </>
  );
}
