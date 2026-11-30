"use client";

import React, { useRef } from "react";
import { StarIcon, QuoteIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function TestimonialsScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "Vikas R.",
      location: "Bangalore",
      course: "Forex Trading Course",
      mode: "Live Online Batch",
      rating: 5,
      review:
        "Bharat sir's Smart Money Concepts (SMC) module completely changed how I look at market structure. I stopped guessing entries and now wait patiently for liquidity sweeps with a fixed 1:3 RR.",
      highlight: "Stopped guesswork & revenge trading",
      date: "Recent Graduate",
    },
    {
      name: "Amit K.",
      location: "Delhi NCR",
      course: "Options Trading Masterclass",
      mode: "Classroom Batch",
      rating: 5,
      review:
        "Before joining, I was losing money trading weekly expiry calls based on telegram tips. Traders Trusted Academy taught me contract mechanics, Greeks, and defined-risk spreads. 100% education, zero hype.",
      highlight: "Mastered defined-risk spreads",
      date: "Offline Batch",
    },
    {
      name: "Sneha M.",
      location: "Mumbai",
      course: "Stock Market Training",
      mode: "Live Online Batch",
      rating: 5,
      review:
        "The best part about Bharat Sharma sir is his patience during live chart breakdowns. He explains the 'WHY' behind every move rather than giving ready-made calls. Highly recommended for genuine learners.",
      highlight: "Understands why price moves",
      date: "Live Online",
    },
    {
      name: "Rohan P.",
      location: "Pune",
      course: "Gold (XAU/USD) & Forex",
      mode: "Live Online Batch",
      rating: 5,
      review:
        "Passed my prop firm evaluation rules simply by following the drawdown management framework taught in week 3. Risk management and position sizing are the true game changers here.",
      highlight: "Passed prop firm evaluation rules",
      date: "Funded Trader",
    },
    {
      name: "Karan S.",
      location: "Jaipur",
      course: "Nifty & BankNifty Intraday",
      mode: "Offline Classroom",
      rating: 5,
      review:
        "No indicators, no clutter. Just clean raw price action, supply-demand zones, and discipline. The post-course doubt clearing sessions are super helpful as you practice on live markets.",
      highlight: "Clean price action on naked charts",
      date: "Classroom Batch",
    },
    {
      name: "Pooja D.",
      location: "Hyderabad",
      course: "Forex & Gold Strategy",
      mode: "Recorded Modules",
      rating: 5,
      review:
        "I work full-time in IT, so self-paced recorded modules were perfect. The concepts on order blocks and fair value gaps are explained with crystal clarity. The community portal answers doubts fast.",
      highlight: "Crystal clear video modules",
      date: "Self-Paced Learner",
    },
    {
      name: "Manish T.",
      location: "Ahmedabad",
      course: "Multi-Asset Technicals",
      mode: "Live Online Batch",
      rating: 5,
      review:
        "Finally found an academy that doesn't sell fake profit screenshots or advisory tips. Bharat sir focuses 100% on chart reading, wave analysis, and discipline. Truly lives up to the name Traders Trusted.",
      highlight: "100% genuine education & ethics",
      date: "Live Batch",
    },
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -360, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 360, behavior: "smooth" });
    }
  };

  return (
    <section className="py-10 sm:py-16 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-2">
                <span>Verified Learner Feedback</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                What Students Say About Mentorship with Bharat Sharma
              </h2>
              <p className="text-xs sm:text-base text-slate-600 mt-1.5 max-w-2xl">
                Real feedback from beginners and self-taught traders who replaced guesswork with structured chart analysis.
              </p>
            </div>

            {/* Social Proof Aggregate & Manual Controls */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl clean-card-shadow">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs">
                  <span className="font-bold text-slate-900">4.9 / 5</span>
                  <span className="text-slate-500 ml-1">Rating</span>
                </div>
              </div>

              {/* Slider Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={scrollLeft}
                  aria-label="Scroll left"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition clean-card-shadow cursor-pointer hover:border-emerald-500"
                >
                  ←
                </button>
                <button
                  onClick={scrollRight}
                  aria-label="Scroll right"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition clean-card-shadow cursor-pointer hover:border-emerald-500"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>

      {/* Infinite Scrolling Marquee Row 1 */}
      <div className="overflow-hidden py-3">
        <div className="animate-marquee flex gap-6">
          {[...testimonials, ...testimonials].map((item, idx) => (
            <div
              key={idx}
              className="w-80 sm:w-96 p-6 rounded-2xl bg-white border border-slate-200 clean-card-shadow hover:shadow-xl hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shrink-0"
            >
              <div>
                {/* Card Top: Stars & Course Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex">
                    {[...Array(item.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {item.course}
                  </span>
                </div>

                {/* Highlight Tag */}
                <div className="text-xs font-bold text-emerald-700 mb-2.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span>{item.highlight}</span>
                </div>

                {/* Quote Body */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic relative">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              {/* Card Footer: Student Profile */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-slate-900 flex items-center gap-1">
                      <span>{item.name}</span>
                      <span className="text-emerald-600 text-[11px]" title="Verified Student">✓</span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {item.location} • {item.mode}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Scrolling Marquee Row 2 (Reverse Direction) */}
      <div className="overflow-hidden py-3">
        <div className="animate-marquee-reverse flex gap-6">
          {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((item, idx) => (
            <div
              key={idx}
              className="w-80 sm:w-96 p-6 rounded-2xl bg-slate-50/80 border border-slate-200 clean-card-shadow hover:shadow-xl hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shrink-0"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex">
                    {[...Array(item.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    {item.course}
                  </span>
                </div>

                <div className="text-xs font-bold text-emerald-700 mb-2.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span>{item.highlight}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-slate-900 flex items-center gap-1">
                      <span>{item.name}</span>
                      <span className="text-emerald-600 text-[11px]" title="Verified Student">✓</span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {item.location} • {item.mode}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Micro Note */}
      <div className="max-w-7xl mx-auto px-4 text-center mt-6">
        <p className="text-[11px] text-slate-500 italic">
          *Individual student reviews reflect personal learning experiences with our curriculum. Outcomes depend entirely on market conditions, discipline, and execution. No profits or financial returns are promised.
        </p>
      </div>

    </section>
  );
}
