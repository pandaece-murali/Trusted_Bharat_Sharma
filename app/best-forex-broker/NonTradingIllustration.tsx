type IllustrationVariant = "global" | "platforms" | "costs" | "protection";

export default function NonTradingIllustration({ variant }: { variant: IllustrationVariant }) {
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${variant}-background`} x1="54" y1="32" x2="546" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ECFDF5" />
          <stop offset="1" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id={`${variant}-accent`} x1="155" y1="103" x2="450" y2="352" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#0F766E" />
        </linearGradient>
        <filter id={`${variant}-shadow`} x="72" y="48" width="456" height="340" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#0F172A" floodOpacity="0.12" />
        </filter>
      </defs>
      <rect width="600" height="420" rx="28" fill={`url(#${variant}-background)`} />
      <circle cx="78" cy="80" r="32" fill="#fff" fillOpacity="0.48" />
      <circle cx="530" cy="326" r="54" fill="#fff" fillOpacity="0.4" />
      <path d="M30 348C126 321 176 376 270 347S426 306 570 344" stroke="#94A3B8" strokeOpacity="0.24" strokeWidth="2" />

      {variant === "global" && (
        <g className="animate-float" filter={`url(#${variant}-shadow)`}>
          <circle cx="304" cy="208" r="126" fill="#fff" />
          <circle cx="304" cy="208" r="102" fill="#ECFDF5" stroke="#0F766E" strokeWidth="4" />
          <path d="M202 208h204M304 106c31 29 47 63 47 102s-16 73-47 102M304 106c-31 29-47 63-47 102s16 73 47 102M220 157c51 22 117 22 168 0M220 259c51-22 117-22 168 0" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
          <circle cx="188" cy="133" r="10" fill="#10B981" />
          <circle cx="422" cy="143" r="8" fill="#38BDF8" />
          <circle cx="427" cy="282" r="11" fill="#0F766E" />
          <path d="m196 137 47 29M414 149l-41 28M418 275l-43-26" stroke="#0F766E" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="6 8" />
        </g>
      )}

      {variant === "platforms" && (
        <g filter={`url(#${variant}-shadow)`}>
          <rect x="112" y="92" width="340" height="232" rx="22" fill="#fff" />
          <rect x="112" y="92" width="340" height="42" rx="22" fill="#0B162A" />
          <path d="M112 114a22 22 0 0 1 22-22h296a22 22 0 0 1 22 22v20H112v-20Z" fill="#0B162A" />
          <circle cx="140" cy="113" r="5" fill="#34D399" />
          <circle cx="158" cy="113" r="5" fill="#94A3B8" />
          <circle cx="176" cy="113" r="5" fill="#94A3B8" />
          <rect x="140" y="157" width="126" height="133" rx="14" fill="#ECFDF5" />
          <rect x="285" y="157" width="139" height="58" rx="14" fill="#F1F5F9" />
          <rect x="285" y="230" width="139" height="60" rx="14" fill="#E0F2FE" />
          <rect x="159" y="177" width="86" height="9" rx="4.5" fill="#10B981" />
          <rect x="159" y="198" width="65" height="7" rx="3.5" fill="#94A3B8" />
          <rect x="159" y="215" width="76" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="159" y="250" width="50" height="23" rx="11.5" fill={`url(#${variant}-accent)`} />
          <rect x="305" y="177" width="74" height="8" rx="4" fill="#0F766E" />
          <rect x="305" y="193" width="96" height="6" rx="3" fill="#CBD5E1" />
          <rect x="305" y="250" width="91" height="8" rx="4" fill="#0F766E" />
          <rect x="305" y="267" width="72" height="6" rx="3" fill="#CBD5E1" />
        </g>
      )}

      {variant === "costs" && (
        <g filter={`url(#${variant}-shadow)`}>
          <rect x="164" y="76" width="260" height="270" rx="24" fill="#fff" />
          <rect x="199" y="112" width="190" height="14" rx="7" fill="#0B162A" />
          <rect x="199" y="151" width="202" height="54" rx="13" fill="#ECFDF5" />
          <rect x="199" y="221" width="202" height="54" rx="13" fill="#F1F5F9" />
          <rect x="199" y="291" width="202" height="24" rx="12" fill={`url(#${variant}-accent)`} />
          <circle cx="225" cy="178" r="13" fill="#10B981" />
          <path d="M220 178h10M225 173v10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="250" y="169" width="112" height="7" rx="3.5" fill="#0F766E" />
          <rect x="250" y="184" width="81" height="6" rx="3" fill="#94A3B8" />
          <circle cx="225" cy="248" r="13" fill="#38BDF8" />
          <path d="M220 248h10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="250" y="239" width="112" height="7" rx="3.5" fill="#334155" />
          <rect x="250" y="254" width="81" height="6" rx="3" fill="#94A3B8" />
        </g>
      )}

      {variant === "protection" && (
        <g filter={`url(#${variant}-shadow)`}>
          <circle cx="300" cy="211" r="134" fill="#fff" />
          <path d="M300 108 397 145v74c0 71-41 112-97 140-56-28-97-69-97-140v-74l97-37Z" fill={`url(#${variant}-accent)`} />
          <path d="M300 135 373 163v56c0 52-28 85-73 110-45-25-73-58-73-110v-56l73-28Z" fill="#fff" fillOpacity="0.12" stroke="#fff" strokeOpacity="0.85" strokeWidth="3" />
          <path d="m264 211 25 25 52-57" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="167" cy="144" r="12" fill="#38BDF8" />
          <circle cx="435" cy="286" r="10" fill="#34D399" />
        </g>
      )}
    </svg>
  );
}
