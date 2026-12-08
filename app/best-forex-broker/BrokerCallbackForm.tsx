"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface BrokerCallbackFormProps {
  id?: string;
  sourceContext?: string;
  title?: string;
  subtitle?: string;
}

export default function BrokerCallbackForm({
  id = "broker-callback-form",
  sourceContext = "kenvoracapital Forex Broker Page",
  title = "Request a Specialist Callback",
  subtitle = "Discuss account types, spreads, platform setup & regulatory protections with an account specialist.",
}: BrokerCallbackFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    country: "India",
    city: "",
    experience: "Under 1 year",
    accountType: "0 ECN Spread",
    currentBrokerInfo: "",
    confirm18: true,
    consent: true,
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const countries = [
    "India",
    "United Arab Emirates",
    "United Kingdom",
    "Singapore",
    "Malaysia",
    "Australia",
    "Canada",
    "Germany",
    "South Africa",
    "Other Eligible Country",
  ];

  const experienceLevels = [
    { label: "None (Complete Beginner)", value: "None" },
    { label: "Under 1 year", value: "Under 1 year" },
    { label: "1 – 3 years", value: "1–3 years" },
    { label: "3+ years (Experienced)", value: "3+ years" },
  ];

  const accountTypes = [
    { label: "Low Fixed Spread STP ($0 Commission)", value: "Low Fixed Spread STP" },
    { label: "0 ECN Spread Account (From 0.0 pips)", value: "0 ECN Spread" },
    { label: "IB Incentive / Copy Trading Pro", value: "IB & Copy Trading" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 8) {
      setErrorMessage("Please enter a valid phone number with country code.");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.confirm18) {
      setErrorMessage("You must confirm you are 18 or over and have read the Risk Warning.");
      return;
    }

    if (!formData.consent) {
      setErrorMessage("Please consent to being contacted regarding your enquiry.");
      return;
    }

    setLoading(true);

    try {
      const params =
        typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          course: `Broker: ${formData.accountType} Account`,
          mode: `Exp: ${formData.experience}`,
          sourceContext,
          pageUrl: typeof window !== "undefined" ? window.location.href : "https://forex.kenvoracapital.com",
          utm_source: params?.get("utm_source") || "",
          utm_medium: params?.get("utm_medium") || "",
          utm_campaign: params?.get("utm_campaign") || "",
          utm_term: params?.get("utm_term") || "",
          gclid: params?.get("gclid") || "",
          fbclid: params?.get("fbclid") || "",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const thankYouParams = new URLSearchParams({
          name: formData.name.trim(),
          accountType: formData.accountType,
          country: formData.country,
          leadId: result.leadId || "",
        });
        router.push(`/thank-you?${thankYouParams.toString()}`);
        setSubmitted(true);
      } else {
        setErrorMessage(result.error || "Submission failed. Please try again.");
      }
    } catch {
      setErrorMessage("Network issue. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id={id}
      className="relative rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 form-card-shadow"
    >
      {/* Top Tag */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full shadow-md flex items-center gap-1.5 whitespace-nowrap border border-slate-700">
        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-ping"></span>
        FSA, CySEC &amp; FSCA Regulated • 15 Years
      </div>

      {!submitted ? (
        <>
          <div className="text-center mb-3 sm:mb-4 pt-1">
            <h3 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {errorMessage && (
            <div className="mb-3.5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-rose-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name <span className="text-emerald-600">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Vikram Malhotra"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3.5 py-2.5 text-base sm:text-sm placeholder:text-slate-400 outline-none transition"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address <span className="text-emerald-600">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3.5 py-2.5 text-base sm:text-sm placeholder:text-slate-400 outline-none transition"
              />
            </div>

            {/* Phone Number with Editable Country Code */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number (with Country Code) <span className="text-emerald-600">*</span>
              </label>
              <div className="relative flex">
                <input
                  type="text"
                  required
                  aria-label="Country Code"
                  placeholder="+91"
                  value={formData.countryCode}
                  onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                  className="w-20 shrink-0 bg-slate-100 border border-r-0 border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-l-xl px-2.5 py-2.5 text-center text-sm font-bold placeholder:text-slate-400 outline-none transition"
                />
                <input
                  type="tel"
                  required
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-r-xl px-3.5 py-2.5 text-base sm:text-sm placeholder:text-slate-400 outline-none transition"
                />
              </div>
            </div>

            {/* Country & City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Country of Residence <span className="text-emerald-600">*</span>
                </label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3 py-2 text-xs sm:text-sm outline-none transition cursor-pointer font-medium"
                >
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  City <span className="text-emerald-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mumbai / Dubai"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3 py-2 text-xs sm:text-sm placeholder:text-slate-400 outline-none transition"
                />
              </div>
            </div>

            {/* Trading Experience & Account Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Trading Experience <span className="text-emerald-600">*</span>
                </label>
                <select
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3 py-2 text-xs sm:text-sm outline-none transition cursor-pointer font-medium"
                >
                  {experienceLevels.map((lvl) => (
                    <option key={lvl.value} value={lvl.value}>
                      {lvl.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preferred Account Type <span className="text-emerald-600">*</span>
                </label>
                <select
                  value={formData.accountType}
                  onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3 py-2 text-xs sm:text-sm outline-none transition cursor-pointer font-medium"
                >
                  {accountTypes.map((acc) => (
                    <option key={acc.value} value={acc.value}>
                      {acc.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Current Broker's Spread & IB */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Current Broker&apos;s Spread &amp; IB (If Using Any Broker)
              </label>
              <input
                type="text"
                placeholder="e.g. Current broker name, spread (pips) & IB rebate"
                value={formData.currentBrokerInfo}
                onChange={(e) => setFormData({ ...formData, currentBrokerInfo: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-slate-900 rounded-xl px-3.5 py-2 text-xs sm:text-sm placeholder:text-slate-400 outline-none transition"
              />
            </div>

            {/* Checkbox 1: 18+ and Risk Warning confirmation */}
            <div className="pt-1">
              <label className="flex items-start gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.confirm18}
                  onChange={(e) => setFormData({ ...formData, confirm18: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-[10px] sm:text-[11px] text-slate-700 leading-tight">
                  I confirm I am 18 or over and have read the <a href="#risk-warning" className="text-emerald-700 underline font-semibold">Risk Warning</a>.
                </span>
              </label>
            </div>

            {/* Checkbox 2: Consent */}
            <div>
              <label className="flex items-start gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-[10px] sm:text-[11px] text-slate-600 leading-tight">
                  I consent to being contacted regarding my enquiry via Call / SMS / Email.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:via-emerald-600 hover:to-teal-500 text-white font-extrabold text-sm tracking-wide shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Connecting with Specialist...
                </>
              ) : (
                <>
                  <span>Submit Specialist Callback</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>

            {/* Regulatory Micro Note */}
            <div className="text-center pt-1">
              <p className="text-[10px] text-slate-500 flex items-center justify-center gap-1 font-medium">
                <svg className="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Instant IB Rebates on Close • INR Payment Support • Low Slippage</span>
              </p>
            </div>
          </form>
        </>
      ) : (
        /* Thank You Screen */
        <div className="py-6 px-2 text-center space-y-4">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-700 border border-emerald-300 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">Enquiry Received, {formData.name.split(" ")[0]}!</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              An account specialist will contact you shortly regarding your <strong className="text-emerald-700">{formData.accountType} Account</strong> setup and appropriateness verification.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1.5 text-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Selected Account:</span>
              <span className="font-bold text-slate-900">{formData.accountType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Country / Region:</span>
              <span className="font-bold text-slate-900">{formData.country}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Registered Phone:</span>
              <span className="font-bold text-slate-900">{formData.countryCode} {formData.phone}</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#account-types"
              className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Compare Full Account Pricing & Spreads ↓</span>
            </a>
          </div>

          <button
            onClick={() => setSubmitted(false)}
            className="text-xs text-slate-500 hover:text-slate-800 underline transition cursor-pointer pt-1"
          >
            Submit another enquiry
          </button>
        </div>
      )}
    </div>
  );
}
