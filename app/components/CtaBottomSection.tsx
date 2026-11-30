"use client";

import React from "react";
import LeadForm from "./LeadForm";
import ScrollReveal from "./ScrollReveal";

export default function CtaBottomSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <ScrollReveal direction="left">
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Take The First Step Today
              </span>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-4">
                Ready to Replace Guesswork with a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-700">Repeatable Trading System</span>?
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                Speak with our counselling team to understand which course suits your current experience level, how batches run (classroom vs live online), and what the batch fee structures are. No obligation.
              </p>

              <div className="space-y-3 pt-4 text-left max-w-md mx-auto lg:mx-0">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Get individual guidance on your learning path</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Receive upcoming batch schedule and curriculum PDF</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>100% educational clarity — zero sales pressure</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 mt-6">
                <span className="text-slate-900 font-bold">Important Note:</span> We do not provide trading calls, tips, or signal groups. Our mission is to train you to analyze charts and manage risk completely on your own.
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal direction="right" delay={150}>
              <LeadForm
                id="bottom-enquiry-form"
                sourceContext="Bottom Section Form"
                title="Book Your Free Course Counselling Session"
                subtitle="Fill in your details below and our team will get in touch."
              />
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
