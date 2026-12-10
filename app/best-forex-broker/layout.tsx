import type { Metadata } from "next";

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
  return <>{children}</>;
}
