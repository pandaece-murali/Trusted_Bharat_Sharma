"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ThankYouContent() {
  const searchParams = useSearchParams();
  const rawName = searchParams.get("name") || "";
  const firstName = rawName.trim().split(/\s+/)[0] || "Trader";
  const accountType = searchParams.get("accountType") || "0 ECN Spread";
  const country = searchParams.get("country") || "India";
  const leadId = searchParams.get("leadId") || "";

  const nextSteps = [
    {
      num: "01",
      title: "Personalised Customer Manager Assigned",
      desc: "Your dedicated manager will reach out shortly via phone/WhatsApp to assist with onboarding and account setup.",
    },
    {
      num: "02",
      title: "Select 0 ECN, Fixed STP or IB Tier",
      desc: "Confirm your account model, activate instant IB rebate credit upon trade closure, and enable EA or Copy Trading if needed.",
    },
    {
      num: "03",
      title: "INR / Instant Deposit & Trade",
      desc: "Fund seamlessly via INR payment support, bank wire, card, or USDT with instant deposits & withdrawals.",
    },
  ];

  return (
    <div className="max-w-3xl w-full space-y-6">
      {/* Main Confirmation Card */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 form-card-shadow text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border-2 border-emerald-300 flex items-center justify-center mx-auto shadow-inner">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Request Confirmed • kenvoracapital</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Thank You, {firstName}!
          </h1>
          <p className="text-xs sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Your callback request has been received. Your <strong className="text-slate-900">Personalised Customer Manager</strong> will contact you shortly regarding your <strong className="text-emerald-700">{accountType}</strong> setup.
          </p>
        </div>

        {/* Submission Summary Box */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 text-left max-w-lg mx-auto space-y-2 text-xs sm:text-sm">
          {leadId && (
            <div className="flex justify-between gap-4 py-1 border-b border-slate-200/70">
              <span className="text-slate-500 font-medium">Reference ID:</span>
              <span className="font-mono font-bold text-slate-900">{leadId}</span>
            </div>
          )}
          <div className="flex justify-between gap-4 py-1 border-b border-slate-200/70">
            <span className="text-slate-500 font-medium">Preferred Account:</span>
            <span className="font-bold text-emerald-700">{accountType}</span>
          </div>
          <div className="flex justify-between gap-4 py-1">
            <span className="text-slate-500 font-medium">Region:</span>
            <span className="font-bold text-slate-900">{country}</span>
          </div>
        </div>

        {/* Next 3 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
          {nextSteps.map((step) => (
            <div
              key={step.num}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow"
            >
              <span className="text-lg font-black text-emerald-600 block mb-1">{step.num}</span>
              <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 mb-1">{step.title}</h2>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Quick Trust Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px] font-bold text-slate-700">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
            ✓ Instant Rebates on Trade Closure
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
            ✓ INR Payment Support
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
            ✓ FSA, CySEC &amp; FSCA • 15 Years
          </span>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-600/25 transition"
          >
            Return to kenvoracapital Home →
          </Link>
          <Link
            href="/#account-types"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-xs sm:text-sm transition"
          >
            Review Account Specifications
          </Link>
        </div>
      </div>
    </div>
  );
}
