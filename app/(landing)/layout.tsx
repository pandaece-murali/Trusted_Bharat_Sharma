import Script from "next/script";

export default function LandingLayout({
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
