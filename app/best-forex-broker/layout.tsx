import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Best Forex Broker | kenvoracapital — 0 ECN Spreads & Instant IB Rebates",
  description:
    "Best Forex Broker for Gold scalpers, EA-based trading & Copy Trading providers. kenvoracapital is FSA, CySEC & FSCA registered with 15 years of service, INR payment support, and instant rebate credit upon trade closure.",
  alternates: {
    canonical: "https://forex.kenvoracapital.com",
  },
};

export default function BestForexBrokerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Script
        src="https://link.pandaece.com/js/external-tracking.js"
        data-tracking-id="tk_08c5ab1c2fbe4176b00fceff89056057"
        strategy="afterInteractive"
      />
    </>
  );
}
