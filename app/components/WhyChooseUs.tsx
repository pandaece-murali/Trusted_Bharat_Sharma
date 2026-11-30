"use client";

import React from "react";
import { TrendingUpIcon, MentorIcon, RoadmapIcon, HandshakeIcon, TrophyIcon, ZapIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: TrendingUpIcon,
      title: "Real-Market Training",
      description:
        "Learn through live chart breakdowns and practical real-time market sessions rather than boring static theory slides.",
      highlight: "Practical Chart Execution",
    },
    {
      icon: MentorIcon,
      title: "Mentor-Led Teaching",
      description:
        "Direct guidance from an active, NISM-qualified educator throughout your forex and stock market learning journey.",
      highlight: "Direct Access to Bharat Sharma",
    },
    {
      icon: RoadmapIcon,
      title: "Step-by-Step Curriculum",
      description:
        "Progress logically from market fundamentals to advanced technical frameworks, wave theory, and institutional SMC.",
      highlight: "Beginner to Advanced Roadmap",
    },
    {
      icon: HandshakeIcon,
      title: "Ongoing Learning Support",
      description:
        "Dedicated doubt-clearing sessions, market reviews, and continued mentor guidance even after course completion.",
      highlight: "Post-Course Mentorship",
    },
    {
      icon: TrophyIcon,
      title: "Prop Firm Awareness Module",
      description:
        "Understand how funded account evaluations, risk parameters, consistency rules, and maximum drawdown limits are structured.",
      highlight: "Institutional Risk Discipline",
    },
    {
      icon: ZapIcon,
      title: "Learn Your Way",
      description:
        "Choose between face-to-face offline classroom training, interactive live online classes, or self-paced recorded modules.",
      highlight: "3 Flexible Formats",
    },
  ];

  return (
    <section id="why-us" className="py-10 sm:py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-2.5">
              <span>The Traders Trusted Advantage</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Learners Choose Traders Trusted Academy
            </h2>
            <p className="text-xs sm:text-base text-slate-600 mt-2 leading-relaxed">
              Our mission is not to sell trading signals or unrealistic hype. We build disciplined, knowledgeable market participants capable of independent chart analysis.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={index} delay={index * 80}>
                <div className="group p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 clean-card-shadow h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 group-hover:bg-emerald-50 flex items-center justify-center transition">
                      <Icon className="w-6 h-6 text-slate-700 group-hover:text-emerald-700 transition" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Quick CTA Box */}
        <ScrollReveal delay={200}>
          <div className="mt-12 text-center p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 clean-card-shadow hover:shadow-md transition">
            <div className="text-left">
              <h4 className="text-sm font-bold text-slate-900">Have questions about which mode suits you?</h4>
              <p className="text-xs text-slate-600">Speak directly with a senior counsellor — No obligation.</p>
            </div>
            <a
              href="#counselling-form"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-wide shadow-sm transition whitespace-nowrap transform hover:scale-105 active:scale-95"
            >
              Start With a Free Counselling Call →
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
