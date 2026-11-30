"use client";

import React from "react";

export default function MarketTicker() {
  const items = [
    { pair: "EUR/USD", price: "1.0842", change: "+0.45%", positive: true },
    { pair: "XAU/USD (Gold)", price: "2,748.50", change: "+1.28%", positive: true },
    { pair: "GBP/USD", price: "1.2980", change: "+0.32%", positive: true },
    { pair: "NIFTY 50", price: "24,360.20", change: "+0.85%", positive: true },
    { pair: "USD/JPY", price: "152.10", change: "-0.24%", positive: false },
    { pair: "BANK NIFTY", price: "52,180.40", change: "+0.92%", positive: true },
    { pair: "BTC/USDT", price: "96,400.00", change: "+2.60%", positive: true },
    { pair: "US30 (Dow)", price: "44,210.00", change: "+0.54%", positive: true },
  ];

  return (
    <div className="bg-slate-900 text-white py-2.5 overflow-hidden border-y border-slate-800 relative z-20">
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Double the list for seamless infinite loop */}
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 mx-6 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-bold text-slate-200">{item.pair}</span>
            <span className="text-slate-300 font-medium">{item.price}</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                item.positive
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
              }`}
            >
              {item.change}
            </span>
            <span className="text-slate-600">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}
