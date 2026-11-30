import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Traders Trusted Academy | Structured Forex, Stock Market & Options Trading Training",
  description:
    "Mentor-led market education for beginners and self-taught learners by Bharat Sharma (NISM-Qualified Trader). Practical live chart analysis, risk management, and structured trading frameworks. No tips, no signals, 100% pure education.",
  keywords: [
    "Forex Trading Course",
    "Stock Market Training",
    "Options Trading Classes",
    "Gold Trading Course",
    "Smart Money Concepts SMC",
    "Traders Trusted Academy",
    "Bharat Sharma Trader",
    "NISM Certified Trading Course",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900 antialiased selection:bg-emerald-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
