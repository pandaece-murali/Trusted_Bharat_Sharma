import type { Metadata } from "next";
import Link from "next/link";
import { WarningIcon } from "../components/Icons";

export const metadata: Metadata = {
  title: "Terms & Conditions | kenvoracapital",
  description:
    "Client Agreement and Terms & Conditions for kenvoracapital (forex.kenvoracapital.com) covering execution-only CFD & Forex trading, KYC/AML, INR funding, IB rebates, and risk disclosures.",
  alternates: {
    canonical: "https://forex.kenvoracapital.com/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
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
              href="/privacy-policy"
              className="hidden sm:inline-block text-xs sm:text-sm font-semibold text-slate-600 hover:text-emerald-600 transition"
            >
              Privacy Policy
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
              Client Agreement &amp; Legal Terms
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Effective Date: {effectiveDate} • Website:{" "}
              <span className="font-semibold text-slate-700">forex.kenvoracapital.com</span>
            </p>
          </div>

          <div className="space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                1. Scope of Services &amp; Execution-Only Relationship
              </h2>
              <p>
                By accessing <strong>forex.kenvoracapital.com</strong> or opening a trading or Introducing Broker (IB) account with <strong>kenvoracapital</strong>, you agree to these Terms &amp; Conditions. All trading services are provided strictly on an <strong>execution-only</strong> basis. We do not provide personalized investment, tax, or legal advice, and any Daily Market Analysis or Free Gold Market Education provided is strictly informational and does not constitute a recommendation to buy or sell any financial instrument.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                2. Eligibility, KYC &amp; AML Compliance
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Services are available only to individuals aged 18 years or older residing in eligible jurisdictions.</li>
                <li>Account activation is subject to mandatory identity verification (KYC), anti-money laundering (AML) screening, and an appropriateness assessment under our FSA, CySEC &amp; FSCA registered compliance frameworks.</li>
                <li>We reserve the right to decline, suspend, freeze, or terminate any account that fails verification, triggers AML/sanctions alerts, or originates from a restricted jurisdiction.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                3. Accounts, Spreads, EAs &amp; Order Execution
              </h2>
              <p>
                kenvoracapital offers Low Fixed Spread STP Accounts, 0 ECN Spread Accounts, and IB &amp; Copy Trading Pro tiers across MT4, MT5, cTrader, and WebTrader. Automated Expert Advisors (EAs), Gold (XAU/USD) scalping, hedging, and Copy Trading strategies are permitted in accordance with fair-execution rules. While low-latency liquidity minimizes slippage, market orders during extreme volatility or macroeconomic news releases execute at the best available market price.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                4. Margin, Leverage &amp; Negative Balance Protection
              </h2>
              <p>
                Trading on margin amplifies both potential profits and potential losses. Standard retail margin call (80%) and automated stop-out (50%) levels apply to protect account equity. Eligible retail accounts benefit from Negative Balance Protection, ensuring losses cannot exceed total deposited funds. Professional accounts may be subject to different leverage and protection terms upon explicit election.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                5. Deposits, Withdrawals &amp; INR Payment Support
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Deposits and withdrawals (including INR Payment Support, SWIFT/SEPA, cards, and USDT) must originate from and return strictly to payment accounts held in the exact same legal name as the trading account holder.</li>
                <li>Third-party deposits or transfers are strictly prohibited under AML regulations.</li>
                <li>Instant deposits and withdrawals are processed automatically where verified; additional compliance review may apply to large or unusual transactions.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                6. IB Rebates, $200 Sign-Up Program &amp; International Tour Offers
              </h2>
              <p>
                Under the kenvoracapital IB Incentive Program, eligible Introducing Brokers receive High IB Rebates with instant rebate credit upon trade closure for valid closed trades meeting minimum holding/volume criteria. Promotional rewards—including the <strong>$200 USD per qualified sign-up</strong> bonus and <strong>4D/3N Dubai &amp; Thailand International Tour Offers</strong>—are subject to active verified client qualification, minimum net deposit/lot-volume milestones, and anti-abuse/churning rules determined by your IB agreement.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                7. Risk Warning &amp; Limitation of Liability
              </h2>
              <p>
                Contracts for Difference (CFDs) and margined forex are complex instruments and carry a high risk of losing money rapidly due to leverage. <strong>74% of retail investor accounts lose money when trading CFDs with this provider.</strong> Past performance is not indicative of future results. To the maximum extent permitted by law, kenvoracapital shall not be liable for indirect losses, internet connectivity failures, or third-party EA/software malfunctions.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                8. Updates &amp; Contact
              </h2>
              <p>
                We may update these Terms &amp; Conditions periodically to reflect regulatory or operational changes. Continued use of our services constitutes acceptance of updated terms. For legal or account inquiries, contact{" "}
                <a href="mailto:support@kenvoracapital.com" className="text-emerald-700 font-bold underline">
                  support@kenvoracapital.com
                </a>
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
              <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="text-emerald-400">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
