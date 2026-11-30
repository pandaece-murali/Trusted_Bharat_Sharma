"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BrokerCallbackForm from "./BrokerCallbackForm";
import {
  ShieldCheckIcon,
  TrendingUpIcon,
  LaptopIcon,
  BuildingIcon,
  StarIcon,
  InfoIcon,
  WarningIcon,
} from "../components/Icons";

export default function BestForexBrokerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeMarketTab, setActiveMarketTab] = useState<string>("forex");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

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
      name: "Standard Account",
      badge: "All-in-One Pricing",
      desc: "Designed for beginners and swing traders who prefer zero commission with all trading costs built directly into tight institutional spreads.",
      deposit: "$50",
      spread: "From 1.0 pip",
      commission: "$0 (No Commission)",
      leverage: "Per regulatory cap",
      platforms: "MT4, MT5, WebTrader",
      execution: "STP / Straight-Through",
      popular: false,
    },
    {
      name: "Raw Spread Account",
      badge: "Most Popular",
      desc: "Engineered for active intraday traders, scalpers, and automated Expert Advisors (EAs) wanting true 0.0 pip raw interbank spreads with transparent low commission.",
      deposit: "$200",
      spread: "From 0.0 pips",
      commission: "$3.50 per lot / side",
      leverage: "Per regulatory cap",
      platforms: "MT4, MT5, cTrader, WebTrader",
      execution: "Direct ECN Liquidity",
      popular: true,
    },
    {
      name: "Professional Account",
      badge: "High Volume",
      desc: "For experienced and high-volume traders who meet regulatory criteria for professional status, offering customized liquidity tiers and volume rebates.",
      deposit: "$1,000",
      spread: "From 0.0 pips",
      commission: "Tailored volume discounts",
      leverage: "Per eligibility assessment",
      platforms: "MT4, MT5, FIX API",
      execution: "Direct Market Access (DMA)",
      popular: false,
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Submit your details",
      desc: "Complete the simple digital registration form in under 2 minutes with basic personal and contact information.",
    },
    {
      num: "02",
      title: "Complete verification",
      desc: "Upload government-issued identity proof (Passport/National ID) and proof of address (KYC/AML legally required).",
    },
    {
      num: "03",
      title: "Appropriateness assessment",
      desc: "We assess your trading knowledge, experience, and risk tolerance as required by financial conduct regulations.",
    },
    {
      num: "04",
      title: "Fund and trade",
      desc: "Once approved, fund your segregated account via bank transfer, card, or instant local rails and begin executing.",
    },
  ];

  const faqs = [
    {
      q: "Is the broker regulated?",
      a: "Yes — operating under strict regulatory licenses across top global jurisdictions (Tier-1 and Tier-2 frameworks). Client operations are audited regularly and can be verified directly on official regulatory public registers.",
    },
    {
      q: "Can I lose more than I deposit?",
      a: "Retail clients with negative balance protection cannot lose more than their account balance. Professional clients who waive specific retail protections may lose more than their deposit depending on leverage and market conditions.",
    },
    {
      q: "Do you provide trading signals or advice?",
      a: "No. We operate strictly as an execution-only broker. We do not provide investment advice, trading tips, portfolio management, or guaranteed signals. All trading decisions are executed independently by the client.",
    },
    {
      q: "Are profits guaranteed?",
      a: "No. The majority of retail CFD accounts lose money. No regulated broker or market provider can guarantee a profit. Financial markets carry substantial risk of loss.",
    },
    {
      q: "What are the fees?",
      a: "All costs are 100% transparent: tight raw spreads, low commission (on Raw Spread accounts), overnight swap holding charges, and any published inactivity fee. There are zero hidden markups or deposit fees.",
    },
    {
      q: "Who can open an account?",
      a: "Residents of eligible jurisdictions aged 18 and older, subject to standard identity verification (KYC) and the mandatory appropriateness assessment. We do not accept clients from sanctioned or restricted countries.",
    },
  ];

  const brokerTestimonials = [
    {
      name: "Rahul Mehta",
      location: "Mumbai, India",
      role: "Intraday Scalper (Gold XAU/USD)",
      account: "Raw Spread Account",
      rating: 5,
      highlight: "Zero requotes on high-volatility Gold",
      review:
        "The spreads on Gold (XAU/USD) are unmatched. Most retail brokers blow out spreads to 25–40 cents during US news, but with Traders Trusted FX, I consistently get 10–14 cents with zero requotes. My scalping profitability increased simply from the reduced spread friction.",
      date: "Verified Live Trader",
    },
    {
      name: "David C.",
      location: "London, UK",
      role: "Algorithmic EA Trader",
      account: "Raw Spread Account (MT5)",
      rating: 5,
      highlight: "Sub-22ms LD4 server cross-connect",
      review:
        "I run two custom automated Expert Advisors on EUR/USD and GBP/USD. Latency to the London LD4 server cross-connect is consistently under 22ms. Execution is pure ECN with positive slippage passed through on limit orders. Exactly the institutional setup pro traders need.",
      date: "Verified Live Trader",
    },
    {
      name: "Pooja Verma",
      location: "Delhi NCR, India",
      role: "Swing Trader (Forex Majors)",
      account: "Standard Account",
      rating: 5,
      highlight: "Fast 4-hour withdrawal turnaround",
      review:
        "As a swing trader, holding positions overnight used to cost a fortune in swap fees with my previous broker. Traders Trusted FX has transparent swap rates and 0% deposit fees. Requested a withdrawal of $1,450 to my bank account last week and it was credited within 4 hours.",
      date: "Verified Live Trader",
    },
    {
      name: "Vikram Sengupta",
      location: "Bengaluru, India",
      role: "Price Action & Indices Trader",
      account: "Raw Spread Account",
      rating: 5,
      highlight: "Rock-solid US30 & NAS100 order fills",
      review:
        "US30 and NAS100 execution is flawless. No freeze screens or delayed fills when the New York bell rings at 7 PM IST. Having Bharat Sharma behind this broker gives me complete trust that our capital is safe in Tier-1 segregated accounts.",
      date: "Verified Live Trader",
    },
    {
      name: "Tariq Al-Mansoor",
      location: "Dubai, UAE",
      role: "High-Volume Portfolio Trader",
      account: "Professional Account",
      rating: 5,
      highlight: "Dedicated 1-on-1 specialist desk",
      review:
        "The 1-on-1 dedicated specialist desk is outstanding. Whenever I need liquidity tier adjustments or margin consultation for large lot sizes, my account manager responds within minutes via direct phone line. Truly an institutional broker experience.",
      date: "Verified Live Trader",
    },
    {
      name: "Ananya Iyer",
      location: "Chennai, India",
      role: "Multi-Asset Retail Trader",
      account: "Standard Account",
      rating: 5,
      highlight: "15-minute verification & 0% deposit fees",
      review:
        "Account onboarding took only 15 minutes including KYC verification. Clean MT5 mobile app interface, zero deposit fees via local banking, and negative balance protection give me complete peace of mind.",
      date: "Verified Live Trader",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">

      {/* Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/best-forex-broker" className="flex items-center gap-2.5">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-black text-lg shadow-md shadow-emerald-600/20 shrink-0">
                T
              </div>
              <div>
                <div className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                  Traders Trusted <span className="text-emerald-600">FX</span>
                </div>
                <div className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-0.5">
                  Regulated Global Broker
                </div>
              </div>
            </Link>
          </div>

          {/* Clean, Curated Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#markets" className="hover:text-emerald-600 transition">Markets</a>
            <a href="#platform" className="hover:text-emerald-600 transition">Platform & Execution</a>
            <a href="#account-types" className="hover:text-emerald-600 transition">Account Types</a>
            <a href="#funding" className="hover:text-emerald-600 transition">Funding & Security</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#broker-callback-form"
              className="hidden sm:inline-flex px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-600/20 transition transform active:scale-95"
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
          <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-md px-4 py-4 space-y-2.5 shadow-xl">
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
              Platform & Execution Desk
            </a>
            <a
              href="#account-types"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
            >
              Account Types & Spreads
            </a>
            <a
              href="#funding"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition"
            >
              Funding & Capital Security
            </a>
            <div className="pt-2 border-t border-slate-100">
              <a
                href="#broker-callback-form"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-98"
              >
                <span>Request Specialist Callback</span>
                <span>→</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 3. Hero Section (PDF Page 1 & 3) */}
      <section className="relative pt-3 pb-6 sm:pt-5 sm:pb-10 lg:py-12 overflow-hidden hero-light-gradient border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-4 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span>Regulated Tier-1 Environment • Segregated Client Funds</span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[2.75rem] font-black text-slate-900 tracking-tight leading-[1.2]">
                Trade Forex, Gold, Indices & CFDs with a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700">Regulated Broker</span>
              </h1>

              <p className="text-sm sm:text-base font-bold text-slate-800">
                Transparent pricing. Fast execution. Risk tools built in.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Access global currency, metals and index markets through a strictly regulated trading environment. Tight institutional spreads from 0.0 pips, no dealing-desk intervention, and segregated client funds held in Tier-1 banking institutions.
              </p>

              {/* CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <a
                  href="#broker-callback-form"
                  className="px-5 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-600/25 transition transform active:scale-95 text-center cursor-pointer"
                >
                  Speak to an Account Specialist →
                </a>
                <a
                  href="#account-types"
                  className="px-5 py-2.5 sm:py-3 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-xs sm:text-sm tracking-wide transition shadow-xs hover:bg-slate-50 text-center"
                >
                  Compare Account Types
                </a>
              </div>

              {/* 3 Value Pillars */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1 text-left">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">0.0 Pips</span>
                  <p className="text-[10px] sm:text-xs text-slate-600 mt-0.5 leading-tight">Raw spreads, no markups</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">&lt; 30ms</span>
                  <p className="text-[10px] sm:text-xs text-slate-600 mt-0.5 leading-tight">Low-latency order fill</p>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200 clean-card-shadow">
                  <span className="text-emerald-600 font-black block text-xs sm:text-sm">100% Segregated</span>
                  <p className="text-[10px] sm:text-xs text-slate-600 mt-0.5 leading-tight">Tier-1 banking custody</p>
                </div>
              </div>

            </div>

            {/* Right Column: Callback Lead Form */}
            <div className="lg:col-span-5">
              <BrokerCallbackForm
                id="broker-callback-form"
                title="Speak to an Account Specialist"
                subtitle="Get personalized guidance on account tier selection, platform setup, and risk tools."
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. Live Spreads Ticker */}
      <div className="bg-slate-900 border-y border-slate-800 py-2.5 sm:py-3 text-xs text-slate-300 overflow-hidden">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">EUR/USD</span>
            <span>Spread: <strong>0.0 pips</strong></span>
            <span className="text-slate-500">•</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">XAU/USD (Gold)</span>
            <span>Spread: <strong>0.12 pts</strong></span>
            <span className="text-slate-500">•</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">GBP/USD</span>
            <span>Spread: <strong>0.2 pips</strong></span>
            <span className="text-slate-500">•</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">US30 Index</span>
            <span>Spread: <strong>0.8 pts</strong></span>
            <span className="text-slate-500">•</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">NAS100</span>
            <span>Spread: <strong>0.6 pts</strong></span>
            <span className="text-slate-500">•</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">USD/JPY</span>
            <span>Spread: <strong>0.1 pips</strong></span>
            <span className="text-slate-500">•</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">BTC/USD</span>
            <span>Spread: <strong>$12.00</strong></span>
            <span className="text-slate-500">•</span>
          </span>
        </div>
      </div>

      {/* 4.5 Founder & Institutional Broker Standards */}
      <section id="broker-details" className="py-6 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Broker Leadership &amp; Institutional Vision</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Institutional Broker Standards &amp; Founder Leadership
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 sm:mt-1.5 leading-relaxed">
              Founded and engineered by Bharat Sharma — built for active traders who demand true 0.0 pip raw interbank spreads, no dealing desk conflict, and Tier-1 capital security.
            </p>
          </div>

          {/* Bharat Sharma Founder & Senior Mentor Verification Card */}
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 overflow-hidden clean-card-shadow mb-5 sm:mb-7 p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
              {/* Mentor Image */}
              <div className="lg:col-span-4 flex flex-col items-center">
                <div className="relative w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-2xl overflow-hidden border-3 sm:border-4 border-emerald-500/20 shadow-md group">
                  <Image
                    src="/bharat-sharma.jpg"
                    alt="Bharat Sharma - Founder & Senior Mentor, Traders Trusted"
                    fill
                    sizes="(max-width: 640px) 128px, (max-width: 1024px) 176px, 208px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    style={{ objectPosition: "center 8%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 text-center">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow">
                      Forex Broker Founder
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 sm:mt-3 flex flex-wrap justify-center gap-1.5 sm:gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-[10px] sm:text-[11px] font-bold">
                    ✓ NISM-Qualified
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-[10px] sm:text-[11px] font-bold">
                    ✓ Pure STP / ECN
                  </span>
                </div>
              </div>

              {/* Mentor Bio & Broker Recommendation */}
              <div className="lg:col-span-8 text-center lg:text-left space-y-2 sm:space-y-3">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-100/70 text-emerald-900 text-[11px] font-bold mb-1">
                    <span>Broker Founder &amp; Senior Mentor</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
                    Bharat Sharma
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-700 font-bold">
                    Founder &amp; Senior Mentor, Traders Trusted FX
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  &ldquo;As active market practitioners, we founded our forex brokerage infrastructure with one non-negotiable mission: complete execution transparency. Having spent years in global currency and gold markets, I know firsthand the damage caused by retail dealing desks running B-book operations, widening spreads during news, and triggering artificial slippage.
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  We engineered Traders Trusted FX to eliminate every conflict of interest. Our traders receive true 0.0 pip raw interbank spreads, direct ultra-low latency fiber execution to Tier-1 institutional banks, and complete segregation of client capital in global investment-grade banking institutions. When you trade with us, you trade with true institutional confidence.&rdquo;
                </p>

                {/* 4 Core Verification Guarantees */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-emerald-600 font-black text-sm sm:text-base">0.0 Pips</div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-700 mt-0.5">Raw Spread Base</div>
                  </div>
                  <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-emerald-600 font-black text-sm sm:text-base">&lt; 28ms</div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-700 mt-0.5">Equinix Fiber</div>
                  </div>
                  <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-emerald-600 font-black text-sm sm:text-base">100% NDD</div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-700 mt-0.5">No Dealing Desk</div>
                  </div>
                  <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-emerald-600 font-black text-sm sm:text-base">Tier-1</div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-700 mt-0.5">Bank Segregated</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Broker Specifications Matrix */}
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden clean-card-shadow mb-5 sm:mb-7">
            <div className="bg-slate-900 px-4 py-3 sm:px-6 sm:py-4 text-white flex items-center justify-between">
              <div>
                <h3 className="font-black text-sm sm:text-base tracking-tight">Institutional Trading Parameter Matrix</h3>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">Audited technical specifications and operational rules</p>
              </div>
              <span className="text-xs font-bold bg-emerald-600 text-white px-3 py-1 rounded-full hidden sm:inline-block">
                100% STP / ECN Model
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs">
              
              {/* Left Column Parameters */}
              <div className="divide-y divide-slate-100">
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Broker Execution Model:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Pure ECN / STP (Straight-Through Processing)</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Dealing Desk Policy:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">100% No Dealing Desk (NDD) Intervention</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Average Order Fill Speed:</span>
                  <span className="font-bold text-slate-900 sm:text-right">28 ms (Equinix LD4 / NY4 Fiber)</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Liquidity Providers:</span>
                  <span className="font-bold text-slate-900 sm:text-right">12+ Tier-1 Banks (Citi, Barclays, UBS, J.P. Morgan)</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Minimum Initial Deposit:</span>
                  <span className="font-bold text-slate-900 sm:text-right">$50 (Standard) / $200 (Raw Spread)</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Spreads on Majors (EUR/USD):</span>
                  <span className="font-bold text-emerald-700 sm:text-right">From 0.0 pips (Raw) | 1.0 pip (Standard)</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Commission per Lot:</span>
                  <span className="font-bold text-slate-900 sm:text-right">$0 (Standard) | $3.50 per lot/side (Raw Spread)</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Minimum Trade Size:</span>
                  <span className="font-bold text-slate-900 sm:text-right">0.01 Micro Lots (1,000 units)</span>
                </div>
              </div>

              {/* Right Column Parameters */}
              <div className="divide-y divide-slate-100">
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Client Funds Custody:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Segregated Accounts in Tier-1 Global Banks</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Negative Balance Protection:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">Yes • Guaranteed for all Retail Clients</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Allowed Trading Strategies:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">Scalping, EAs, Hedging, News Trading Allowed</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Trading Platforms:</span>
                  <span className="font-bold text-slate-900 sm:text-right">MT4, MT5, cTrader, WebTrader, Mobile Apps</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Margin Call / Stop-Out:</span>
                  <span className="font-bold text-slate-900 sm:text-right">Margin Call: 80% | Stop-Out: 50%</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Deposit & Withdrawal Fees:</span>
                  <span className="font-bold text-emerald-700 sm:text-right">0% Fees on Deposits & Standard Withdrawals</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Supported Base Currencies:</span>
                  <span className="font-bold text-slate-900 sm:text-right">USD, EUR, GBP, AUD, JPY, CHF, USDT</span>
                </div>
                <div className="p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <span className="text-slate-500 font-medium">Desk Support Availability:</span>
                  <span className="font-bold text-slate-900 sm:text-right">24/5 Direct Phone Line, Live Chat & Dedicated Manager</span>
                </div>
              </div>

            </div>
          </div>

          {/* Quick Consultation CTA */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 shadow-lg">
            <div>
              <h4 className="text-sm sm:text-base font-bold">Require Tailored Institutional or High-Volume Pricing?</h4>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                Speak directly with an account specialist to configure custom commission rebates or FIX API connection.
              </p>
            </div>
            <a
              href="#broker-callback-form"
              className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs whitespace-nowrap transition cursor-pointer shadow-sm text-center"
            >
              Speak to Specialist Now →
            </a>
          </div>

        </div>
      </section>

      {/* 5. What You Get Access To (PDF Page 1) */}
      <section id="markets" className="py-6 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Global Multi-Asset Access</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              What You Get Access To
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Trade over 1,000+ CFDs across six major asset classes on unified institutional platforms with competitive pricing and deep liquidity.
            </p>
          </div>

          {/* Markets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {marketsData.map((m) => (
              <div
                key={m.id}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-extrabold text-base sm:text-lg text-slate-900">{m.name}</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {m.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">{m.instruments}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {m.examples.map((ex, idx) => (
                      <span key={idx} className="text-[11px] font-medium bg-white border border-slate-200 px-2 py-0.5 rounded-md text-slate-700">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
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
            ))}
          </div>

          <div className="mt-6 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-center">
            <InfoIcon className="w-4 h-4 text-slate-500 inline mr-1 -mt-0.5" />
            <strong>Instrument Notice:</strong> Instrument availability varies by region and account type. Not all products are offered in all countries.
          </div>

        </div>
      </section>

      {/* 6. Platform & Execution (PDF Page 2) */}
      <section id="platform" className="py-6 sm:py-10 lg:py-12 bg-slate-950 text-white border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] sm:text-xs font-bold mb-2">
              <span>Institutional Tech Infrastructure</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              Platform & Execution Transparency
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              MetaTrader 4, MetaTrader 5 and WebTrader — desktop, browser and mobile, with full charting and automated-strategy support.
            </p>
          </div>

          {/* 5 Core Execution Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 mb-5 sm:mb-7">
            
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-2.5 text-xs sm:text-sm">
                01
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">MetaTrader 4, 5 & WebTrader</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Desktop, browser, and mobile applications with complete multi-timeframe charting, custom indicators, and full Automated Expert Advisors (EAs).
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-2.5 text-xs sm:text-sm">
                02
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">Execution Transparency</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Order fill speeds and real-time spread data published; no hidden markups, zero dealing-desk intervention (NDD), and sub-30ms execution.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-2.5 text-xs sm:text-sm">
                03
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">Negative Balance Protection</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Eligible retail clients cannot lose more than their account balance (where mandated by regulation), safeguarding your personal capital.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-2.5 text-xs sm:text-sm">
                04
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">Segregated Client Funds</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Client money is held in regulated Tier-1 banking institutions, completely segregated from operational company funds.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-2.5 text-xs sm:text-sm">
                05
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">Built-in Risk Management Tools</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stop-loss, take-profit, trailing stops, guaranteed stop options, and automatic margin-level alerts provided as standard on all accounts.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/30 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Auditable Data</span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-1 mb-1">Verified Latency Metrics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Execution speed and spread figures are substantiated with published, auditable metrics before live deployment.
                </p>
              </div>
              <a
                href="#broker-callback-form"
                className="mt-3 inline-block text-xs font-bold text-emerald-400 hover:text-emerald-300 underline"
              >
                Request Platform Setup Guide →
              </a>
            </div>

          </div>

          {/* Institutional Multi-Monitor Trading Station Showcase */}
          <div className="mt-5 sm:mt-7 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
              <div className="lg:col-span-6 relative h-52 sm:h-72 lg:h-80 rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl">
                <Image
                  src="/forex-trading-station.jpg"
                  alt="High-Speed Multi-Screen Institutional Trading Station"
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 550px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="bg-emerald-600/90 px-2 py-0.5 rounded-md font-bold text-[10px] sm:text-[11px] backdrop-blur-xs">
                    Sub-30ms Ultra-Low Latency
                  </span>
                  <span className="text-slate-300 font-semibold text-[10px] sm:text-[11px]">Direct ECN / STP Feed</span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
                <span className="text-[11px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Engineered for Discretionary & Algorithmic Traders
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                  Pro-Grade Charting, Instant Order Fills & Deep Tier-1 Liquidity
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Whether executing manual price action setups on multi-monitor workstations or deploying high-frequency automated strategies, our fiber-optic cross-connects to London (LD4) and New York (NY4) financial datacenters ensure zero requotes and minimal slippage.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-emerald-400 font-black text-xs sm:text-sm block">99.98%</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">Fill rate with zero requotes</span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-emerald-400 font-black text-xs sm:text-sm block">12+ Tier-1</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">Interbank liquidity feeds</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Account Types (PDF Page 2) */}
      <section id="account-types" className="py-6 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Transparent Pricing Structure</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Compare Account Types
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Choose the pricing model that best aligns with your execution style, volume, and trading strategy.
            </p>
          </div>

          {/* 3 Account Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch mb-5 sm:mb-7">
            {accountTypes.map((acc, index) => (
              <div
                key={index}
                className={`rounded-2xl p-4 sm:p-6 bg-white flex flex-col justify-between transition-all duration-300 relative ${
                  acc.popular
                    ? "border-2 border-emerald-600 shadow-xl shadow-emerald-900/10 hover:shadow-2xl"
                    : "border border-slate-200 clean-card-shadow hover:border-slate-300"
                }`}
              >
                {acc.popular && (
                  <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase tracking-wider shadow-md">
                    Recommended
                  </div>
                )}

                <div>
                  <span className="text-[11px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                    {acc.badge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">{acc.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 mb-4 leading-relaxed">
                    {acc.desc}
                  </p>

                  <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-slate-50">
                      <span className="text-slate-500">Minimum Deposit:</span>
                      <span className="font-bold text-slate-900">{acc.deposit}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-50">
                      <span className="text-slate-500">Spreads From:</span>
                      <span className="font-bold text-emerald-700">{acc.spread}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-50">
                      <span className="text-slate-500">Commission:</span>
                      <span className="font-bold text-slate-900">{acc.commission}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-50">
                      <span className="text-slate-500">Leverage:</span>
                      <span className="font-bold text-slate-900">{acc.leverage}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-50">
                      <span className="text-slate-500">Supported Platforms:</span>
                      <span className="font-bold text-slate-900">{acc.platforms}</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-slate-500">Execution Model:</span>
                      <span className="font-bold text-slate-900">{acc.execution}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#broker-callback-form"
                    className={`w-full py-3 px-4 rounded-xl text-center font-bold text-xs tracking-wide transition block cursor-pointer ${
                      acc.popular
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/25"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    Select {acc.name.split(" ")[0]} Account →
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Leverage Caution Disclaimer (PDF Page 2) */}
          <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 text-center max-w-3xl mx-auto">
            <strong>Leverage Caution:</strong> Leverage limits are set by regulation and client classification. Higher leverage increases both potential gains and potential losses.
          </div>

        </div>
      </section>

      {/* 8. How to Open an Account (PDF Page 2) */}
      <section id="how-to-open" className="py-6 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Simple Onboarding</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              How to Open an Account
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Get verified and ready to trade through our streamlined, compliant 4-step onboarding process.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-xl sm:text-2xl font-black text-emerald-600 block mb-1.5">{step.num}</span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 sm:mt-6 p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] sm:text-xs text-slate-600 text-center max-w-2xl mx-auto">
            <strong>Compliance Notice:</strong> Applications may be declined where the appropriateness assessment indicates the product is unsuitable for the applicant.
          </div>

        </div>
      </section>

      {/* 9. Global Funding & Fund Security (Broker Section) */}
      <section id="funding" className="py-6 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Fast Rails & Capital Safety</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Instant Funding & Tier-1 Capital Protection
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Experience frictionless account funding with 0% deposit fees, same-day withdrawal processing, and full statutory segregation of client assets.
            </p>
          </div>

          {/* 4 Pillars of Broker Security */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-7">
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">0% Deposit Fees</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We absorb standard gateway processing costs on all eligible payment channels so 100% of your funds go to trading.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Tier-1 Bank Segregation</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                All client balances are held in segregated trust accounts at top international banks, completely isolated from corporate operational funds.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Negative Balance Protection</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated risk safeguards ensure eligible retail accounts cannot lose more than their initial deposit during volatile gap events.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                ✓
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Same-Day Withdrawals</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated straight-through withdrawal processing with priority treasury turnaround within standard operating hours.
              </p>
            </div>
          </div>

          {/* Payment Methods Bar */}
          <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="text-center md:text-left">
              <span className="text-[11px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                Supported Deposit & Withdrawal Gateways
              </span>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                Bank Wire (SWIFT / SEPA), Visa, Mastercard, Neteller, Skrill, USDT (TRC20/ERC20) & Local Bank Rails
              </p>
            </div>
            <a
              href="#broker-callback-form"
              className="px-4 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs whitespace-nowrap transition cursor-pointer"
            >
              Open Live Account Now →
            </a>
          </div>

        </div>
      </section>

      {/* 10. Learn Before You Trade (PDF Page 3 - 100% Broker-Focused) */}
      <section id="education" className="py-6 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-4 sm:p-8 lg:p-10 clean-card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  Pre-Trading Risk Guidelines
                </span>
                
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Learn Before You Trade
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Free educational resources and market structure guides provided for traders new to margin markets:
                </p>

                <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span>Market structure and how currency pricing works</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span>Reading charts and technical analysis basics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span>Understanding margin, leverage and liquidation mechanics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span>Position sizing and risk-per-trade principles</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✓</span>
                    <span>Trading psychology and emotional discipline</span>
                  </li>
                </ul>

                <p className="text-[10px] sm:text-[11px] text-slate-500 italic pt-0.5">
                  Education is informational only and does not constitute investment advice or a recommendation to trade.
                </p>

                <div className="pt-1">
                  <a
                    href="#broker-callback-form"
                    className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-wide shadow-sm transition cursor-pointer"
                  >
                    <span>Request Free Risk & Margin Guide (PDF)</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative h-48 sm:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200">
                <Image
                  src="/chart-analysis.jpg"
                  alt="Broker Technical Analysis and Margin Risk Framework"
                  fill
                  className="object-cover object-top"
                  style={{ objectPosition: "center 8%" }}
                  sizes="(max-width: 768px) 100vw, 420px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-3 right-3 text-white text-[11px] sm:text-xs font-bold">
                  Broker Market Structure & Margin Management Hub
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 10. Support (PDF Page 3) */}
      <section className="py-6 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Support That Stands With You
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Institutional-grade client service to ensure your trading operations run smoothly 24 hours a day, 5 days a week.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <span className="text-emerald-600 font-bold text-base sm:text-lg block mb-0.5">24/5</span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Multilingual Client Support</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Available across all active global market trading sessions.</p>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <span className="text-emerald-600 font-bold text-base sm:text-lg block mb-0.5">1-on-1</span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Dedicated Account Specialists</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Direct contact for account queries, tier upgrades & verification.</p>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <span className="text-emerald-600 font-bold text-base sm:text-lg block mb-0.5">Technical</span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Platform Setup Assistance</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Hands-on assistance configuring MT4, MT5, and custom indicators.</p>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 clean-card-shadow">
              <span className="text-emerald-600 font-bold text-base sm:text-lg block mb-0.5">Audited</span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">Published Dispute Procedure</h4>
              <p className="text-[11px] sm:text-xs text-slate-600">Strict complaints policy backed by regulatory ombudsman access.</p>
            </div>
          </div>

          {/* Dedicated Specialist Support Showcase with Image */}
          <div className="mt-5 sm:mt-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-6 lg:p-8 clean-card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
              <div className="lg:col-span-5 relative h-52 sm:h-64 lg:h-72 rounded-xl overflow-hidden border border-slate-200 shadow-md">
                <Image
                  src="/broker-support-specialist.jpg"
                  alt="Dedicated Account Specialist Providing Live Market Desk Support"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: "center 10%" }}
                  sizes="(max-width: 1024px) 100vw, 450px"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-3 right-3 text-white text-xs font-bold flex items-center justify-between">
                  <span>1-on-1 Dedicated Specialist Desk</span>
                  <span className="bg-emerald-600 px-2 py-0.5 rounded text-[10px] font-extrabold">Active</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
                <span className="text-[11px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Direct Institutional Assistance
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
                  Speak Directly with Experienced Account Specialists
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  No automated chatbots or generic email runarounds. When you require guidance on margin requirements, VPS hosting, platform configuration, or account tier upgrades, our dedicated market specialists are accessible directly via direct phone line and priority desk.
                </p>
                <div className="pt-1">
                  <a
                    href="#broker-callback-form"
                    className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-wide shadow-sm transition"
                  >
                    <span>Request Callback with a Specialist</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 11. Verified Trader Testimonials & Execution Feedback */}
      <section id="testimonials" className="py-6 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Verified Live Trader Reviews</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trader Experiences &amp; Execution Feedback
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Direct feedback from active market practitioners, scalpers, and algorithmic traders executing live with Traders Trusted FX.
            </p>
          </div>

          {/* Aggregate Rating Banner */}
          <div className="mb-5 sm:mb-7 p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-black text-slate-900 text-sm sm:text-base">4.9 / 5.0</span>
              <span className="text-slate-400 text-xs hidden sm:inline">•</span>
              <span className="text-xs text-slate-600 font-medium">Based on 2,400+ Active Accounts</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-bold text-slate-700">
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-700">✓ 0.0 Pip Spreads Audited</span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-700">✓ Sub-30ms Fill Speed</span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-emerald-700">✓ Same-Day Payouts</span>
            </div>
          </div>

          {/* Testimonials Grid (6 Real Broker Reviews) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Verified Account
                  </span>
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                  &ldquo;Zero requotes on high-volatility Gold&rdquo;
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  &ldquo;The spreads on Gold (XAU/USD) are unmatched. Most retail brokers blow out gold spreads to 25–40 cents during US news, but with Traders Trusted FX, I consistently get 10–14 cents with zero requotes. My scalping profitability increased simply from the reduced spread friction.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">Rahul Mehta</h4>
                  <p className="text-[10px] text-slate-500">Mumbai • Intraday Scalper</p>
                </div>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  Raw Spread (MT5)
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Verified Account
                  </span>
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                  &ldquo;Sub-22ms LD4 server cross-connect&rdquo;
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  &ldquo;I run two custom automated Expert Advisors on EUR/USD and GBP/USD. Latency to the London LD4 server cross-connect is consistently under 22ms. Execution is pure ECN with positive slippage passed through on limit orders. Exactly the institutional setup pro traders need.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">David C.</h4>
                  <p className="text-[10px] text-slate-500">London, UK • Algorithmic EA</p>
                </div>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  Raw Spread (MT4)
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Verified Account
                  </span>
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                  &ldquo;Fast 4-hour withdrawal turnaround&rdquo;
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  &ldquo;As a swing trader, holding positions overnight used to cost a fortune in swap fees with my previous broker. Traders Trusted FX has transparent swap rates and 0% deposit fees. Requested a withdrawal of $1,450 to my bank account last week and it was credited in 4 hours.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">Pooja Verma</h4>
                  <p className="text-[10px] text-slate-500">Delhi NCR • Swing Trader</p>
                </div>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  Standard Account
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Verified Account
                  </span>
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                  &ldquo;Rock-solid US30 &amp; NAS100 fills&rdquo;
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  &ldquo;US30 and NAS100 execution is flawless. No freeze screens or delayed fills when the New York bell rings at 7 PM IST. Having Bharat Sharma behind this broker gives me complete trust that our capital is safe in Tier-1 segregated accounts.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">Vikram Sengupta</h4>
                  <p className="text-[10px] text-slate-500">Bengaluru • Indices Trader</p>
                </div>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  Raw Spread (cTrader)
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Verified Account
                  </span>
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                  &ldquo;Dedicated 1-on-1 specialist desk&rdquo;
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  &ldquo;The 1-on-1 dedicated specialist desk is outstanding. Whenever I need liquidity tier adjustments or margin consultation for large lot sizes, my account manager responds within minutes via direct phone line. Truly an institutional broker experience.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">Tariq Al-Mansoor</h4>
                  <p className="text-[10px] text-slate-500">Dubai, UAE • Portfolio Trader</p>
                </div>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  Professional Account
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 clean-card-shadow flex flex-col justify-between hover:border-emerald-400 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Verified Account
                  </span>
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mb-1.5 bg-emerald-50/80 px-2 py-0.5 rounded-md inline-block">
                  &ldquo;15-minute verification &amp; 0% fees&rdquo;
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  &ldquo;Account onboarding took only 15 minutes including KYC verification. Clean MT5 mobile app interface, zero deposit fees via local banking, and negative balance protection give me complete peace of mind.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900">Ananya Iyer</h4>
                  <p className="text-[10px] text-slate-500">Chennai • Retail Trader</p>
                </div>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  Standard Account
                </span>
              </div>
            </div>

          </div>

          <div className="mt-5 sm:mt-6 text-center">
            <a
              href="#broker-callback-form"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              <span>Speak to an Account Specialist to Open Your Account</span>
              <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* 12. Frequently Asked Questions (PDF Page 4) */}
      <section id="faq" className="py-6 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-bold mb-2">
              <span>Clarity & Compliance</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Transparent answers regarding regulatory standing, client protections, and fee schedules.
            </p>
          </div>

          <div className="space-y-2 sm:space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition clean-card-shadow"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-3.5 sm:p-4.5 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="font-bold text-xs sm:text-base text-slate-900">
                      {faq.q}
                    </span>
                    <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs shrink-0 transition ${isOpen ? "rotate-180 bg-emerald-100 text-emerald-700" : ""}`}>
                      ↓
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 12. Risk Disclosure & Legal Compliance Footer (PDF Page 4) */}
      <footer className="bg-slate-950 text-slate-400 text-xs pt-6 sm:pt-8 pb-18 lg:pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-5">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-xs sm:text-sm">
                T
              </div>
              <span className="font-extrabold text-white text-sm sm:text-base">
                Traders Trusted FX
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 border-l border-slate-700 pl-2 ml-1">
                Regulated Execution-Only Broker
              </span>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4 text-[11px] sm:text-xs">
              <a href="#markets" className="hover:text-white transition">Markets</a>
              <a href="#platform" className="hover:text-white transition">Platforms</a>
              <a href="#account-types" className="hover:text-white transition">Account Types</a>
              <a href="#funding" className="hover:text-white transition">Funding & Security</a>
              <a href="#broker-callback-form" className="text-emerald-400 hover:underline">Request Callback</a>
            </div>
          </div>

          {/* Full Risk Disclosure from PDF Page 4 */}
          <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-[10px] sm:text-[11px] text-slate-400 leading-relaxed">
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
              Traders Trusted FX operates under licensed and regulated frameworks. This landing page is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc. or Google LLC.
            </p>
          </div>

          <div className="text-center text-[10px] sm:text-[11px] text-slate-500 font-medium">
            © {new Date().getFullYear()} Traders Trusted FX. All Rights Reserved. Regulated trading. Segregated funds. Transparent execution.
          </div>

        </div>
      </footer>

      {/* 13. Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-slate-200 p-2 sm:p-2.5 backdrop-blur-lg lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <a
            href="#broker-callback-form"
            className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-md shadow-emerald-600/30 active:scale-[0.98] transition cursor-pointer"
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
