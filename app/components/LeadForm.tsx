"use client";

import React, { useState } from "react";
import { LaptopIcon, BuildingIcon, VideoPlayIcon, IndiaFlagIcon, WhatsAppIcon } from "./Icons";

interface LeadFormProps {
  id?: string;
  sourceContext?: string;
  title?: string;
  subtitle?: string;
}

export default function LeadForm({
  id = "counselling-form",
  sourceContext = "Hero Section",
  title = "Book a Free 1-on-1 Counselling Call",
  subtitle = "Discuss your trading roadmap, curriculum details & fee structure directly with our counselling team.",
}: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "Forex Trading",
    mode: "Live Online Classes",
    consent: true,
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const courses = [
    { label: "Forex Trading Course", value: "Forex Trading" },
    { label: "Stock Market Trading", value: "Stock Market" },
    { label: "Options Trading Masterclass", value: "Options Trading" },
    { label: "Gold (XAU/USD) Trading", value: "Gold Trading" },
    { label: "Crypto Market Trading", value: "Crypto Trading" },
    { label: "Indices & Nifty/BankNifty", value: "Index Trading" },
  ];

  const modes = [
    { id: "online", label: "Live Online Classes", icon: LaptopIcon },
    { id: "offline", label: "Offline Classroom", icon: BuildingIcon },
    { id: "recorded", label: "Self-Paced Recorded", icon: VideoPlayIcon },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.consent) {
      setErrorMessage("Please consent to receive course counselling details.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          sourceContext,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);

        // Google Ads Conversion Event Trigger
        if (typeof window !== "undefined") {
          const win = window as any;
          if (typeof win.gtag === "function") {
            win.gtag("event", "conversion", {
              send_to: "AW-CONVERSION_ID/LABEL",
              value: 1.0,
              currency: "INR",
            });
            win.gtag("event", "generate_lead", {
              course_interest: formData.course,
              preferred_mode: formData.mode,
            });
          }
          if (Array.isArray(win.dataLayer)) {
            win.dataLayer.push({
              event: "lead_form_submitted",
              course: formData.course,
              mode: formData.mode,
            });
          }
        }
      } else {
        setErrorMessage(result.error || "Submission failed. Please try again.");
      }
    } catch {
      setErrorMessage("Network issue. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Bharat Sharma Sir / Team Traders Trusted Academy, I just submitted an enquiry for the ${formData.course} (${formData.mode}). My Name is ${formData.name}. Please share course details and upcoming batch schedule.`
  );

  return (
    <div
      id={id}
      className="relative rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 form-card-shadow"
    >
      {/* Decorative top pill */}
      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center gap-1.5 whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
        Limited Offline & Online Seats
      </div>

      {!submitted ? (
        <>
          <div className="text-center mb-6 pt-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-rose-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name <span className="text-emerald-600">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Verma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 outline-none transition"
              />
            </div>

            {/* Mobile Number with India Flag SVG */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number (WhatsApp) <span className="text-emerald-600">*</span>
              </label>
              <div className="relative flex">
                <span className="inline-flex items-center gap-1.5 px-3 rounded-l-xl border border-r-0 border-slate-300 bg-slate-100 text-slate-700 text-sm font-semibold">
                  <IndiaFlagIcon className="w-4 h-3 rounded-xs shadow-xs" />
                  <span>+91</span>
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-r-xl px-4 py-3 text-sm placeholder:text-slate-400 outline-none transition"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                We will share syllabus PDF & batch fees on WhatsApp.
              </p>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 outline-none transition"
              />
            </div>

            {/* Course Interested In */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Course Interested In <span className="text-emerald-600">*</span>
              </label>
              <select
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-4 py-3 text-sm outline-none transition cursor-pointer font-medium"
              >
                {courses.map((c) => (
                  <option key={c.value} value={c.value} className="text-slate-900">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Learning Mode */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Preferred Learning Mode <span className="text-emerald-600">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {modes.map((m) => {
                  const isSelected = formData.mode === m.label;
                  const ModeIcon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, mode: m.label })}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border text-center transition flex flex-col items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? "bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <ModeIcon className={`w-5 h-5 ${isSelected ? "text-emerald-700" : "text-slate-500"}`} />
                      <span className="leading-tight text-[11px]">{m.label.replace(" Classes", "")}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Consent Checkbox */}
            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-[11px] text-slate-600 leading-normal">
                  I consent to being contacted by Traders Trusted Academy regarding my course enquiry via Call / WhatsApp.{" "}
                  <span className="text-slate-500">(No spam. 100% privacy respected.)</span>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm tracking-wide shadow-md shadow-emerald-600/25 transition transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting Enquiry...
                </>
              ) : (
                <>
                  <span>Submit My Enquiry</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>

            {/* Compliance Micro-Disclaimer */}
            <div className="text-center pt-2">
              <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 font-medium">
                <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Pure Market Education Only • No Advisory • No Tips/Signals</span>
              </p>
            </div>
          </form>
        </>
      ) : (
        /* Thank You / Instant WhatsApp Confirmation */
        <div className="py-6 px-2 text-center space-y-5">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-700 border border-emerald-300 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div>
            <h4 className="text-2xl font-extrabold text-slate-900">Thank You, {formData.name.split(" ")[0]}!</h4>
            <p className="text-sm text-slate-600 mt-2">
              Your counselling request for <strong className="text-emerald-700">{formData.course}</strong> ({formData.mode}) has been received.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              A mentor from Traders Trusted Academy will call you within 15–30 minutes during market hours.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2 text-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Selected Segment:</span>
              <span className="font-bold text-slate-900">{formData.course}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Class Format:</span>
              <span className="font-bold text-slate-900">{formData.mode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Enquiry Phone:</span>
              <span className="font-bold text-slate-900">+91 {formData.phone}</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={`https://wa.me/919999999999?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm tracking-wide shadow-md transition flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>Connect on WhatsApp Directly</span>
            </a>
            <p className="text-[11px] text-slate-500 mt-2">
              Instant curriculum syllabus & fee breakdown directly on WhatsApp.
            </p>
          </div>

          <button
            onClick={() => setSubmitted(false)}
            className="text-xs text-slate-500 hover:text-slate-800 underline transition cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      )}
    </div>
  );
}
