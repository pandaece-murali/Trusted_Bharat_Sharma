"use client";

import React from "react";

export default function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-slate-200 p-2.5 sm:p-3 backdrop-blur-lg lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="max-w-md mx-auto flex items-center gap-2">
        {/* Full-Width Mobile High-Converting CTA */}
        <a
          href="#counselling-form"
          className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 active:scale-[0.98] transition cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          <span>Book Free 1-on-1 Counselling Call</span>
          <svg className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </div>
  );
}

