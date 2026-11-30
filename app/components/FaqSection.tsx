"use client";

import React, { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Can complete beginners join?",
      a: "Yes. Our forex trading classes for beginners and stock market trading classes for beginners start from foundational concepts. We begin with market mechanics, chart basics, and terminology before moving to technical frameworks and risk management.",
    },
    {
      q: "Do you offer both online and offline classes?",
      a: "Yes — we offer offline classroom batches (face-to-face hands-on practice), live online interactive classes (with live chart breakdowns), and recorded courses for self-paced learning.",
    },
    {
      q: "Which markets are covered?",
      a: "We cover Forex (currencies), Stocks (equities), Gold (XAU/USD), Options (derivatives & risk-defined strategies), Crypto, and major Indices (such as Nifty, BankNifty, and US indices).",
    },
    {
      q: "Is mentorship available after the course?",
      a: "Yes — continued doubt-clearing and learning support is included. You remain connected with the mentorship community to review charts and clarify concepts as you continue practicing.",
    },
    {
      q: "Is the teaching practical or theoretical?",
      a: "Primarily practical: live charts, real market sessions, and applied technical analysis rather than passive theory slides.",
    },
    {
      q: "Do you provide trading tips or signals?",
      a: "No. We are strictly an education provider. We do not offer tips, signals, advisory services, or portfolio management. Our entire goal is to teach you how to analyze charts independently.",
    },
    {
      q: "Will these courses make me profitable?",
      a: "No course can promise profitability. Anyone promising guaranteed profits in financial markets is being untruthful. Our role is education; trading outcomes depend entirely on individual discipline, execution, and market risk.",
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-10 sm:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <ScrollReveal>
          <div className="text-center mb-7 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-2">
              <span>Clear Answers & Transparency</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Everything you need to know about our trading curriculum, batches, and teaching methodology.
            </p>
          </div>
        </ScrollReveal>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={idx} delay={idx * 60}>
                <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden clean-card-shadow transition">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-base text-slate-900">
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition transform duration-200 ${
                        isOpen ? "rotate-180 bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      ↓
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <ScrollReveal delay={200}>
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 text-center clean-card-shadow hover:shadow-lg transition">
            <h4 className="text-base font-extrabold text-slate-900 mb-1">
              Still have questions about our upcoming batch?
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Our course advisory team is available to help you select the right learning track.
            </p>
            <a
              href="#counselling-form"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-wide transition shadow-sm transform hover:scale-105 active:scale-95"
            >
              <span>Book a Counselling Call</span>
              <span>→</span>
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
