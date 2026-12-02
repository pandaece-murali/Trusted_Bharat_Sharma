import React, { Suspense } from "react";
import Link from "next/link";
import ThankYouContent from "./ThankYouContent";
import { WarningIcon } from "../components/Icons";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0b162a] border border-slate-800 flex items-center justify-center shadow-md shadow-slate-950/20 shrink-0 group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 36 36" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" aria-hidden="true">
                <path d="M10 7V29" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11.5 19.5L23.5 28" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11 18L24.5 9" stroke="#10D494" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M18.5 8.2L25 8.6L24.2 15" stroke="#10D494" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="font-black text-base sm:text-lg tracking-[0.06em] text-[#0b162a] leading-none uppercase">
                KENVORA
              </div>
              <div className="text-[9px] sm:text-[10px] text-emerald-600 font-extrabold tracking-[0.38em] uppercase leading-none mt-1">
                CAPITAL
              </div>
              <div className="text-[8px] sm:text-[9px] text-slate-500 font-semibold tracking-wider uppercase mt-0.5 hidden sm:block">
                FSA, CySEC &amp; FSCA Regulated • 15 Years
              </div>
            </div>
          </Link>

          <Link
            href="/"
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <Suspense
          fallback={
            <div className="max-w-2xl w-full rounded-3xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
              Confirming your submission...
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] sm:text-[11px] leading-relaxed">
            <div className="font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-1">
              <WarningIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Risk Disclosure</span>
            </div>
            <p>
              Contracts for Difference (CFDs) and margined forex are leveraged instruments and carry a high risk of rapid capital loss. <strong>74% of retail investor accounts lose money when trading CFDs with this provider.</strong> kenvoracapital operates under FSA, CySEC &amp; FSCA registered frameworks with 15 years of brokerage service.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] text-slate-500">
            <span>© {new Date().getFullYear()} kenvoracapital. All Rights Reserved.</span>
            <div className="flex gap-4">
              <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
