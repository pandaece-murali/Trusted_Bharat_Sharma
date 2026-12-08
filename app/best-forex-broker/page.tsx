"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BrokerCallbackForm from "./BrokerCallbackForm";
import ScrollReveal from "../components/ScrollReveal";
import ScrollProgress from "../components/ScrollProgress";
import {
  StarIcon,
  InfoIcon,
  WarningIcon,
  ShieldCheckIcon,
  ZapIcon,
  TrendingUpIcon,
  LaptopIcon,
  SlidersIcon,
  HandshakeIcon,
  TrophyIcon,
} from "../components/Icons";

export default function BestForexBrokerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const tickerItems = [
    { pair: "EUR/USD", label: "0.0 ECN Spread" },
    { pair: "XAU/USD (Gold)", label: "Low Slippage • Best for Gold Scalpers" },
    { pair: "STP Accounts", label: "Low Fixed Spread" },
    { pair: "IB Rebates", label: "Instant Credit Upon Trade Closure" },
    { pair: "INR Support", label: "Instant Deposits & Withdrawals" },
    { pair: "EA & Copy Trading", label: "100% EA-Supportive Broker" },
    { pair: "Regulation", label: "FSA, CySEC & FSCA Registered • 15 Years" },
  ];

  const brokerUsps = [
    {
      title: "Instant Rebate Credit on Close",
      tag: "Core Advantage",
      desc: "High IB rebates credited automatically the exact second each trade closes — zero waiting for weekly or monthly payout cycles.",
    },
    {
      title: "Gold Scalpers, EAs & Copy Trading",
      tag: "Pro Execution",
      desc: "Best broker for Gold scalpers, EA-based trading, and Copy Trading providers with ultra-low slippage and zero requotes.",
    },
    {
      title: "0 ECN & Low Fixed STP Accounts",
      tag: "Dual Pricing",
      desc: "Choose pure 0.0 pip ECN spread accounts or predictable Low Fixed Spread STP accounts with institutional liquidity.",
    },
    {
      title: "INR Support & Instant Funding",
      tag: "Fast Rails",
      desc: "Full INR payment support alongside cards, bank wires & crypto with automated instant deposits and withdrawals.",
    },
    {
      title: "IB Incentive Program & Gold Kits",
      tag: "Partner Growth",
      desc: "High IB rebates, tiered IB incentive rewards, plus free education on the Gold market and ready-to-use marketing materials.",
    },
    {
      title: "15 Years • FSA, CySEC & FSCA",
      tag: "High-Authority",
      desc: "15 years of proven brokerage service backed by FSA, CySEC & FSCA registration, daily market analysis, and a personalised customer manager.",
    },
  ];

  const marketsData = [
    {
      id: "forex",
      name: "Forex Currencies",
      instruments: "Major, minor and exotic currency pairs",
      examples: ["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD", "USD/CAD", "EUR/GBP", "USD/CHF"],
      spread: "From 0.0 pips",
      leverage: "Up to 1:30 (Retail) / 1:500 (Pro)",
      badge: "Deep Liquidity",
    },
    {
      id: "metals",
      name: "Spot Metals",
      instruments: "Gold, silver and other spot metals",
      examples: ["XAU/USD (Gold)", "XAG/USD (Silver)", "Platinum", "Palladium"],
      spread: "From 0.10 pts",
      leverage: "Up to 1:20 (Retail) / 1:200 (Pro)",
      badge: "High Volatility",
    },
    {
      id: "indices",
      name: "Global Indices",
      instruments: "Global stock index CFDs",
      examples: ["US30 (Wall St)", "NAS100 (Tech)", "SPX500", "GER40 (DAX)", "UK100", "Nifty50"],
      spread: "From 0.4 pts",
      leverage: "Up to 1:20 (Retail)",
      badge: "Zero Re-quotes",
    },
    {
      id: "commodities",
      name: "Commodities",
      instruments: "Energy and agricultural CFDs",
      examples: ["Brent Crude Oil", "WTI Crude", "Natural Gas", "Coffee", "Sugar", "Wheat"],
      spread: "Competitive",
      leverage: "Per regulatory cap",
      badge: "Spot & Futures",
    },
    {
      id: "shares",
      name: "Global Shares",
      instruments: "Share CFDs on listed multinational companies",
      examples: ["Apple (AAPL)", "Tesla (TSLA)", "Nvidia (NVDA)", "Microsoft (MSFT)", "Amazon (AMZN)"],
      spread: "Direct Market Access",
      leverage: "Up to 1:5",
      badge: "Dividend Adjustments",
    },
    {
      id: "crypto",
      name: "Crypto CFDs",
      instruments: "Available in eligible jurisdictions only",
      examples: ["Bitcoin (BTC/USD)", "Ethereum (ETH/USD)", "Solana (SOL/USD)"],
      spread: "Tight spreads",
      leverage: "Up to 1:2 (Regulated)",
      badge: "24/7 Trading",
    },
  ];

  const accountTypes = [
    {
      name: "Low Fixed Spread STP",
      badge: "Low Fixed Spread on STP",
      desc: "Ideal for traders who want predictable Low Fixed Spreads on STP accounts with zero commission, INR payment support, and instant rebates.",
      deposit: "$50",
      spread: "Low Fixed STP",
      commission: "$0 (No Commission)",
      leverage: "Per regulatory cap",
      platforms: "MT4, MT5, WebTrader",
      execution: "Low-Slippage STP",
      popular: false,
    },
    {
      name: "0 ECN Spread Account",
      badge: "Best for Gold Scalpers & EAs",
      desc: "True 0.0 ECN Spread account built for Gold scalpers, EA-based trading, and low-slippage execution with instant IB rebate credit upon trade closure.",
      deposit: "$200",
      spread: "From 0.0 ECN pips",
      commission: "$3.50 per lot / side",
      leverage: "Per regulatory cap",
      platforms: "MT4, MT5, cTrader, WebTrader",
      execution: "Direct ECN • Low Slippage",
      popular: true,
    },
    {
      name: "IB & Copy Trading Pro",
      badge: "High IB Rebates & Copy Trading",
      desc: "Engineered for IB partners, Copy Trading providers, and high-volume EA desks with IB Incentive Program rewards, instant trade-close rebates, and custom FIX API.",
      deposit: "$500",
      spread: "From 0.0 ECN pips",
      commission: "High IB Rebates on Close",
      leverage: "Per eligibility assessment",
      platforms: "MT4, MT5, Copy Trading, FIX API",
      execution: "ECN + Instant Rebate Engine",
      popular: false,
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Submit your details",
      desc: "Complete registration in under 2 minutes and get assigned your Personalised Customer Manager immediately.",
    },
    {
      num: "02",
      title: "Complete verification",
      desc: "Fast KYC onboarding under our FSA, CySEC & FSCA registered compliance standards.",
    },
    {
      num: "03",
      title: "Select ECN, STP or IB tier",
      desc: "Activate a 0 ECN Spread account, Low Fixed Spread STP account, or IB Incentive Program with instant rebate settlement.",
    },
    {
      num: "04",
      title: "INR / Instant deposit & trade",
      desc: "Use INR payment support or global rails for instant deposits and start trading Gold, Forex, EAs, or Copy Trading.",
    },
  ];

  const faqs = [
    {
      q: "How does instant rebate credit upon trade closure work?",
      a: "Unlike brokers that delay IB commissions for weekly or monthly settlements, our automated rebate engine credits High IB Rebates directly into your wallet the exact second a trade closes — supporting instant cashflow for traders, Gold scalpers, and Introducing Brokers.",
    },
    {
      q: "Is the broker regulated and how long have you been operating?",
      a: "Yes — backed by 15 Years of Service and High-Authority Regulation as an FSA, CySEC & FSCA Registered broker. Client funds are strictly segregated with negative balance protection.",
    },
    {
      q: "Do you support INR deposits and instant withdrawals?",
      a: "Yes. We provide full INR Payment Support alongside cards, bank wires, and USDT rails with automated Instant Deposits and Withdrawals so your capital moves without unnecessary delays.",
    },
    {
      q: "Is this broker suitable for Gold Scalpers, EAs, and Copy Trading?",
      a: "Absolutely. We are specifically optimized as an EA-Supportive Broker and the best broker for Gold scalpers, EA-based trading, and Copy Trading providers — delivering low slippage, 0 ECN spreads, and Low Fixed Spread STP accounts.",
    },
    {
      q: "What support and Gold education do IB partners and traders receive?",
      a: "Every client and partner receives a Personalised Customer Manager, Daily Market Analysis, Free Education on the Gold Market & Marketing Materials, plus access to our tiered IB Incentive Program.",
    },
    {
      q: "Do you provide trading signals or guaranteed profits?",
      a: "No. We operate as a transparent execution broker providing Daily Market Analysis and Free Gold Market Education purely for informational empowerment. Leveraged trading carries risk and no profits are guaranteed.",
    },
  ];

  const brokerTestimonials = [
    {
      name: "Rahul Mehta",
      location: "Mumbai, India",
      role: "Gold (XAU/USD) Scalper",
      account: "0 ECN Spread Account",
      rating: 5,
      highlight: "Low slippage & instant rebates on Gold",
      review:
        "Best broker for Gold scalpers by far. On the 0 ECN Spread account, my XAU/USD fills have ultra-low slippage during US news, and High IB Rebates credit straight to my account the second each trade closes.",
      date: "Verified Live Trader",
    },
    {
      name: "David C.",
      location: "London, UK",
      role: "EA-Based & Algorithmic Trader",
      account: "0 ECN Spread (MT5)",
      rating: 5,
      highlight: "100% EA-Supportive & sub-22ms LD4",
      review:
        "I run automated Expert Advisors across EUR/USD and Gold. Latency to LD4 stays under 22ms with zero requotes, and every EA-closed trade triggers an instant rebate credit upon trade closure.",
      date: "Verified Live Trader",
    },
    {
      name: "Pooja Verma",
      location: "Delhi NCR, India",
      role: "Swing & STP Trader",
      account: "Low Fixed Spread STP",
      rating: 5,
      highlight: "INR support & instant withdrawals",
      review:
        "Low fixed spread on STP accounts makes planning costs easy, and INR payment support is seamless. Requested an instant withdrawal via local INR bank rails and received it the same day with zero hassle.",
      date: "Verified Live Trader",
    },
    {
      name: "Vikram Sengupta",
      location: "Bengaluru, India",
      role: "Copy Trading Provider",
      account: "IB & Copy Trading Pro",
      rating: 5,
      highlight: "Built for Copy Trading & IB rebates",
      review:
        "As a Copy Trading provider, follower allocation has zero freeze screens and low slippage. Plus, the IB Incentive Program and free Gold marketing materials helped me scale my partner network fast.",
      date: "Verified IB Partner",
    },
    {
      name: "Tariq Al-Mansoor",
      location: "Dubai, UAE",
      role: "High-Volume Portfolio IB",
      account: "IB & Copy Trading Pro",
      rating: 5,
      highlight: "Personalised Customer Manager",
      review:
        "Having a Personalised Customer Manager for custom IB rebate tiers, Daily Market Analysis briefings, and FSA/CySEC/FSCA compliance assurance over 15 years of service makes this our primary desk.",
      date: "Verified IB Partner",
    },
    {
      name: "Ananya Iyer",
      location: "Chennai, India",
      role: "Gold & Forex Trader",
      account: "Low Fixed Spread STP",
      rating: 5,
      highlight: "Free Gold Education & daily analysis",
      review:
        "Onboarding took 15 minutes with INR deposit support. Their Free Education on the Gold Market and Daily Market Analysis helped me master session volatility cleanly on MT5.",
      date: "Verified Live Trader",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col overflow-x-hidden selection:bg-emerald-500 selection:text-white">
      <ScrollProgress />

      {/* Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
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
          </div>

          {/* Clean, Curated Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#ib-rebates" className="text-emerald-700 font-bold hover:text-emerald-800 transition">IB Rebates</a>
            <a href="#markets" className="hover:text-emerald-600 transition">Markets</a>
            <a href="#platform" className="hover:text-emerald-600 transition">Execution</a>
            <a href="#account-types" className="hover:text-emerald-600 transition">Accounts</a>
            <a href="#funding" className="hover:text-emerald-600 transition">INR &amp; Funding</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#broker-callback-form"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:via-emerald-600 hover:to-teal-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
            >
              Speak to Specialist
            </a>

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Toggle Navigation"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-md px-4 py-4 space-y-2.5 shadow-xl animate-menu-drop">
            <a
              href="#ib-rebates"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-emerald-700 bg-emerald-50/60 hover:bg-emerald-50 transition"
            >
              Instant IB Rebates &amp; USPs
            </a>
            <a
              href="#markets"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
            >
              Tradable Markets
            </a>
            <a
              href="#platform"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
            >
              Platform &amp; Execution Desk
            </a>
            <a
              href="#account-types"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
            >
              0 ECN &amp; Fixed STP Accounts
            </a>
            <a
              href="#funding"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
            >
              INR Support &amp; Instant Funding
            </a>
            <div className="pt-2 border-t border-slate-100">
              <a
                href="#broker-callback-form"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/30 active:scale-[0.97] transition-all duration-300"
              >
                <span>Request Specialist Callback</span>
                <span>→</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 3. Hero Section (Compact & Balanced on Desktop & Mobile) */}
      <section className="relative pt-4 pb-6 sm:pt-6 sm:pb-8 lg:py-8 overflow-hidden hero-light-gradient border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-3.5 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span>15 Years of Service • FSA, CySEC &amp; FSCA Registered</span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[2.6rem] font-black text-slate-900 tracking-tight leading-[1.16]">
                Best Forex Broker for <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700">Gold Scalpers, EAs &amp; Copy Trading</span>
              </h1>

              <p className="text-sm sm:text-base font-bold text-slate-800">
                0 ECN Spreads. Low Fixed STP. Low Slippage. Instant IB Rebates on Close.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                kenvoracapital is built as the Best Forex Broker for active traders and IB partners under high-authority regulation (FSA, CySEC &amp; FSCA registered). Enjoy instant rebate credit upon trade closure, INR payment support, instant deposits &amp; withdrawals, daily market analysis, free Gold market education, and a personalised customer manager.
              </p>

              {/* Highlight Strip: Instant Rebate & INR Focus */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[11px] font-bold text-slate-700">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
                  ✓ Instant Rebate Credit Upon Trade Closure
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  ✓ INR Payment Support
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  ✓ EA-Supportive Broker
                </span>
              </div>

              {/* CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <a
                  href="#broker-callback-form"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:via-emerald-600 hover:to-teal-500 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 text-center cursor-pointer"
                >
                  Open Account / Claim IB Rebates →
                </a>
                <a
                  href="#account-types"
                  className="px-5 py-3 rounded-xl bg-white border border-slate-300 hover:border-emerald-400 text-slate-800 hover:text-emerald-800 font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:shadow-md hover:bg-emerald-50/50 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 text-center"
                >
                  Compare 0 ECN &amp; STP Accounts
                </a>
              </div>

              {/* 4 Value Pillars (Balanced 2x2 on Mobile, 4-col on Desktop) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-1 text-left">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">0.0 ECN / STP</span>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-tight">0 ECN &amp; Low Fixed STP</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">Instant Credit</span>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-tight">IB rebates on trade close</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">INR &amp; Instant</span>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-tight">Fast deposit &amp; withdrawal</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">15 Years</span>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 leading-tight">FSA, CySEC &amp; FSCA</p>
                </div>
              </div>

            </div>

            {/* Right Column: Callback Lead Form */}
            <div className="lg:col-span-5 pt-2 lg:pt-0">
              <BrokerCallbackForm
                id="broker-callback-form"
                title="Speak to an Account Specialist"
                subtitle="Activate 0 ECN Spreads, Low Fixed STP, High IB Rebates & INR funding with your Personalised Customer Manager."
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. Seamless Live Spreads & USP Ticker (Duplicated for zero desktop gap) */}
      <div className="bg-slate-900 border-y border-slate-800 py-2.5 text-xs text-slate-300 overflow-hidden">
        <div className="flex items-center animate-marquee whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} className="flex items-center gap-2 mx-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-400 font-bold">{item.pair}</span>
              <span>
                <strong>{item.label}</strong>
              </span>
              <span className="text-slate-600 ml-3">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4.2 High-Impact Core USPs & Instant IB Rebate Credit Upon Trade Closure */}
      <section id="ib-rebates" className="py-6 sm:py-8 lg:py-9 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Spotlight Card: Instant Rebate Credit Upon Trade Closure */}
          <ScrollReveal direction="up">
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white p-5 sm:p-6 lg:p-7 border border-emerald-500/30 shadow-xl mb-5 lg:mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Instant Rebate Settlement Engine</span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white">
                  Instant IB Rebate Credit Upon Trade Closure
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Stop waiting until the end of the week or month for partner commissions. Our automated rebate clearing engine credits <strong className="text-emerald-400">High IB Rebates instantly the moment any trade closes</strong> — giving Gold scalpers, EA operators, Copy Trading providers, and Introducing Brokers immediate liquid balance for compounding or instant withdrawal.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                    ✓ Real-Time Per-Trade Credit
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-slate-200">
                    ✓ IB Incentive Program
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-slate-200">
                    ✓ Free Gold Education &amp; Marketing Materials
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-emerald-400 font-black text-lg sm:text-xl block">0 Sec Delay</span>
                  <span className="text-[11px] font-bold text-white block mt-0.5">Instant Trade-Close Credit</span>
                  <p className="text-[10px] text-slate-400 mt-1">Rebates settle immediately when a position closes.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-emerald-400 font-black text-lg sm:text-xl block">High Rebates</span>
                  <span className="text-[11px] font-bold text-white block mt-0.5">IB Incentive Program</span>
                  <p className="text-[10px] text-slate-400 mt-1">Tiered bonuses + withdrawable anytime via INR/Bank.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-emerald-400 font-black text-lg sm:text-xl block">Low Slippage</span>
                  <span className="text-[11px] font-bold text-white block mt-0.5">Gold Scalpers &amp; EAs</span>
                  <p className="text-[10px] text-slate-400 mt-1">Zero requotes across XAU/USD, EAs &amp; Copy Trading.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-emerald-400 font-black text-lg sm:text-xl block">1-on-1 Desk</span>
                  <span className="text-[11px] font-bold text-white block mt-0.5">Personalised Manager</span>
                  <p className="text-[10px] text-slate-400 mt-1">Dedicated manager + Daily Market Analysis.</p>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* 6 Complete USP Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {brokerUsps.map((usp, idx) => {
              const uspIcons = [
                <ZapIcon key="zap" className="w-4 h-4 text-emerald-600 animate-icon-float" />,
                <TrophyIcon key="trophy" className="w-4 h-4 text-emerald-600 animate-icon-float" />,
                <TrendingUpIcon key="trend" className="w-4 h-4 text-emerald-600 animate-icon-float" />,
                <LaptopIcon key="laptop" className="w-4 h-4 text-emerald-600 animate-icon-float" />,
                <SlidersIcon key="sliders" className="w-4 h-4 text-emerald-600 animate-icon-float" />,
                <ShieldCheckIcon key="shield" className="w-4 h-4 text-emerald-600 animate-icon-float" />,
              ];
              return (
              <ScrollReveal key={idx} direction="up" delay={idx * 70}>
              <div
                className="group h-full p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 clean-card-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {usp.tag}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300 shadow-xs">
                    {uspIcons[idx % uspIcons.length]}
                  </div>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-1">
                  {usp.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {usp.desc}
                </p>
              </div>
              </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4.3 Separate Section 1: Get $200 USD Per Sign Up */}
      <section id="signup-bonus" className="py-6 sm:py-8 lg:py-9 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="zoom">
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-emerald-200/80 p-5 sm:p-7 clean-card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-2.5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span>IB Partner &amp; Referral Incentive</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Get <span className="text-emerald-600">$200 USD Per Sign Up</span> + High IB Rebates
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Scale your partner income faster with kenvoracapital&apos;s dual-earning structure: earn a flat <strong className="text-slate-900">$200 USD reward per qualified client sign-up</strong> in addition to <strong className="text-emerald-700">instant IB rebate credit upon every trade closure</strong>.
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-[11px] font-bold text-slate-700">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">✓ $200 USD Per Qualified Sign-Up</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">✓ Stacked With Instant Trade-Close Rebates</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">✓ Free Gold Education &amp; Marketing Kit</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 sm:p-6 shadow-lg shadow-emerald-600/20 text-center space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-100 block">
                    Partner Sign-Up Reward
                  </span>
                  <div className="text-4xl sm:text-5xl font-black tracking-tight">
                    $200 <span className="text-lg sm:text-xl font-bold text-emerald-100">USD</span>
                  </div>
                  <p className="text-xs text-emerald-50">
                    Per Qualified Client Sign-Up • Withdrawable via INR / Bank / USDT
                  </p>
                  <a
                    href="#broker-callback-form"
                    className="w-full py-3 px-4 rounded-xl bg-white hover:bg-emerald-50 text-slate-950 font-extrabold text-xs tracking-wide transition-all duration-300 inline-block shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    Activate $200 Per Sign-Up Program →
                  </a>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4.4 Separate Section 2: International Tour Offers (4D/3N Dubai & Thailand Trip with Flight Animation) */}
      <section id="international-tour" className="py-6 sm:py-8 lg:py-9 bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
          <div className="rounded-2xl sm:rounded-3xl bg-slate-950 text-white border border-slate-800 p-4 sm:p-6 lg:p-7 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">

              {/* Left Column: Image + Animated Flight Badge */}
              <div className="lg:col-span-6 relative h-56 sm:h-72 lg:h-80 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
                <Image
                  src="/international-tour-offer.jpg"
                  alt="International Tour Offers — 4D/3N Dubai and Thailand Trip with Flight"
                  fill
                  className="object-cover object-center animate-kenburns group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                {/* Animated Flight Path Overlay */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 bg-slate-950/75 backdrop-blur-md border border-white/15 rounded-xl px-3 py-2">
                  <span className="text-[10px] sm:text-[11px] font-bold text-emerald-300 whitespace-nowrap">
                    4D / 3N VIP Tour
                  </span>
                  <div className="flex-1 flex items-center justify-center relative h-6 overflow-hidden">
                    <svg viewBox="0 0 180 24" className="w-full h-5" fill="none" aria-hidden="true">
                      <path
                        d="M6 16 Q90 2 174 16"
                        stroke="#34D399"
                        strokeWidth="1.8"
                        className="animate-flight-route"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center animate-flight">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-white drop-shadow-[0_2px_6px_rgba(16,212,148,0.8)]" fill="currentColor" aria-hidden="true">
                        <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-white whitespace-nowrap">
                    Dubai • Thailand
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white font-bold">
                  <span className="bg-emerald-600/90 px-2.5 py-1 rounded-md backdrop-blur-xs">
                    Flights + 5-Star Stay Included
                  </span>
                  <span className="text-slate-200 hidden sm:inline">kenvoracapital IB Incentive</span>
                </div>
              </div>

              {/* Right Column: Tour Details */}
              <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] sm:text-xs font-bold">
                  <span className="animate-flight inline-block">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-emerald-400" fill="currentColor" aria-hidden="true">
                      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)" />
                    </svg>
                  </span>
                  <span>International Tour Offers • IB Incentive Program</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  4D/3N <span className="text-emerald-400">Dubai &amp; Thailand</span> International Trip
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Achieve partner volume milestones with kenvoracapital and unlock fully sponsored <strong className="text-white">4 Days / 3 Nights international tour packages</strong> to Dubai or Thailand — complete with return flights, luxury accommodation, and exclusive partner networking events.
                </p>

                <div className="grid grid-cols-2 gap-2.5 text-left">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-emerald-400 font-black text-xs sm:text-sm block">4D / 3N Dubai</span>
                    <span className="text-[11px] text-slate-300">Return flights, 5-star hotel, desert safari &amp; VIP gala</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-emerald-400 font-black text-xs sm:text-sm block">4D / 3N Thailand</span>
                    <span className="text-[11px] text-slate-300">Return flights, beachfront resort &amp; island excursion</span>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href="#broker-callback-form"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-extrabold text-xs tracking-wide shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-400/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
                  >
                    <span>Qualify for 4D/3N Dubai &amp; Thailand Trip</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4.5 Institutional Broker Specifications & IB Rebate Standards */}
      <section id="broker-details" className="py-6 sm:py-8 lg:py-9 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>15 Years of Service • FSA, CySEC &amp; FSCA Registered</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Institutional Broker Standards &amp; Trading Matrix
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              15 years of high-authority regulated service engineered for Gold scalpers, EA-based trading, Copy Trading providers, and IB partners seeking instant rebate credit upon trade closure.
            </p>
          </div>
          </ScrollReveal>

          {/* Detailed Broker Specifications Matrix */}
          <ScrollReveal direction="up" delay={100}>
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden clean-card-shadow mb-4 sm:mb-6">
            <div className="bg-slate-900 px-4 py-3 sm:px-5 sm:py-3.5 text-white flex items-center justify-between">
              <div>
                <h3 className="font-black text-sm sm:text-base tracking-tight">Institutional Broker Specifications &amp; IB Rebate Matrix</h3>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">Audited execution, regulation, INR payment &amp; instant rebate settlement rules</p>
              </div>
              <span className="text-xs font-bold bg-emerald-600 text-white px-3 py-1 rounded-full hidden sm:inline-block">
                FSA, CySEC &amp; FSCA Registered
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs">
              
              {/* Left Column Parameters */}
              <div className="divide-y divide-slate-100">
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">High-Authority Regulation:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">FSA, CySEC &amp; FSCA Registered • 15 Years Service</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">IB Rebate Settlement Speed:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">Instant Rebate Credit Upon Trade Closure</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Partner Rewards:</span>
                  <span className="font-bold text-slate-900 sm:text-right">High IB Rebates &amp; IB Incentive Program</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Account Spread Models:</span>
                  <span className="font-bold text-slate-900 sm:text-right">0 ECN Spread Account &amp; Low Fixed Spread STP</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Slippage &amp; Order Execution:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">Ultra-Low Slippage (&lt; 28 ms Equinix Fiber)</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Best Optimized For:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Gold Scalpers, EA Trading &amp; Copy Trading Providers</span>
                </div>
              </div>

              {/* Right Column Parameters */}
              <div className="divide-y divide-slate-100">
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Deposits &amp; Withdrawals:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">Instant Deposits &amp; Withdrawals (0% Fees)</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Local Payment Support:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">Full INR Payment Support + Cards, SWIFT &amp; USDT</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">EA &amp; Strategy Policy:</span>
                  <span className="font-bold text-slate-900 sm:text-right">EA-Supportive Broker • Scalping &amp; Hedging Allowed</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Dedicated Client Service:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Personalised Customer Manager (24/5 Desk)</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Research &amp; Market Intel:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Daily Market Analysis &amp; Free Gold Education</span>
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Partner Marketing Assets:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Free Gold Market Education &amp; Marketing Materials</span>
                </div>
              </div>

            </div>
          </div>
          </ScrollReveal>

          {/* Quick Consultation CTA */}
          <ScrollReveal direction="zoom" delay={120}>
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 shadow-lg">
            <div>
              <h4 className="text-sm sm:text-base font-bold">Activate High IB Rebates with Instant Credit Upon Trade Closure</h4>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                Get paired with your Personalised Customer Manager for 0 ECN accounts, IB Incentive tiers &amp; Copy Trading setup.
              </p>
            </div>
            <a
              href="#broker-callback-form"
              className="px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 text-slate-950 font-extrabold text-xs whitespace-nowrap transition-all duration-300 cursor-pointer shadow-lg shadow-black/25 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97] text-center"
            >
              Claim Instant Rebates →
            </a>
          </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 5. What You Get Access To (PDF Page 1) */}
      <section id="markets" className="py-6 sm:py-8 lg:py-9 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Global Multi-Asset Access • Daily Market Analysis</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              What You Get Access To
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Built for Gold (XAU/USD) scalpers, Forex traders, EA bots, and Copy Trading providers across 1,000+ instruments with low slippage.
            </p>
          </div>
          </ScrollReveal>

          {/* Markets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {marketsData.map((m, idx) => (
              <ScrollReveal key={m.id} direction="up" delay={idx * 70}>
              <div
                className="h-full p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-extrabold text-base sm:text-lg text-slate-900">{m.name}</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {m.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2.5">{m.instruments}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {m.examples.map((ex, idx) => (
                      <span key={idx} className="text-[11px] font-medium bg-white border border-slate-200 px-2 py-0.5 rounded-md text-slate-700">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Spreads</span>
                    <span className="font-bold text-slate-900">{m.spread}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block text-[10px]">Leverage</span>
                    <span className="font-bold text-slate-900">{m.leverage}</span>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-4 sm:mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-center">
            <InfoIcon className="w-4 h-4 text-slate-500 inline mr-1 -mt-0.5" />
            <strong>Instrument Notice:</strong> Instrument availability varies by region and account type (FSA, CySEC &amp; FSCA frameworks).
          </div>

        </div>
      </section>

      {/* 6. Platform & Execution (PDF Page 2) */}
      <section id="platform" className="py-6 sm:py-8 lg:py-9 bg-slate-950 text-white border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] sm:text-xs font-bold mb-2">
              <span>EA-Supportive Broker • Low Slippage Infrastructure</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              Best Broker for Gold Scalpers, EA Trading &amp; Copy Trading
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              MetaTrader 4, MetaTrader 5, cTrader &amp; WebTrader — engineered for ultra-low slippage, algorithmic Expert Advisors (EAs), and Copy Trading providers.
            </p>
          </div>
          </ScrollReveal>

          {/* 6 Core Execution Guarantees */}
          <ScrollReveal direction="up" delay={80}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-5">
            
            <div className="group p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                <LaptopIcon className="w-4 h-4 animate-icon-float" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">EA-Supportive Broker (MT4 / MT5)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Unrestricted support for Expert Advisors (EAs), high-frequency Gold scalping bots, hedging, and automated algorithmic trading scripts.
              </p>
            </div>

            <div className="group p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                <ZapIcon className="w-4 h-4 animate-icon-float" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">Low Slippage &amp; Zero Requotes</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Equinix LD4/NY4 fiber cross-connects keep Gold (XAU/USD) and major FX slippage minimal even during NFP, CPI, and FOMC volatility.
              </p>
            </div>

            <div className="group p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                <HandshakeIcon className="w-4 h-4 animate-icon-float" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">Built for Copy Trading Providers</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Seamless MAM/PAMM and Copy Trading allocation with millisecond follower mirroring and instant IB rebate credit upon trade closure.
              </p>
            </div>

            <div className="group p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                <TrendingUpIcon className="w-4 h-4 animate-icon-float" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">0 ECN &amp; Low Fixed STP Feeds</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Choose pure 0.0 pip raw ECN spreads or predictable Low Fixed Spread STP feeds tailored for consistent strategy backtesting.
              </p>
            </div>

            <div className="group p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheckIcon className="w-4 h-4 animate-icon-float" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">FSA, CySEC &amp; FSCA Safeguarding</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                15 years of uninterrupted operation under strict client fund segregation, negative balance protection, and built-in risk controls.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/30 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Instant Rebate Settlement</span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-1 mb-1">Instant Rebate Credit on Close</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every trade closed by you, your EA, or your Copy Trading followers credits rebates straight to your account in real time.
                </p>
              </div>
              <a
                href="#broker-callback-form"
                className="mt-3 inline-block text-xs font-bold text-emerald-400 hover:text-emerald-300 underline"
              >
                Request EA / Copy Trading Setup →
              </a>
            </div>

          </div>
          </ScrollReveal>

          {/* Institutional Multi-Monitor Trading Station Showcase */}
          <ScrollReveal direction="zoom" delay={100}>
          <div className="mt-4 sm:mt-5 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-6 relative h-52 sm:h-64 lg:h-72 rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl group">
                <Image
                  src="/forex-trading-station.jpg"
                  alt="High-Speed Multi-Screen Institutional Trading Station"
                  fill
                  className="object-cover object-center animate-kenburns group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 550px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute top-2.5 left-3 inline-flex items-center gap-1.5 bg-slate-950/80 border border-emerald-500/40 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>0.4ms Equinix LD4 / NY4</span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="bg-emerald-600/90 px-2 py-0.5 rounded-md font-bold text-[10px] sm:text-[11px] backdrop-blur-xs">
                    Low Slippage • Gold &amp; EA Ready
                  </span>
                  <span className="text-slate-300 font-semibold text-[10px] sm:text-[11px]">0 ECN &amp; Fixed STP</span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <span className="text-[11px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Best Broker for Gold Scalpers, EA-Based Trading &amp; Copy Trading
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                  Low-Slippage Gold Execution, Daily Market Analysis &amp; Real-Time IB Rebates
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Whether running automated MT4/MT5 Expert Advisors, scalping XAU/USD during London/NY overlaps, or managing Copy Trading followers, our low-latency liquidity delivers tight execution and instant rebate credit upon trade closure.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-emerald-400 font-black text-xs sm:text-sm block">99.98% Fill</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">Low slippage on XAU/USD &amp; EAs</span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-emerald-400 font-black text-xs sm:text-sm block">Instant Credit</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">Rebates settled on trade close</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 7. Account Types (0 ECN, Low Fixed STP & IB/Copy Trading Pro) */}
      <section id="account-types" className="py-6 sm:py-8 lg:py-9 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>0 ECN Spreads • Low Fixed STP • High IB Rebates</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Compare ECN, Fixed STP &amp; IB Accounts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Pick between a 0 ECN Spread account, Low Fixed Spread STP account, or IB &amp; Copy Trading Pro tier — all with instant rebate credit upon trade closure.
            </p>
          </div>
          </ScrollReveal>

          {/* 3 Account Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch mb-4 sm:mb-5">
            {accountTypes.map((acc, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 90}>
              <div
                className={`h-full rounded-2xl p-4 sm:p-5 bg-white flex flex-col justify-between transition-all duration-300 relative hover:-translate-y-1 ${
                  acc.popular
                    ? "border-2 border-emerald-600 shadow-xl shadow-emerald-900/10 hover:shadow-2xl"
                    : "border border-slate-200 clean-card-shadow hover:border-slate-300"
                }`}
              >
                {acc.popular && (
                  <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                    Recommended
                  </div>
                )}

                <div>
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1 pr-20">
                    {acc.badge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">{acc.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 mb-3.5 leading-relaxed">
                    {acc.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="text-slate-500">Minimum Deposit:</span>
                      <span className="font-bold text-slate-900">{acc.deposit}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="text-slate-500">Spreads:</span>
                      <span className="font-bold text-emerald-700">{acc.spread}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="text-slate-500">Commission / Rebates:</span>
                      <span className="font-bold text-slate-900">{acc.commission}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="text-slate-500">Leverage:</span>
                      <span className="font-bold text-slate-900">{acc.leverage}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="text-slate-500">Platforms:</span>
                      <span className="font-bold text-slate-900">{acc.platforms}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">Execution:</span>
                      <span className="font-bold text-slate-900">{acc.execution}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href="#broker-callback-form"
                    className={`w-full py-3 px-4 rounded-xl text-center font-extrabold text-xs tracking-wide transition-all duration-300 block cursor-pointer active:scale-[0.97] hover:-translate-y-0.5 ${
                      acc.popular
                        ? "bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-500/40"
                        : "bg-slate-100 hover:bg-emerald-600 text-slate-800 hover:text-white border border-slate-200 hover:border-emerald-600 shadow-sm hover:shadow-lg hover:shadow-emerald-600/25"
                    }`}
                  >
                    Open {acc.name} →
                  </a>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Leverage Caution Disclaimer */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 text-center max-w-3xl mx-auto">
            <strong>Leverage Caution:</strong> Leverage limits follow FSA, CySEC &amp; FSCA rules and client classification. Higher leverage amplifies both gains and losses.
          </div>

        </div>
      </section>

      {/* 8. How to Open an Account */}
      <section id="how-to-open" className="py-6 sm:py-8 lg:py-9 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Fast Onboarding • Personalised Customer Manager</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              How to Open an Account
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Get verified, enable INR / global funding, and start earning instant IB rebates on trade closure in 4 quick steps.
            </p>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {steps.map((step, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 80}>
              <div
                className="h-full p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-xl sm:text-2xl font-black text-emerald-600 block mb-1.5">{step.num}</span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-4 sm:mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] sm:text-xs text-slate-600 text-center max-w-2xl mx-auto">
            <strong>Compliance Notice:</strong> Onboarding adheres strictly to FSA, CySEC &amp; FSCA appropriateness standards.
          </div>

        </div>
      </section>

      {/* 9. Global Funding, INR Payment Support & IB Rebates */}
      <section id="funding" className="py-6 sm:py-8 lg:py-9 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>INR Payment Support • Instant Deposits &amp; Withdrawals</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Instant Deposits, Withdrawals &amp; INR Support
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Seamless INR payment support alongside international gateways, automated instant deposits &amp; withdrawals, and instant rebate credit upon trade closure.
            </p>
          </div>
          </ScrollReveal>

          {/* 4 Pillars of Broker Funding & Rebates */}
          <ScrollReveal direction="up" delay={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">INR Payment Support</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated INR deposit and withdrawal support via local bank transfers &amp; fast domestic rails with zero currency friction.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Instant Deposits &amp; Withdrawals</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated straight-through processing ensures your deposits reflect immediately and withdrawals clear without manual bottlenecks.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Instant Rebates on Trade Close</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                High IB rebates and partner bonuses settle straight into your wallet upon trade closure — ready for trading or instant payout.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">FSA, CySEC &amp; FSCA Security</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                15 years of proven trust with segregated Tier-1 client custody and guaranteed Negative Balance Protection.
              </p>
            </div>
          </div>
          </ScrollReveal>

          {/* Payment Methods Bar */}
          <ScrollReveal direction="zoom" delay={100}>
          <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="text-center md:text-left">
              <span className="text-[11px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                Instant Deposit &amp; Withdrawal Rails + INR Support
              </span>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                INR Local Bank Transfer / Instant Rails, SWIFT / SEPA, Visa, Mastercard, Neteller, Skrill &amp; USDT (TRC20/ERC20)
              </p>
            </div>
            <a
              href="#broker-callback-form"
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-extrabold text-xs whitespace-nowrap shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-400/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 cursor-pointer text-center"
            >
              Start With INR / Instant Deposit →
            </a>
          </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 10. Free Gold Market Education, Daily Market Analysis & Marketing Materials */}
      <section id="education" className="py-6 sm:py-8 lg:py-9 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200 p-4 sm:p-6 lg:p-7 clean-card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
              
              <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  Gold Market Intelligence &amp; IB Toolkit
                </span>
                
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Free Gold Market Education, Daily Analysis &amp; Marketing Materials
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Empowering Gold scalpers, EA traders, and IB partners with daily actionable market intelligence and partner-ready promotional resources:
                </p>

                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span><strong>Daily Market Analysis:</strong> Institutional breakdowns covering XAU/USD (Gold), EUR/USD &amp; major sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span><strong>Free Education on Gold Market:</strong> Liquidity zones, London/NY session volatility &amp; low-slippage scalping guides</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span><strong>Free Marketing Materials:</strong> Co-branded banners, landing kits &amp; IB Incentive Program assets for partners</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span><strong>EA &amp; Copy Trading Guides:</strong> Optimizing lot sizing, low-slippage VPS routing &amp; drawdown management</span>
                  </li>
                </ul>

                <p className="text-[10px] sm:text-[11px] text-slate-500 italic pt-0.5">
                  Daily Market Analysis &amp; Gold Education are informational resources only and do not constitute guaranteed investment advice.
                </p>

                <div className="pt-1">
                  <a
                    href="#broker-callback-form"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs tracking-wide shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 cursor-pointer"
                  >
                    <span>Get Free Gold Education &amp; IB Marketing Kit</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative h-48 sm:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 shadow-lg group">
                <Image
                  src="/chart-analysis.jpg"
                  alt="Free Gold Market Education and Daily Market Analysis Hub"
                  fill
                  className="object-cover object-top animate-kenburns group-hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: "center 8%" }}
                  sizes="(max-width: 768px) 100vw, 420px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute top-2.5 right-2.5 bg-slate-950/80 backdrop-blur-md border border-emerald-400/35 rounded-xl px-2.5 py-1.5 flex items-center gap-2">
                  <svg viewBox="0 0 60 20" className="w-11 h-4" fill="none" aria-hidden="true">
                    <path d="M2 16 L14 11 L24 14 L38 6 L48 9 L58 2" stroke="#10D494" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="animate-chart-draw" />
                  </svg>
                  <span className="text-[10px] font-extrabold text-emerald-300">XAU/USD Live</span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 text-white text-[11px] sm:text-xs font-bold">
                  Daily Market Analysis &amp; Free Gold Education Hub
                </div>
              </div>

            </div>
          </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 10.5 Personalised Customer Manager & IB Support */}
      <section className="py-6 sm:py-8 lg:py-9 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Personalised Customer Manager &amp; IB Desk
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Backed by 15 years of dedicated client care — get one-on-one support for INR payments, IB rebate structures, EAs, and Copy Trading setup.
            </p>
          </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="group p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 clean-card-shadow">
              <div className="flex items-center justify-between mb-1">
                <span className="text-emerald-600 font-bold text-base sm:text-lg">1-on-1</span>
                <HandshakeIcon className="w-4 h-4 text-emerald-600 animate-icon-float" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Personalised Customer Manager</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Dedicated human point of contact for your account, INR funding &amp; rebates.</p>
            </div>
            <div className="group p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 clean-card-shadow">
              <div className="flex items-center justify-between mb-1">
                <span className="text-emerald-600 font-bold text-base sm:text-lg">IB Desk</span>
                <TrophyIcon className="w-4 h-4 text-emerald-600 animate-icon-float" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">IB Incentive Program Support</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Custom rebate tracking, instant trade-close credit &amp; free marketing materials.</p>
            </div>
            <div className="group p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 clean-card-shadow">
              <div className="flex items-center justify-between mb-1">
                <span className="text-emerald-600 font-bold text-base sm:text-lg">EA / Copy</span>
                <ZapIcon className="w-4 h-4 text-emerald-600 animate-icon-float" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Gold, EA &amp; Copy Setup</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Hands-on help configuring 0 ECN, Low Fixed STP, EAs &amp; Copy Trading.</p>
            </div>
            <div className="group p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 clean-card-shadow">
              <div className="flex items-center justify-between mb-1">
                <span className="text-emerald-600 font-bold text-base sm:text-lg">15 Years</span>
                <ShieldCheckIcon className="w-4 h-4 text-emerald-600 animate-icon-float" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">FSA, CySEC &amp; FSCA Compliant</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Long-standing multi-jurisdiction governance and transparent reporting.</p>
            </div>
          </div>
          </ScrollReveal>

          {/* Dedicated Specialist Support Showcase with Image */}
          <ScrollReveal direction="zoom" delay={100}>
          <div className="mt-4 sm:mt-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 lg:p-6 clean-card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-5 relative h-52 sm:h-64 lg:h-68 rounded-xl overflow-hidden border border-slate-200 shadow-lg group">
                <Image
                  src="/broker-support-specialist.jpg"
                  alt="Personalised Customer Manager Providing Live Market Desk Support"
                  fill
                  className="object-cover object-top animate-kenburns group-hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: "center 10%" }}
                  sizes="(max-width: 1024px) 100vw, 450px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute top-2.5 left-3 inline-flex items-center gap-1.5 bg-slate-950/80 border border-emerald-500/40 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Specialist Online</span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 text-white text-xs font-bold flex items-center justify-between">
                  <span>Personalised Customer Manager</span>
                  <span className="bg-emerald-600 px-2 py-0.5 rounded text-[10px] font-extrabold">24/5 Desk</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-2.5">
                <span className="text-[11px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Direct Partner &amp; Client Desk
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
                  Dedicated Personalised Customer Manager for Every Trader &amp; IB
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  No automated chatbots or generic queues. Whether you want fast INR payment assistance, instant IB rebate configuration upon trade closure, IB Incentive Program upgrades, or Copy Trading onboarding, your Personalised Customer Manager handles it directly.
                </p>
                <div className="pt-1">
                  <a
                    href="#broker-callback-form"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs tracking-wide shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
                  >
                    <span>Connect With Your Personalised Manager</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 11. Verified Trader Testimonials & Execution Feedback */}
      <section id="testimonials" className="py-6 sm:py-8 lg:py-9 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Verified Live Trader &amp; IB Reviews</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trader Experiences &amp; Execution Feedback
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Feedback from Gold scalpers, EA traders, Copy Trading providers, and IBs enjoying low slippage and instant trade-close rebates.
            </p>
          </div>
          </ScrollReveal>

          {/* Aggregate Rating Banner */}
          <ScrollReveal direction="up" delay={70}>
          <div className="mb-4 sm:mb-5 p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-black text-slate-900 text-sm sm:text-base">4.9 / 5.0</span>
              <span className="text-slate-400 text-xs hidden sm:inline">•</span>
              <span className="text-xs text-slate-600 font-medium">15 Years of Service • 2,400+ Active Accounts</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-bold text-slate-700">
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-700">✓ Instant Rebates on Close</span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-700">✓ INR &amp; Instant Payouts</span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-700">✓ FSA, CySEC &amp; FSCA</span>
            </div>
          </div>
          </ScrollReveal>

          {/* Single-Row Infinite Horizontal Scrolling Testimonials */}
          <div className="relative overflow-hidden py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />
            <div className="animate-marquee flex gap-4 sm:gap-5 items-stretch">
              {[...brokerTestimonials, ...brokerTestimonials].map((item, idx) => (
                <div
                  key={idx}
                  className="w-[290px] sm:w-[340px] lg:w-[370px] shrink-0 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 hover:bg-white transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-amber-400">
                        {[...Array(item.rating)].map((_, i) => (
                          <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {item.date}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                      &ldquo;{item.highlight}&rdquo;
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3.5">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs text-slate-900 truncate">{item.name}</h4>
                      <p className="text-[10px] text-slate-500 truncate">{item.location} • {item.role}</p>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded shrink-0">
                      {item.account}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 sm:mt-5 text-center">
            <a
              href="#broker-callback-form"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              <span>Speak to Your Personalised Customer Manager Today</span>
              <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section id="faq" className="py-6 sm:py-8 lg:py-9 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up">
          <div className="text-center mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Clarity &amp; High-Authority Compliance</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Clear answers on instant rebate credit upon trade closure, INR funding, 0 ECN/Fixed STP accounts, and FSA, CySEC &amp; FSCA regulation.
            </p>
          </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={80}>
          <div className="space-y-2">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition clean-card-shadow"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="font-bold text-xs sm:text-sm text-slate-900">
                      {faq.q}
                    </span>
                    <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs shrink-0 transition ${isOpen ? "rotate-180 bg-emerald-100 text-emerald-700" : ""}`}>
                      ↓
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 12. Risk Disclosure & Legal Compliance Footer (PDF Page 4) */}
      <footer className="bg-slate-950 text-slate-400 text-xs pt-6 sm:pt-8 pb-18 lg:pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-5">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0b162a] border border-slate-700 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path d="M10 7V29" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M11.5 19.5L23.5 28" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M11 18L24.5 9" stroke="#10D494" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M18.5 8.2L25 8.6L24.2 15" stroke="#10D494" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-white text-sm tracking-[0.06em] uppercase leading-none">
                  KENVORA
                </span>
                <span className="text-[9px] text-emerald-400 font-extrabold tracking-[0.34em] uppercase leading-none mt-1">
                  CAPITAL
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-slate-400 border-l border-slate-700 pl-2.5 ml-1">
                FSA, CySEC &amp; FSCA Registered • 15 Years Service
              </span>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4 text-[11px] sm:text-xs">
              <a href="#ib-rebates" className="hover:text-white transition">IB Rebates</a>
              <a href="#markets" className="hover:text-white transition">Markets</a>
              <a href="#platform" className="hover:text-white transition">Platforms</a>
              <a href="#account-types" className="hover:text-white transition">Accounts</a>
              <a href="#funding" className="hover:text-white transition">INR &amp; Funding</a>
              <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition">Terms &amp; Conditions</Link>
              <a href="#broker-callback-form" className="text-emerald-400 hover:underline">Request Callback</a>
            </div>
          </div>

          {/* Full Risk Disclosure from PDF Page 4 */}
          <div id="risk-warning" className="p-3.5 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-[10px] sm:text-[11px] text-slate-400 leading-relaxed">
            <h4 className="font-bold text-white text-[11px] sm:text-xs uppercase tracking-wider flex items-center gap-2">
              <WarningIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
              <span>Statutory Risk Disclosure</span>
            </h4>
            <p>
              Contracts for Difference (CFDs) and margined forex are complex leveraged instruments and carry a high risk of rapid capital loss. <strong>74% of retail investor accounts lose money when trading CFDs with this provider.</strong> You should consider whether you understand how these products work and whether you can afford to take the high risk of losing your money.
            </p>
            <p>
              Past performance is not a reliable indicator of future results. Nothing on this page constitutes investment, tax or legal advice, or a recommendation to buy or sell any instrument. Services are not available to residents of restricted jurisdictions, including where prohibited by local law.
            </p>
            <p className="text-[10px] text-slate-500 pt-1 border-t border-slate-800">
              kenvoracapital operates under FSA, CySEC &amp; FSCA registered frameworks with 15 years of brokerage service. This landing page is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc. or Google LLC.
            </p>
          </div>

          <div className="text-center text-[10px] sm:text-[11px] text-slate-500 font-medium">
            © {new Date().getFullYear()} kenvoracapital. All Rights Reserved. Regulated trading. Segregated funds. Transparent execution.
          </div>

        </div>
      </footer>

      {/* 13. Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-slate-200 p-2 sm:p-2.5 backdrop-blur-lg lg:hidden shadow-[0_-6px_24px_rgba(15,23,42,0.12)]">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <a
            href="#broker-callback-form"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/35 active:scale-[0.97] transition-all duration-300 cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            <span>Speak to an Account Specialist</span>
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>

    </div>
  );
}
