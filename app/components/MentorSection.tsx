"use client";

import React from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function MentorSection() {
  return (
    <section id="mentor" className="py-10 sm:py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden form-card-shadow hover:shadow-2xl transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-6 sm:p-10 lg:p-12">
              
              {/* Mentor Image & Credential Card */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-4 border-emerald-500/20 shadow-xl group">
                  <Image
                    src="/bharat-sharma.jpg"
                    alt="Bharat Sharma - Founder & Mentor at Traders Trusted Academy"
                    fill
                    sizes="(max-width: 640px) 224px, 256px"
                    loading="lazy"
                    className="object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
                    style={{ objectPosition: "center 8%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-center">
                    <span className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-extrabold uppercase tracking-wider shadow-md inline-block">
                      NISM-Qualified Trader
                    </span>
                  </div>
                </div>

                {/* Verified Trust Badges */}
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-50 transition">
                    <span className="text-emerald-600">✓</span> Active Market Practitioner
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-50 transition">
                    <span className="text-emerald-600">✓</span> Multi-Asset Mentor
                  </span>
                </div>
              </div>

              {/* Mentor Bio & Philosophy */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <span>Meet Your Mentor</span>
                </div>

                <div>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                    Bharat Sharma
                  </h2>
                  <p className="text-sm sm:text-base text-emerald-700 font-bold mt-1">
                    Founder & Senior Mentor, Traders Trusted Academy
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  An active trader and <strong className="text-slate-900 font-bold">NISM-qualified professional</strong>, Bharat has mentored students across forex, gold, equities, and derivatives. His teaching approach centres on understanding <strong className="text-slate-900 font-bold">why a market moves</strong>, rather than following external calls or black-box algorithms.
                </p>

                {/* Core Philosophy Quote */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border-l-4 border-l-emerald-600 border border-slate-200 text-left hover:bg-white hover:shadow-md transition-all">
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    &ldquo;Most retail traders fail because they look for magic indicators or rely on tips. True market success is born from understanding liquidity, respecting risk, and following a repeatable process every single day.&rdquo;
                  </p>
                  <span className="text-xs text-emerald-800 font-bold block mt-2">
                    — Bharat Sharma
                  </span>
                </div>

                {/* What You Get Under Bharat's Mentorship */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
                  <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">✓</span>
                    <span>Direct interactive doubt clearing</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">✓</span>
                    <span>Live price-action breakdown</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">✓</span>
                    <span>Prop firm evaluation guidance</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">✓</span>
                    <span>Personalized risk framework</span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <a
                    href="#counselling-form"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-600/20 transition transform hover:scale-105 active:scale-95"
                  >
                    <span>Book Free 1-on-1 Guidance with Bharat&apos;s Team</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>

              </div>

            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
