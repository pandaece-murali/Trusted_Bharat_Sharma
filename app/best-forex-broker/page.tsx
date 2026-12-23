import Link from "next/link";
import type { CSSProperties } from "react";
import BrokerCallbackForm from "./BrokerCallbackForm";
import FaqAccordion from "./FaqAccordion";
import NonTradingIllustration from "./NonTradingIllustration";

const markets = [
  {
    title: "Currency pairs",
    text: "EUR/USD, GBP/USD, USD/JPY, AUD/USD, USD/CAD, EUR/GBP, USD/CHF.",
  },
  {
    title: "Metals",
    text: "Gold, Silver, Platinum, Palladium.",
  },
  {
    title: "Indices",
    text: "US30, NAS100, SPX500, GER40, UK100, Nifty50.",
  },
  {
    title: "Commodities",
    text: "Brent Crude, WTI Crude, Natural Gas, Coffee, Sugar, Wheat.",
  },
  {
    title: "Shares",
    text: "Apple, Tesla, Nvidia, Microsoft, Amazon.",
  },
  {
    title: "Crypto CFDs",
    text: "Bitcoin, Ethereum, Solana. Available in eligible jurisdictions only.",
  },
];

const tickerItems = [
  { label: "Currency pairs", detail: "EUR/USD · GBP/JPY" },
  { label: "Metals", detail: "Gold · Silver" },
  { label: "Markets", detail: "Indices · Commodities" },
  { label: "STP spread", detail: "Low Fixed STP" },
  { label: "ECN spread", detail: "From 0.0 pips" },
  { label: "ECN commission", detail: "$3.50 per lot / side" },
  { label: "Platforms", detail: "MT4 · MT5 · cTrader · WebTrader" },
  { label: "Leverage", detail: "Magnifies losses as much as gains" },
];

const costItems = [
  ["Spread", "The difference between the buy and sell price. You pay it when you trade, and it can widen in volatile markets."],
  ["Commission", "A fixed charge per lot on ECN accounts, applied when you open and when you close."],
  ["Overnight financing", "A charge or credit for holding a position past the daily cut-off."],
  ["Other fees", "Currency conversion, inactivity and withdrawal fees may apply. Check the current fee schedule for applicable charges."],
];

const faqs = [
  {
    question: "Are CFDs suitable for everyone?",
    answer: "No. CFDs are complex, leveraged financial instruments and may not be suitable for all investors. You should understand the risks and consider whether you can afford potential losses.",
  },
  {
    question: "Do I own the underlying asset?",
    answer: "No. CFD trading provides exposure to price movements without owning the underlying asset.",
  },
  {
    question: "Can I lose more than I deposit?",
    answer: "Eligible retail accounts benefit from Negative Balance Protection. Different terms may apply to professional accounts.",
  },
  {
    question: "How are client funds held?",
    answer: "Please refer to the applicable Client Agreement for details of client money arrangements and protections.",
  },
  {
    question: "How long do withdrawals take?",
    answer: "Verified withdrawals may be processed automatically. Additional compliance reviews may apply to large or unusual transactions.",
  },
  {
    question: "How do I complain?",
    answer: <>Contact the support team at <a href="mailto:support@kenvoracapital.com" className="font-semibold text-emerald-700 underline">support@kenvoracapital.com</a> for assistance with complaints and account-related enquiries.</>,
  },
];

export default function BestForexBrokerPage() {
  return (
    <main
      className="min-h-screen bg-white text-slate-900"
      style={{
        "--text-xs": "0.825rem",
        "--text-sm": "0.9625rem",
        "--text-base": "1.1rem",
        "--text-lg": "1.2375rem",
        "--text-xl": "1.375rem",
        "--text-2xl": "1.65rem",
        "--text-3xl": "2.0625rem",
        "--text-4xl": "2.475rem",
        "--text-5xl": "3.3rem",
      } as CSSProperties}
    >
      <div id="risk-warning" className="bg-slate-950 px-4 py-3 text-center text-xs sm:text-sm text-white">
        <span className="font-semibold text-amber-200">CFDs are complex instruments and carry a high risk of losing money rapidly due to leverage.</span> <strong className="text-amber-300">74% of retail investor accounts lose money when trading CFDs with this provider.</strong> Consider whether you understand how CFDs work and whether you can afford to lose your money.
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Kenvora Capital home" className="flex shrink-0 items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-[1.15rem] border border-slate-800 bg-[#0b162a] shadow-md shadow-slate-950/20 sm:h-14 sm:w-14 sm:rounded-[1.35rem]">
              <svg viewBox="0 0 36 36" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
                <path d="M10 7V29" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11.5 19.5L23.5 28" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11 18L24.5 9" stroke="#10D494" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M18.5 8.2L25 8.6L24.2 15" stroke="#10D494" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-[0.045em] text-[#0b162a] sm:text-xl">KENVORA</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href="#markets" className="hover:text-emerald-700">Markets</a>
            <a href="#costs" className="hover:text-emerald-700">Costs</a>
            <a href="#risk-management" className="hover:text-emerald-700">Risk management</a>
            <a href="#contact" className="hover:text-emerald-700">Contact</a>
          </nav>
          <a href="#contact" className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:from-emerald-500 hover:to-teal-500 hover:shadow-xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none">Speak to our team</a>
        </div>
      </header>

      <section aria-label="Markets, platforms, costs and risk summary" className="overflow-hidden border-y border-slate-800 bg-slate-950 py-2.5 text-xs text-slate-300">
        <p className="sr-only">{tickerItems.map(({ label, detail }) => `${label}: ${detail}`).join(". ")}</p>
        <div aria-hidden="true" className="animate-marquee whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map(({ label, detail }, index) => (
            <span key={`${label}-${index}`} className="mx-5 inline-flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <strong className="text-emerald-400">{label}</strong>
              <span className="font-semibold">{detail}</span>
              <span className="ml-3 text-slate-600">•</span>
            </span>
          ))}
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl"><span className="text-emerald-700">CFD trading</span>, with <span className="text-teal-700">costs and risks</span> stated up front</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700">Kenvora Capital serves clients under the regulatory frameworks of the FSA, CySEC and FSCA. The applicable regulator depends on your country of residence.</p>
            <a href="#contact" className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:from-emerald-500 hover:to-teal-500 hover:shadow-xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none">Get a callback</a>
          </div>
          <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200 shadow-xl sm:h-80 lg:col-span-5">
            <NonTradingIllustration variant="global" />
          </div>
        </div>
      </section>

      <section id="markets" className="scroll-mt-24 overflow-hidden border-b border-slate-200 bg-slate-950 pb-20 pt-12 text-white sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-300">Explore the markets</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Markets you can trade as CFDs</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">Choose from a range of markets, with availability depending on your country and account type.</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((market, index) => <article key={market.title} className="group relative min-h-36 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/60 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-emerald-950/30">
              <span aria-hidden="true" className="absolute -right-3 -top-7 text-7xl font-black text-white/[0.04] transition-colors group-hover:text-emerald-300/10">0{index + 1}</span>
              <div className="relative">
                <span className="mb-4 block h-1 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-300 group-hover:w-16" />
                <h3 className="text-lg font-extrabold text-emerald-300">{market.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{market.text}</p>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="costs" className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Account costs</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-emerald-200 bg-white shadow-md ring-1 ring-emerald-50 transition-all duration-300 hover:border-emerald-400 hover:shadow-xl">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-100 text-emerald-900"><tr><th className="px-4 py-3 font-bold">Account</th><th className="px-4 py-3 font-bold">Spread</th><th className="px-4 py-3 font-bold">Commission</th><th className="px-4 py-3 font-bold">Minimum deposit</th><th className="px-4 py-3 font-bold">Platforms</th></tr></thead>
                <tbody className="divide-y divide-slate-200 text-slate-700"><tr><td className="px-4 py-3 font-bold text-emerald-800">STP account</td><td className="px-4 py-3">Low Fixed STP</td><td className="px-4 py-3">$0 (No Commission)</td><td className="px-4 py-3 font-semibold">$50</td><td className="px-4 py-3">MT4, MT5, cTrader, WebTrader</td></tr><tr><td className="px-4 py-3 font-bold text-emerald-800">ECN account</td><td className="px-4 py-3">From 0.0 pips</td><td className="px-4 py-3">$3.50 per lot / side</td><td className="px-4 py-3 font-semibold">$200</td><td className="px-4 py-3">MT4, MT5, cTrader, WebTrader</td></tr></tbody>
              </table>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:relative lg:left-[36%]">
              <article className="rounded-xl border border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-4 shadow-md ring-1 ring-amber-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <h3 className="font-black text-amber-950">Leverage</h3>
                <dl className="mt-3 space-y-2 text-sm text-slate-800">
                  <div className="flex justify-between gap-3"><dt>Forex</dt><dd className="text-right font-bold text-amber-900">Up to 1:30 Retail / 1:500 Pro</dd></div>
                  <div className="flex justify-between gap-3"><dt>Metals</dt><dd className="text-right font-bold text-amber-900">Up to 1:20 Retail / 1:200 Pro</dd></div>
                  <div className="flex justify-between gap-3"><dt>Indices</dt><dd className="text-right font-bold text-amber-900">Up to 1:20 Retail</dd></div>
                  <div className="flex justify-between gap-3"><dt>Shares</dt><dd className="text-right font-bold text-amber-900">Up to 1:5</dd></div>
                  <div className="flex justify-between gap-3"><dt>Crypto</dt><dd className="text-right font-bold text-amber-900">Up to 1:2 (Regulated)</dd></div>
                </dl>
              </article>
              <article className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <h3 className="font-black text-emerald-300">Deposits</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-100">INR, bank transfer, cards, SWIFT, SEPA, Neteller, Skrill, USDT</p>
                <div className="mt-4 border-t border-white/15 pt-3">
                  <h3 className="font-bold text-white">Withdrawal fees</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">0% withdrawal fees</p>
                </div>
              </article>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">Spreads vary with market conditions. Overnight financing and other charges may apply: <a href="#understanding-costs" className="font-semibold text-emerald-700 underline">costs and fees</a>. Retail leverage limits depend on the applicable regulator and instrument.</p>
          </div>
          <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200 shadow-lg sm:h-72 lg:col-span-5">
            <NonTradingIllustration variant="costs" />
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl lg:col-span-5">
              <div className="relative h-44 sm:h-52"><NonTradingIllustration variant="platforms" /></div>
              <div className="p-5">
                <h2 className="text-2xl font-black tracking-tight">Platforms</h2>
                <div className="flex flex-wrap gap-2">
                  {["MetaTrader 4", "MetaTrader 5", "cTrader", "WebTrader"].map((platform) => <span key={platform} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">{platform}</span>)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">Platform availability depends on your country and account type.</p>
              </div>
            </article>
            <div id="understanding-costs" className="lg:col-span-7">
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Understanding the costs</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {costItems.map(([title, text]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"><h3 className="font-bold text-emerald-800">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p></article>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white shadow-lg sm:p-7">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-emerald-400 to-teal-500" />
            <div className="pl-2 sm:pl-3">
              <h2 className="text-2xl font-black tracking-tight text-white">Order Execution &amp; Slippage</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">Kenvora Capital provides execution-only trading services. Orders are subject to prevailing market conditions.</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">During periods of extreme volatility or major economic news releases, market orders may experience slippage and execute at the best available market price.</p>
            </div>
          </article>
        </div>
      </section>

      <section id="risk-management" className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 rounded-3xl bg-slate-950 p-5 text-white shadow-xl sm:p-7 lg:grid-cols-12 lg:items-center lg:p-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">Leverage and margin</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">How leverage works</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">Leverage lets a small deposit control a larger position, and it <strong className="text-amber-300">magnifies losses as much as gains</strong>. At 1:30, a $3,000 position needs $100 of margin. A 1% price move against you loses $30, which is 30% of that margin. Your limit depends on the instrument and regulator.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-2xl border border-amber-300/30 bg-white/5 p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-300">Margin Call Level</p><p className="mt-1 text-3xl font-black text-amber-300">80%</p></div>
              <div className="rounded-2xl border border-amber-300/30 bg-white/5 p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-300">Stop-Out Level</p><p className="mt-1 text-3xl font-black text-amber-300">50%</p></div>
            </div>
          </div>
          <p className="mt-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600 shadow-sm">Margin requirements apply to open positions. When account equity reaches the applicable margin levels, positions may be subject to intervention or automatic closure according to the account terms.</p>

          <div className="mt-9">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Risk management tools</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"><span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-lg font-black text-emerald-700">1</span><h3 className="font-bold text-emerald-800">Stop-loss orders</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Ask to close a position at a chosen price. In fast markets it may fill at a worse price.</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"><span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-lg font-black text-emerald-700">2</span><h3 className="font-bold text-emerald-800">Limit orders</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Set the price at which you want to enter or take profit. Execution is not guaranteed.</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"><span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-lg font-black text-emerald-700">3</span><h3 className="font-bold text-emerald-800">Demo account</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Demo account availability depends on your country and account type. Demo results do not predict live results.</p></article>
            </div>
          </div>

          <article className="relative mt-5 overflow-hidden rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 to-white p-5 shadow-md ring-1 ring-emerald-100 sm:p-6">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-emerald-500 to-teal-500" />
            <div className="pl-2 sm:pl-3">
              <h3 className="text-lg font-black tracking-tight text-emerald-950">Negative Balance Protection</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Eligible retail accounts benefit from Negative Balance Protection, which is designed to ensure that losses do not exceed the total funds deposited. Different conditions may apply to professional accounts.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="border-b border-slate-200 py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <article>
            <h2 className="text-2xl font-black tracking-tight">How to open an account</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm font-black text-emerald-700">1</span>
                <p className="text-sm leading-relaxed text-slate-700"><strong>Register:</strong> enter your details and country of residence.</p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm font-black text-emerald-700">2</span>
                <p className="text-sm leading-relaxed text-slate-700"><strong>Verify:</strong> upload proof of identity and address.</p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm font-black text-emerald-700">3</span>
                <p className="text-sm leading-relaxed text-slate-700"><strong>Assessment:</strong> answer questions about your knowledge and experience.</p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm font-black text-emerald-700">4</span>
                <p className="text-sm leading-relaxed text-slate-700"><strong>Fund:</strong> deposit using a method in your own name, only after approval.</p>
              </li>
            </ol>
          </article>
          <article className="relative self-start overflow-hidden rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50/70 p-5 shadow-md ring-1 ring-amber-100 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl sm:p-6">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-amber-400 to-orange-500" />
            <div className="flex items-start gap-3 pl-1">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-lg font-black text-amber-800">!</span>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-amber-950">Before you open an account</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-800">You must be 18 or over, verify your identity and complete an appropriateness assessment. You can lose money quickly. Do not trade with money you cannot afford to lose. We do not promise profits or give trading tips.</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section id="contact" className="border-t border-emerald-100 bg-emerald-50/40 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-center text-2xl font-black tracking-tight sm:text-3xl">Request a callback</h2>
          <BrokerCallbackForm id="broker-callback-form" title="" subtitle="" />
        </div>
      </section>

      <footer className="border-t-2 border-emerald-500/70 bg-[#0b162a] px-0 pb-24 pt-8 text-xs text-slate-300 sm:pb-28 sm:pt-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="flex items-center gap-3 md:col-span-3 md:items-start">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-700 bg-slate-950">
              <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
                <path d="M10 7V29" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11.5 19.5L23.5 28" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M11 18L24.5 9" stroke="#10D494" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M18.5 8.2L25 8.6L24.2 15" stroke="#10D494" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-black tracking-[0.045em] text-white">KENVORA</span>
            </span>
          </div>
          <div className="space-y-2 leading-relaxed md:col-span-6">
            <h2 className="font-extrabold text-white">Important Information</h2>
            <p>CFDs and margined forex are complex instruments and carry a high risk of losing money rapidly due to leverage.</p>
            <p className="text-slate-400">This page is not directed at residents of India or of any country where these services are not authorised. Nothing here constitutes investment advice.</p>
            <p>Email: <a href="mailto:support@kenvoracapital.com" className="font-semibold text-emerald-300 underline decoration-emerald-400/60 underline-offset-2 hover:text-white">support@kenvoracapital.com</a></p>
          </div>
          <div className="space-y-2 text-[11px] font-semibold md:col-span-3 md:justify-self-end">
            <h2 className="text-xs font-extrabold text-white">Legal Documents</h2>
            <Link href="https://global.kenvoracapital.com/privacy-policy" className="block transition hover:text-emerald-300">Privacy Policy</Link>
            <Link href="https://global.kenvoracapital.com/terms-and-conditions" className="block transition hover:text-emerald-300">Terms &amp; Conditions</Link>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-emerald-500 bg-[#0b162a] px-3 py-2.5 text-white shadow-[0_-8px_28px_rgba(15,23,42,0.22)] sm:px-6 sm:py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-extrabold text-emerald-300 sm:text-sm">Request a callback</p>
            <p className="hidden text-xs text-slate-300 sm:block">Forex and CFD trading, with costs and risks stated up front</p>
          </div>
          <a href="#contact" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:from-emerald-400 hover:to-teal-400 hover:shadow-xl active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transform-none motion-reduce:transition-none">Ask for a callback</a>
        </div>
      </div>
    </main>
  );
}
