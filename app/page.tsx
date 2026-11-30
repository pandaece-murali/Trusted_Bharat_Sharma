import React from "react";
import HeaderNotice from "./components/HeaderNotice";
import HeroSection from "./components/HeroSection";
import MarketTicker from "./components/MarketTicker";
import ChallengesSection from "./components/ChallengesSection";
import LiveTerminalSection from "./components/LiveTerminalSection";
import WhyChooseUs from "./components/WhyChooseUs";
import CurriculumSection from "./components/CurriculumSection";
import MentorSection from "./components/MentorSection";
import LearningModes from "./components/LearningModes";
import CtaBottomSection from "./components/CtaBottomSection";
import FaqSection from "./components/FaqSection";
import FooterDisclaimer from "./components/FooterDisclaimer";
import StickyBottomBar from "./components/StickyBottomBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Top Compliance Notice Bar & Header */}
      <HeaderNotice />

      {/* Main Landing Page Content */}
      <main className="flex-1">
        {/* Above-the-fold Hero with Primary Conversion Form */}
        <HeroSection />

        {/* Animated Live Market Ticker */}
        <MarketTicker />

        {/* Pain Points & The Academy Solution */}
        <ChallengesSection />

        {/* High-Tech Black Background Section: Live SMC Chart Terminal with Animations */}
        <LiveTerminalSection />

        {/* Why Choose Traders Trusted Academy (6 Core Pillars) */}
        <WhyChooseUs />

        {/* Course Coverage & Full Curriculum Breakdown */}
        <CurriculumSection />

        {/* Meet Your Mentor - Bharat Sharma (Active Trader & NISM-Qualified) */}
        <MentorSection />

        {/* 3 Learning Formats: Offline Classroom, Live Online, Recorded */}
        <LearningModes />

        {/* Secondary Conversion Section */}
        <CtaBottomSection />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Google Ads & SEBI Statutory Disclaimers + Clean Footer */}
      <FooterDisclaimer />

      {/* Mobile Sticky Bottom Conversion Bar */}
      <StickyBottomBar />
    </div>
  );
}
