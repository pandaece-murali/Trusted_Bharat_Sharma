"use client";

import React from "react";

export default function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-slate-200 p-3 backdrop-blur-lg lg:hidden shadow-lg">
      <div className="max-w-md mx-auto flex items-center gap-2">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919999999999?text=Hello%20Traders%20Trusted%20Academy%2C%20I%20want%20to%20know%20about%20your%20trading%20course%20batches."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
        >
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        {/* Lead Form CTA */}
        <a
          href="#counselling-form"
          className="flex-[2] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wide flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 active:scale-95 transition"
        >
          <span>Book Free Counselling</span>
          <span>→</span>
        </a>
      </div>
    </div>
  );
}
