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
  sourceContext = "kenvoracapital Forex and CFD Page",
  title = "Request a callback",
  subtitle = "",
}: BrokerCallbackFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [confirm18, setConfirm18] = useState(false);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const countries = ["United Arab Emirates", "United Kingdom", "Singapore", "Malaysia", "Australia", "Canada", "Germany", "South Africa", "Other"];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    if (!confirm18) {
      setErrorMessage("Please confirm you are 18 or over and have read the risk warning.");
      return;
    }
    if (!consent) {
      setErrorMessage("Please agree to be contacted about this enquiry.");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          countryCode,
          phone,
          country,
          city: "",
          experience: "Not provided",
          accountType: "Callback enquiry",
          currentBrokerInfo: "",
          confirm18,
          consent,
          course: "Forex and CFD callback enquiry",
          mode: "Callback",
          sourceContext,
          pageUrl: window.location.href,
          utm_source: params.get("utm_source") || "",
          utm_medium: params.get("utm_medium") || "",
          utm_campaign: params.get("utm_campaign") || "",
          utm_term: params.get("utm_term") || "",
          gclid: params.get("gclid") || "",
          fbclid: params.get("fbclid") || "",
        }),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        router.push(`/thank-you?${new URLSearchParams({ name: name.trim(), accountType: "Callback enquiry", country, leadId: result.leadId || "" }).toString()}`);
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
    <div id={id} className="relative overflow-hidden rounded-2xl border-2 border-emerald-400 bg-white p-4 pt-5 shadow-2xl shadow-emerald-900/15 ring-4 ring-emerald-50 sm:p-6 sm:pt-7">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />
      <div className="mb-4 flex items-center justify-center gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0b162a]">
          <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
            <path d="M10 7V29" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M11.5 19.5L23.5 28" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M11 18L24.5 9" stroke="#10D494" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M18.5 8.2L25 8.6L24.2 15" stroke="#10D494" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-sm font-black tracking-[0.045em] text-[#0b162a]">KENVORA</span>
        </span>
      </div>
      {(title || subtitle) && <div className="mb-4 text-center">
        {title && <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-xl">{title}</h3>}
        {subtitle && <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>}
      </div>}
      {errorMessage && <p role="alert" className="mb-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">{errorMessage}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1 block text-xs font-bold text-slate-700">Full name</label>
          <input id={`${id}-name`} type="text" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-1 focus:ring-emerald-600" />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1 block text-xs font-bold text-slate-700">Email</label>
          <input id={`${id}-email`} type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-1 focus:ring-emerald-600" />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="mb-1 block text-xs font-bold text-slate-700">Phone with country code</label>
          <div className="flex">
            <input aria-label="Country calling code" type="text" inputMode="tel" autoComplete="tel-country-code" required placeholder="+" value={countryCode} onChange={(event) => setCountryCode(event.target.value)} className="w-20 rounded-l-xl border border-r-0 border-slate-300 bg-slate-100 px-2.5 py-2.5 text-center text-sm font-bold text-slate-900 outline-none focus:border-emerald-600" />
            <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel-national" required value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-r-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-1 focus:ring-emerald-600" />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-country`} className="mb-1 block text-xs font-bold text-slate-700">Country of residence</label>
          <select id={`${id}-country`} required value={country} onChange={(event) => setCountry(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-emerald-600 focus:bg-white focus:ring-1 focus:ring-emerald-600">
            <option value="" disabled>Select your country</option>
            {countries.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <label className="flex cursor-pointer items-start gap-2 pt-1 text-[11px] leading-relaxed text-slate-700">
          <input type="checkbox" required checked={confirm18} onChange={(event) => setConfirm18(event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
          <span>I am 18 or over and have read the <a href="#risk-warning" className="font-semibold text-emerald-700 underline">risk warning</a>.</span>
        </label>
        <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-relaxed text-slate-600">
          <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
          <span>I agree to be contacted about this enquiry, as described in the <a href="https://global.kenvoracapital.com/privacy-policy" className="font-semibold text-emerald-700 underline">Privacy Policy</a>.</span>
        </label>
        <button type="submit" disabled={loading} className="mt-2 flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-emerald-600/30 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:from-emerald-500 hover:via-emerald-500 hover:to-teal-500 hover:shadow-xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60 motion-reduce:transform-none motion-reduce:transition-none">
          {loading ? "Submitting..." : "Send my callback request"}
        </button>
      </form>
    </div>
  );
}
