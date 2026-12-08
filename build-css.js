const s = require("@tailwindcss/node");
const A = require("@tailwindcss/oxide");
const fs = require("fs");
const path = require("path");

async function compileTailwind() {
  const customCss = `
:root {
  --primary: #059669;
  --primary-hover: #047857;
  --navy-deep: #0f172a;
  --border-light: #e2e8f0;
}

html {
  scroll-behavior: smooth;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  background-color: #ffffff;
  color: #0f172a;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #059669;
}

/* Animations & Scroll Effects */
@keyframes marquee {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}

@keyframes marquee-reverse {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0%); }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
}

@keyframes candle-pulse {
  0%, 100% { opacity: 0.9; }
  50% { opacity: 1; filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.6)); }
}

@keyframes flight-glide {
  0% { transform: translateX(-8px) translateY(3px) rotate(-4deg); }
  50% { transform: translateX(8px) translateY(-4px) rotate(2deg); }
  100% { transform: translateX(-8px) translateY(3px) rotate(-4deg); }
}

@keyframes flight-route {
  0% { stroke-dashoffset: 48; }
  100% { stroke-dashoffset: 0; }
}

@keyframes icon-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}

@keyframes kenburns-slow {
  0%, 100% { transform: scale(1) translate3d(0, 0, 0); }
  50% { transform: scale(1.06) translate3d(-1%, -1%, 0); }
}

@keyframes chart-draw {
  0% { stroke-dashoffset: 120; }
  50% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: 0; }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 35s linear infinite;
}

.animate-marquee-reverse {
  display: flex;
  width: max-content;
  animation: marquee-reverse 35s linear infinite;
}

.animate-marquee:hover,
.animate-marquee-reverse:hover {
  animation-play-state: paused;
}

.animate-float {
  animation: float-slow 4s ease-in-out infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}

.animate-candle {
  animation: candle-pulse 2s ease-in-out infinite;
}

.animate-flight {
  animation: flight-glide 3.4s ease-in-out infinite;
}

.animate-flight-route {
  stroke-dasharray: 6 6;
  animation: flight-route 2.4s linear infinite;
}

.animate-icon-float {
  animation: icon-float 3s ease-in-out infinite;
}

.animate-kenburns {
  animation: kenburns-slow 12s ease-in-out infinite;
  will-change: transform;
}

.animate-chart-draw {
  stroke-dasharray: 120;
  animation: chart-draw 3.5s ease-in-out infinite;
}

/* Scroll reveal helper classes */
.reveal-hidden {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.reveal-hidden-left {
  opacity: 0;
  transform: translateX(-24px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.reveal-hidden-right {
  opacity: 0;
  transform: translateX(24px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.reveal-hidden-zoom {
  opacity: 0;
  transform: scale(0.95);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.reveal-visible {
  opacity: 1;
  transform: translate(0, 0) scale(1);
}

/* Mobile-tuned animations: tighter slide distance & faster timing */
@media (max-width: 767px) {
  .reveal-hidden {
    transform: translateY(16px);
    transition-duration: 0.5s;
  }
  .reveal-hidden-left {
    transform: translateX(-14px);
    transition-duration: 0.5s;
  }
  .reveal-hidden-right {
    transform: translateX(14px);
    transition-duration: 0.5s;
  }
  .reveal-hidden-zoom {
    transform: scale(0.96);
    transition-duration: 0.5s;
  }
}

/* Clean mobile tap highlight & smooth menu drop */
@keyframes menu-drop {
  0% { opacity: 0; transform: translateY(-8px); }
  100% { opacity: 1; transform: translateY(0); }
}

.animate-menu-drop {
  animation: menu-drop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

a, button {
  -webkit-tap-highlight-color: transparent;
}

@media (prefers-reduced-motion: reduce) {
  .reveal-hidden,
  .reveal-hidden-left,
  .reveal-hidden-right,
  .reveal-hidden-zoom {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .animate-marquee,
  .animate-flight,
  .animate-flight-route,
  .animate-float,
  .animate-icon-float,
  .animate-kenburns,
  .animate-chart-draw {
    animation: none;
  }
}

.hero-light-gradient {
  background: radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.08), transparent 60%),
              radial-gradient(circle at 100% 10%, rgba(14, 165, 233, 0.05), transparent 40%),
              linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
}

.clean-card-shadow {
  box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.03);
}

.form-card-shadow {
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(226, 232, 240, 0.9);
}

.dark-terminal-shadow {
  box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(16, 185, 129, 0.2);
}
`;

  const inputPath = path.join(process.cwd(), "app", "input.css");
  fs.writeFileSync(inputPath, '@import "tailwindcss";\n', "utf8");

  try {
    const compiler = await s.compile('@import "tailwindcss";', {
      from: inputPath,
      base: process.cwd(),
      shouldRewriteUrls: true,
      onDependency: () => {},
    });

    const scanner = new A.Scanner({
      sources: [
        { base: path.join(process.cwd(), "app"), pattern: "**/*.{js,ts,jsx,tsx}", negated: false },
      ],
    });

    const candidates = scanner.scan();
    const generatedTailwind = compiler.build([...candidates]);
    const finalCss = generatedTailwind + "\n\n/* Custom Utilities & Theme */\n" + customCss;

    fs.writeFileSync(path.join(process.cwd(), "app", "globals.css"), finalCss, "utf8");
    console.log(`[Tailwind CSS] Successfully generated app/globals.css (${candidates.length} classes, ${(Buffer.byteLength(finalCss, "utf8") / 1024).toFixed(1)} KB)`);
  } finally {
    if (fs.existsSync(inputPath)) {
      try { fs.unlinkSync(inputPath); } catch {}
    }
  }
}

compileTailwind().catch((err) => {
  console.error("Build CSS error:", err);
  process.exit(1);
});
