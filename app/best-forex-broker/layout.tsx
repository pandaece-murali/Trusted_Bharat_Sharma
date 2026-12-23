import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forex and CFD Trading | Kenvora Capital",
  description:
    "Forex and CFD trading information, account costs, leverage risks, risk management tools, and callback request form.",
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
