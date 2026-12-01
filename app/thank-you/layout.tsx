import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You | kenvoracapital — Specialist Callback Confirmed",
  description:
    "Your enquiry with kenvoracapital has been received. Your Personalised Customer Manager will contact you shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
