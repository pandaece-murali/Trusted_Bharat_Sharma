"use client";

import React, { useState } from "react";
import { WarningIcon } from "./Icons";

export default function FooterDisclaimer() {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-200 pt-10 pb-20 lg:pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Brand & Mission Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-sm">
                T
              </div>
              <span className="font-extrabold text-base text-slate-900 tracking-tight">
                Traders Trusted Academy
              </span>
            </div>
            <p className="text-slate-600 text-xs leading-relaxed max-w-sm">
              Mentor-led financial market education founded by Bharat Sharma (NISM-Qualified Trader). Empowering retail market participants through structured technical analysis, wave theory, SMC, and strict risk discipline.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Programs Offered
            </h4>
            <ul className="space-y-1.5 text-slate-600">
              <li><a href="#curriculum" className="hover:text-emerald-700 transition">Forex Trading Course</a></li>
              <li><a href="#curriculum" className="hover:text-emerald-700 transition">Stock Market Training</a></li>
              <li><a href="#curriculum" className="hover:text-emerald-700 transition">Options Trading Masterclass</a></li>
              <li><a href="#curriculum" className="hover:text-emerald-700 transition">Gold (XAU/USD) Trading</a></li>
              <li><a href="#curriculum" className="hover:text-emerald-700 transition">Crypto Market Structure</a></li>
              <li><a href="#curriculum" className="hover:text-emerald-700 transition">Index & Nifty Trading</a></li>
              <li className="pt-1 border-t border-slate-200/60"><a href="/best-forex-broker" className="text-emerald-700 font-bold hover:underline flex items-center gap-1"><span>Best Regulated Forex Broker</span> →</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Compliance & Safety First
            </h4>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-700 space-y-1.5 clean-card-shadow">
              <p className="font-bold text-emerald-800">
                100% Educational Institute
              </p>
              <p className="text-slate-600 leading-normal">
                We never ask for account login credentials, do not operate pooled investment funds, and do not provide buy/sell recommendations.
              </p>
            </div>
            <div className="flex gap-4 text-xs pt-1 font-medium">
              <button
                onClick={() => setShowPrivacyModal(true)}
                className="text-slate-600 hover:text-slate-900 underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <a href="#faq" className="text-slate-600 hover:text-slate-900 underline">
                Course FAQs
              </a>
              <a href="#counselling-form" className="text-emerald-700 hover:underline font-bold">
                Enquire Now
              </a>
            </div>
          </div>
        </div>

        {/* Official Regulatory & Legal Disclaimer (Required by Google Ads & SEBI guidelines) */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2.5 clean-card-shadow">
          <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
            <WarningIcon className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Important Statutory Disclaimer & Risk Warning</span>
          </h4>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Traders Trusted Academy provides financial market education and training only. We are not a SEBI-registered investment adviser or research analyst, and we do not provide investment advice, trading tips, signals, advisory or portfolio management services. Trading and investing in financial markets involve substantial risk and may result in loss of capital.
          </p>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Educational content does not constitute a recommendation to buy or sell any financial instrument. Past performance is not indicative of future results. No profits, returns or outcomes are guaranteed or promised. Learners are solely responsible for their own trading decisions.
          </p>
          <p className="text-[10px] text-slate-500 pt-1 border-t border-slate-100">
            This landing page is not affiliated with, sponsored by, or endorsed by Google LLC or Meta Platforms, Inc. &ldquo;Google&rdquo; and &ldquo;Google Ads&rdquo; are trademarks of Google LLC.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center text-[11px] text-slate-500 pt-2 font-medium">
          © {new Date().getFullYear()} Traders Trusted Academy. All Rights Reserved. Build market knowledge. Understand strategy. Learn with discipline.
        </div>

      </div>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[85vh] overflow-y-auto form-card-shadow">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Privacy Policy</h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-slate-400 hover:text-slate-800 text-xl font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-3 leading-relaxed">
              <p>
                <strong className="text-slate-900">Information Collection:</strong> When you submit an enquiry form on Traders Trusted Academy, we collect your name, mobile phone number, email address, and course preferences.
              </p>
              <p>
                <strong className="text-slate-900">Usage of Data:</strong> Your contact information is solely used to communicate course syllabus details, batch schedules, fees, and to provide 1-on-1 course counselling.
              </p>
              <p>
                <strong className="text-slate-900">Zero Spam Guarantee:</strong> We do not sell, rent, or trade your personal information to third parties or marketing agencies.
              </p>
              <p>
                <strong className="text-slate-900">Opt-Out:</strong> You may request to remove your data or opt out of counselling communications at any time by messaging our support desk.
              </p>
            </div>
            <div className="pt-2 text-right border-t border-slate-100">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
