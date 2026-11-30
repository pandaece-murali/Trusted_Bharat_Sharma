"use client";

import React from "react";
import Image from "next/image";
import { BuildingIcon, LaptopIcon, VideoPlayIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function LearningModes() {
  const modes = [
    {
      id: "offline",
      title: "Offline Classroom",
      badge: "In-Person Mentorship",
      icon: BuildingIcon,
      image: "/offline-classroom.jpg",
      imageAlt: "Students learning live forex trading in offline classroom",
      desc: "Face-to-face mentorship and hands-on chart practice in an immersive physical academy setting.",
      points: [
        "Direct face-to-face guidance with mentor",
        "Hands-on chart practice & live market trading room",
        "Peer learning with serious fellow traders",
        "Physical batch timings & interactive Q&A",
      ],
      cta: "Enquire About Offline Batches",
    },
    {
      id: "online",
      title: "Live Online Classes",
      badge: "Most Popular",
      icon: LaptopIcon,
      image: "/live-online-class.jpg",
      imageAlt: "Live interactive online trading classes with mentor",
      desc: "Interactive, mentor-led sessions accessible from anywhere with live voice & screen interaction.",
      points: [
        "Live audio/video chart breakdowns in real-time",
        "Ask questions & clear doubts instantly in session",
        "Session recordings provided for revision",
        "Weekend & evening batch slots for working professionals",
      ],
      cta: "Join Live Online Classes",
      popular: true,
    },
    {
      id: "recorded",
      title: "Recorded Courses",
      badge: "Self-Paced",
      icon: VideoPlayIcon,
      image: "/chart-analysis.jpg",
      imageAlt: "Self-paced structured trading course modules",
      desc: "Structured, high-definition video modules accessible 24/7 to learn at your convenience.",
      points: [
        "Complete step-by-step video curriculum library",
        "Learn at your own pace & revisit anytime",
        "Access to community doubt-clearing portal",
        "Periodic live doubt-clearing sessions included",
      ],
      cta: "Explore Recorded Courses",
    },
  ];

  return (
    <section id="learning-modes" className="py-10 sm:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold mb-2.5">
              <span>Flexible Training Options</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Choose Your Learning Mode
            </h2>
            <p className="text-xs sm:text-base text-slate-600 mt-2 leading-relaxed">
              Whether you prefer in-person classroom interaction, live interactive online batches, or self-paced video modules, our curriculum is engineered for maximum retention.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Mode Cards with Real Photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {modes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <ScrollReveal key={mode.id} delay={index * 120}>
                <div
                  className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 relative bg-white h-full hover:-translate-y-2 ${
                    mode.popular
                      ? "border-2 border-emerald-600 shadow-xl shadow-emerald-900/10 hover:shadow-2xl"
                      : "border border-slate-200 clean-card-shadow hover:border-slate-300 hover:shadow-xl"
                  }`}
                >
                  {mode.popular && (
                    <div className="absolute top-3 right-3 z-10 bg-emerald-600 text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      Recommended
                    </div>
                  )}

                  {/* Card Header Image - object-position ensures heads are not cut */}
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900 group">
                    <Image
                      src={mode.image}
                      alt={mode.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                      loading="lazy"
                      className="object-cover object-top group-hover:scale-108 transition-transform duration-500 ease-out"
                      style={{ objectPosition: "center 8%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent"></div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/90 text-slate-900 shadow-xs backdrop-blur-xs">
                        {mode.badge}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-md">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1.5">
                        {mode.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                        {mode.desc}
                      </p>

                      <ul className="space-y-2.5 mb-6">
                        {mode.points.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                            <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                              ✓
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <a
                        href="#counselling-form"
                        className={`w-full py-3 px-4 rounded-xl text-center font-bold text-xs tracking-wide transition flex items-center justify-center gap-1.5 transform hover:scale-[1.02] active:scale-95 cursor-pointer ${
                          mode.popular
                            ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200"
                        }`}
                      >
                        <span>{mode.cta}</span>
                        <span>→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* A Growing Community of Learners */}
        <ScrollReveal delay={200}>
          <div className="mt-16 rounded-2xl bg-white border border-slate-200 p-8 text-center max-w-4xl mx-auto clean-card-shadow hover:shadow-lg transition">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6">
              A Growing Community of Serious Learners
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3">
                <span className="text-emerald-700 font-extrabold text-sm block">Multi-Asset</span>
                <span className="text-xs text-slate-500">Forex, Stocks & Options</span>
              </div>
              <div className="p-3">
                <span className="text-emerald-700 font-extrabold text-sm block">3 Formats</span>
                <span className="text-xs text-slate-500">Classroom, Live & Video</span>
              </div>
              <div className="p-3">
                <span className="text-emerald-700 font-extrabold text-sm block">Real-Chart</span>
                <span className="text-xs text-slate-500">Applied Live Training</span>
              </div>
              <div className="p-3">
                <span className="text-emerald-700 font-extrabold text-sm block">Ongoing</span>
                <span className="text-xs text-slate-500">Post-Course Mentorship</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
