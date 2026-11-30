import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://traderstrustedacademy.com"),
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
    "Institutional Trading Desk",
  ],
  authors: [{ name: "Bharat Sharma" }],
  creator: "Traders Trusted Academy",
  publisher: "Traders Trusted Academy",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Traders Trusted Academy | Forex, Stock Market & Options Trading Training",
    description:
      "Mentor-led market education by Bharat Sharma (NISM-Qualified Trader). Live chart analysis, SMC liquidity frameworks, and strict risk discipline.",
    type: "website",
    locale: "en_IN",
    siteName: "Traders Trusted Academy",
    images: [
      {
        url: "/offline-classroom.jpg",
        width: 1200,
        height: 630,
        alt: "Traders Trusted Academy Trading Masterclass",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Traders Trusted Academy | Forex, Stock Market & Options Training",
    description:
      "Mentor-led market education by Bharat Sharma (NISM-Qualified Trader). Practical live chart analysis and risk discipline.",
    images: ["/offline-classroom.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#059669",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://traderstrustedacademy.com/#organization",
        name: "Traders Trusted Academy",
        description:
          "Financial market training institute founded by Bharat Sharma specializing in Forex, Stock Market, Options, and Gold technical education.",
        founder: {
          "@type": "Person",
          name: "Bharat Sharma",
          jobTitle: "Founder & Senior Market Mentor",
          description: "Active trader and NISM-Qualified financial market educator.",
        },
        offers: {
          "@type": "Offer",
          category: "Financial Market Education",
          description: "Offline Classroom, Live Online & Self-Paced Recorded Trading Modules",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "500",
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "Course",
        name: "Forex Trading Masterclass & SMC Frameworks",
        description: "Comprehensive institutional currency trading, market structure, and liquidity sweep strategies.",
        provider: {
          "@type": "EducationalOrganization",
          name: "Traders Trusted Academy",
        },
      },
    ],
  };

  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900 antialiased selection:bg-emerald-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

