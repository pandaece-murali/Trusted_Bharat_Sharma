import type { Metadata } from "next";
import Link from "next/link";
import { WarningIcon } from "../components/Icons";

export const metadata: Metadata = {
  title: "Privacy Policy | kenvoracapital",
  description:
    "Privacy Policy for kenvoracapital (forex.kenvoracapital.com) — how we collect, process, store, and protect your personal and financial information under FSA, CySEC & FSCA regulatory standards.",
  alternates: {
    canonical: "https://forex.kenvoracapital.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const effectiveDate = "December 1, 2026";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0b162a] border border-slate-800 flex items-center justify-center shadow-md shadow-slate-950/20 shrink-0 group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 36 36" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" aria-hidden="true">
                <path d="M10 7V29" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11.5 19.5L23.5 28" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11 18L24.5 9" stroke="#10D494" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M18.5 8.2L25 8.6L24.2 15" stroke="#10D494" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="font-black text-base sm:text-lg tracking-[0.06em] text-[#0b162a] leading-none uppercase">
                KENVORA
              </div>
              <div className="text-[9px] sm:text-[10px] text-emerald-600 font-extrabold tracking-[0.38em] uppercase leading-none mt-1">
                CAPITAL
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/terms-and-conditions"
              className="hidden sm:inline-block text-xs sm:text-sm font-semibold text-slate-600 hover:text-emerald-600 transition"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 clean-card-shadow space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-2">
              Data Protection &amp; Compliance
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Effective Date: {effectiveDate} • Website:{" "}
              <span className="font-semibold text-slate-700">forex.kenvoracapital.com</span>
            </p>
          </div>

          <div className="space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                1. Introduction &amp; Scope
              </h2>
              <p>
                <strong>kenvoracapital</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to safeguarding the privacy, confidentiality, and security of the personal and financial information of our traders, Introducing Brokers (IBs), and website visitors. This Privacy Policy explains how we collect, process, store, and disclose your information when you visit{" "}
                <strong>forex.kenvoracapital.com</strong> or submit a callback or account onboarding request.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                2. Information We Collect
              </h2>
              <p>Depending on your interaction with our platform, we may collect:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Contact &amp; Registration Details:</strong> Full name, email address, phone number (including country code), city, and country of residence.
                </li>
                <li>
                  <strong>Trading Profile &amp; Preferences:</strong> Trading experience level, preferred account model (Low Fixed Spread STP, 0 ECN Spread, or IB &amp; Copy Trading Pro), and optional current broker spread/IB information.
                </li>
                <li>
                  <strong>Identity Verification (KYC/AML) Data:</strong> Where you proceed with live account onboarding, government-issued photo identification, proof of residential address, and source-of-funds/wealth documentation as required by applicable financial regulations.
                </li>
                <li>
                  <strong>Technical &amp; Attribution Data:</strong> IP address, browser type, device identifiers, referring URLs, cookies, and campaign parameters (such as UTM tags, <code>gclid</code>, or <code>fbclid</code>).
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                3. Lawful Basis &amp; How We Use Your Data
              </h2>
              <p>We process your personal data strictly on lawful grounds, including contractual necessity, statutory compliance, consent, and legitimate business interests, for the following purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Assigning a Personalised Customer Manager to respond to your callback or onboarding enquiry.</li>
                <li>Performing mandatory Know Your Customer (KYC), Anti-Money Laundering (AML), sanctions screening, and appropriateness assessments.</li>
                <li>Provisioning trading platforms (MT4, MT5, cTrader, WebTrader), Copy Trading, and instant IB rebate settlement upon trade closure.</li>
                <li>Processing INR and international deposits and withdrawals securely.</li>
                <li>Delivering Daily Market Analysis, Free Gold Market Education, and marketing materials where consented.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                4. Disclosure &amp; Third-Party Sharing
              </h2>
              <p>
                We never sell or rent your personal information. We may share necessary information strictly under confidentiality obligations with:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Regulatory bodies, financial intelligence units (FIUs), and tax/audit authorities across our FSA, CySEC &amp; FSCA registered frameworks when legally required.</li>
                <li>Authorized identity verification (KYC/AML) and fraud-prevention service providers.</li>
                <li>Regulated banking institutions, INR/local payment gateways, and Tier-1 liquidity providers strictly to execute payments and orders.</li>
                <li>Secure CRM and communication infrastructure used by your Personalised Customer Manager.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                5. Data Security &amp; Retention
              </h2>
              <p>
                We implement industry-standard TLS/SSL encryption, role-based access controls, and segregated infrastructure to protect your data against unauthorized access or disclosure. Under international financial and AML record-keeping regulations, transaction records and KYC documentation are retained for a statutory minimum period (typically 5 to 7 years following account closure).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                6. Cookies &amp; Advertising Measurement
              </h2>
              <p>
                We use essential and analytics/attribution cookies to ensure site performance, measure advertising effectiveness, and remember your preferences. You may manage or disable cookies through your browser settings at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                7. Your Rights
              </h2>
              <p>
                Subject to applicable data protection laws and overriding AML statutory retention duties, you have the right to request access to, correction of, or deletion of your personal data, as well as the right to withdraw marketing consent at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                8. Contact Us
              </h2>
              <p>
                For privacy inquiries or data requests, please contact our compliance desk via{" "}
                <a href="mailto:support@kenvoracapital.com" className="text-emerald-700 font-bold underline">
                  support@kenvoracapital.com
                </a>{" "}
                or submit a request through our{" "}
                <Link href="/#broker-callback-form" className="text-emerald-700 font-bold underline">
                  callback form
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] sm:text-[11px] leading-relaxed">
            <div className="font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-1">
              <WarningIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Risk Disclosure</span>
            </div>
            <p>
              CFDs and margined forex carry a high risk of rapid capital loss. <strong>74% of retail investor accounts lose money when trading CFDs with this provider.</strong>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] text-slate-500">
            <span>© {new Date().getFullYear()} kenvoracapital. All Rights Reserved.</span>
            <div className="flex gap-4">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <Link href="/privacy-policy" className="text-emerald-400">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
