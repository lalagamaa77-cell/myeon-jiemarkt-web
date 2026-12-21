import React from "react";

interface AppLogoProps {
  appId: string;
  appName: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "w-10 h-10 rounded-[11px]",
  md: "w-12 h-12 rounded-[14px]",
  lg: "w-14 h-14 rounded-[16px]",
};

/**
 * Komponen ikon squircle bergaya aplikasi asli untuk semua katalog myeonjiemarktt.
 */
export function AppLogo({
  appId,
  appName,
  size = "md",
  className = "",
}: AppLogoProps) {
  const sizeClass = SIZE_CLASSES[size];
  const base = `${sizeClass} shrink-0 flex items-center justify-center overflow-hidden shadow-md border border-black/5 select-none ${className}`;

  const renderIcon = (): React.ReactNode => {
    switch (appId) {
      // ================= STREAMING =================
      case "netflix":
        return (
          <div className={`${base} bg-[#111111]`}>
            <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
              <path d="M14 8h6v32h-6z" fill="#b20710" />
              <path d="M28 8h6v32h-6z" fill="#b20710" />
              <path d="M14 8h6l14 32h-6z" fill="#e50914" />
            </svg>
          </div>
        );

      case "disney":
        return (
          <div
            className={`${base} bg-gradient-to-b from-[#042d4a] via-[#064e63] to-[#0a6d7b] text-white`}
          >
            <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
              <path
                d="M11 21c7-11 22-11 27-2"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <text
                x="24"
                y="27"
                textAnchor="middle"
                fill="#fff"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                Disney+
              </text>
              <text
                x="24"
                y="34"
                textAnchor="middle"
                fill="#cffafe"
                fontSize="5.8"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                hotstar
              </text>
            </svg>
          </div>
        );

      case "hbo":
        return (
          <div className={`${base} bg-white border-lavender-200`}>
            <div className="flex flex-col items-center leading-none">
              <span className="font-black text-[12px] tracking-tighter text-black">
                HBO
              </span>
              <span className="font-extrabold text-[8px] tracking-tight text-[#111] -mt-0.5">
                max
              </span>
            </div>
          </div>
        );

      case "prime-video":
        return (
          <div
            className={`${base} bg-gradient-to-b from-[#00a8e1] to-[#007eb9] text-white`}
          >
            <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
              <text
                x="24"
                y="20"
                textAnchor="middle"
                fill="#fff"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                prime
              </text>
              <text
                x="24"
                y="28.5"
                textAnchor="middle"
                fill="#fff"
                fontSize="8.5"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                video
              </text>
              <path
                d="M12 33c7 5 17 5 24 0"
                fill="none"
                stroke="#fff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M33 32l3.8 0.5-1.4 3.4"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "viu":
        return (
          <div className={`${base} bg-[#fbbf24]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="16" fill="none" stroke="#fff" strokeWidth="3.2" />
              <path
                d="M19 16l13 8-13 8z"
                fill="#fff"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "vidio":
        return (
          <div
            className={`${base} bg-gradient-to-br from-[#ff1e56] to-[#d9044d]`}
          >
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M12 16c4 0 5 16 10 16s8-19 13-19c3 0 3 5 0 6"
                fill="none"
                stroke="#fff"
                strokeWidth="5.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "bstation":
        return (
          <div className={`${base} bg-[#21a6f3]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M17 11l6 6M31 11l-6 6"
                stroke="#fff"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <rect x="9" y="17" width="30" height="21" rx="6" fill="#fff" />
              <circle cx="19" cy="26" r="2.2" fill="#21a6f3" />
              <circle cx="29" cy="26" r="2.2" fill="#21a6f3" />
              <path
                d="M20 31.5c1.5 1.8 6.5 1.8 8 0"
                fill="none"
                stroke="#21a6f3"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        );

      case "iqiyi":
        return (
          <div className={`${base} bg-[#00cc4c]`}>
            <span className="font-black text-[12px] tracking-tight text-white">
              iQIYI
            </span>
          </div>
        );

      case "we-tv":
        return (
          <div className={`${base} bg-white border-lavender-200 flex-col`}>
            <svg viewBox="0 0 48 34" className="w-7 h-5" aria-hidden="true">
              <path d="M12 4l26 13-26 13z" fill="#00c48c" />
              <path d="M12 4l13 13-13 13z" fill="#ff9f1a" />
              <path d="M12 4l26 13-13 0z" fill="#38bdf8" />
            </svg>
            <span className="font-extrabold text-[8px] text-[#0f172a] leading-none mt-0.5">
              WeTV
            </span>
          </div>
        );

      case "loklok":
        return (
          <div
            className={`${base} bg-gradient-to-br from-[#7c3aed] via-[#a855f7] to-[#ec4899]`}
          >
            <span className="font-black text-[8.5px] tracking-tighter text-white">
              LOKLOK
            </span>
          </div>
        );

      case "youku":
        return (
          <div className={`${base} bg-white border-lavender-200 flex-col`}>
            <svg viewBox="0 0 48 32" className="w-7 h-5" aria-hidden="true">
              <path
                d="M15 8l18 8-18 8"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 8l10 12"
                fill="none"
                stroke="#ff3d71"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="33" cy="16" r="3.4" fill="#fbbf24" />
            </svg>
            <span className="font-extrabold text-[7.5px] text-[#0284c7] leading-none">
              YOUKU
            </span>
          </div>
        );

      case "rcti":
        return (
          <div className={`${base} bg-[#111827] flex-col`}>
            <span className="font-black text-[11px] text-[#ef4444] leading-none">
              RCTI
            </span>
            <span className="font-bold text-[7px] text-[#38bdf8] leading-none mt-0.5">
              PLUS+
            </span>
          </div>
        );

      case "gagaoolala":
        return (
          <div
            className={`${base} bg-gradient-to-tr from-[#ec4899] via-[#a855f7] to-[#3b82f6]`}
          >
            <span className="font-black text-[9px] text-white leading-tight text-center">
              GaGa
            </span>
          </div>
        );

      case "mango-tv":
        return (
          <div className={`${base} bg-gradient-to-b from-[#ff8c00] to-[#ff5500]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M14 31V18c0-3 4-4 6-1l4 6 4-6c2-3 6-2 6 1v13"
                fill="none"
                stroke="#fff"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "viki":
        return (
          <div
            className={`${base} bg-gradient-to-b from-[#1aa9ff] to-[#0074e4] flex-col text-white`}
          >
            <span className="font-black text-[12px] leading-none tracking-tight">
              VIKI
            </span>
            <span className="font-semibold text-[6.5px] opacity-90 leading-none mt-0.5">
              Rakuten
            </span>
          </div>
        );

      case "drakor-id":
        return (
          <div className={`${base} bg-[#0f172a] flex-col`}>
            <svg viewBox="0 0 48 32" className="w-7 h-5" aria-hidden="true">
              <path d="M16 5l20 11-20 11z" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinejoin="round" />
            </svg>
            <span className="font-bold text-[6px] text-sky-300 leading-none">
              DRAKOR.ID
            </span>
          </div>
        );

      case "crunchyroll":
        return (
          <div className={`${base} bg-white border-orange-100`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="23" cy="24" r="15" fill="#f47521" />
              <circle cx="26" cy="25" r="10.5" fill="#fff" />
              <circle cx="28" cy="26" r="7" fill="#f47521" />
              <circle cx="31" cy="23" r="2.2" fill="#fff" />
            </svg>
          </div>
        );

      case "dramaboz":
        return (
          <div className={`${base} bg-gradient-to-br from-[#9333ea] to-[#ec4899] flex-col text-white`}>
            <span className="font-black text-[8px] leading-none">DRAMA</span>
            <span className="font-black text-[9px] text-amber-200 leading-none">
              BOZ
            </span>
          </div>
        );

      case "catchplay":
        return (
          <div className={`${base} bg-gradient-to-br from-[#f43f5e] to-[#ea580c] text-white`}>
            <span className="font-black text-[10px] tracking-tight">CP+</span>
          </div>
        );

      case "dramabox":
        return (
          <div className={`${base} bg-gradient-to-tr from-[#ff2e63] to-[#ff6b8b]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <rect x="11" y="12" width="26" height="24" rx="6" fill="#fff" />
              <path d="M21 18l10 6-10 6z" fill="#ff2e63" />
            </svg>
          </div>
        );

      case "melolo":
        return (
          <div className={`${base} bg-[#111111] flex-col leading-none`}>
            <span className="font-black text-[9px] text-[#facc15]">ME</span>
            <span className="font-black text-[9px] text-[#facc15]">LOLO</span>
          </div>
        );

      case "dramawave":
        return (
          <div className={`${base} bg-gradient-to-b from-[#0f172a] to-[#1e3a8a]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M10 26c4-8 8 8 12 0s8 8 12 0 4-4 4-4"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M10 33c4-6 8 6 12 0s8 6 12 0"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        );

      case "reelshort":
        return (
          <div className={`${base} bg-[#e11d48] text-white`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="14" fill="none" stroke="#fff" strokeWidth="3.5" />
              <path d="M20 18l11 6-11 6z" fill="#fff" />
            </svg>
          </div>
        );

      case "shortmax":
        return (
          <div className={`${base} bg-[#111111]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M12 15l12 20 12-20"
                fill="none"
                stroke="#facc15"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M24 14l4 8-8 0z" fill="#fff" />
            </svg>
          </div>
        );

      case "netshort":
        return (
          <div className={`${base} bg-[#09090b] flex-col`}>
            <span className="font-black text-[11px] text-[#ff4d4f] leading-none">
              NS
            </span>
            <span className="font-bold text-[6.5px] text-white/80 leading-none mt-0.5">
              SHORT
            </span>
          </div>
        );

      case "pine-drama":
        return (
          <div className={`${base} bg-gradient-to-br from-[#16a34a] to-[#0d9488]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path d="M24 9l-5 7h10z" fill="#bef264" />
              <ellipse cx="24" cy="28" rx="9" ry="11" fill="#facc15" />
              <path d="M19 24l10 8M29 24l-10 8" stroke="#ca8a04" strokeWidth="2" />
            </svg>
          </div>
        );

      // ================= DESAIN / EDIT =================
      case "canva":
        return (
          <div
            className={`${base} bg-gradient-to-br from-[#00c4cc] via-[#3b82f6] to-[#7d2ae8]`}
          >
            <span
              className="font-bold italic text-[13px] text-white tracking-tight"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Canva
            </span>
          </div>
        );

      case "capcut":
        return (
          <div className={`${base} bg-white border-slate-200`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M9 17l22 10-22 10M39 14L17 24l22 10"
                fill="none"
                stroke="#0a0a0a"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "meitu":
        return (
          <div
            className={`${base} bg-gradient-to-br from-[#ff176b] to-[#e91e63]`}
          >
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="15" fill="none" stroke="#fff" strokeWidth="2.8" />
              <path
                d="M15 29v-9l4 4 4-4v9M27 20h7M30.5 20v9"
                fill="none"
                stroke="#fff"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "dazzcam-ios":
        return (
          <div className={`${base} bg-[#18181b]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <rect x="8" y="13" width="32" height="24" rx="6" fill="#27272a" stroke="#fff" strokeWidth="2" />
              <circle cx="24" cy="25" r="7.5" fill="#09090b" stroke="#e4e4e7" strokeWidth="2.2" />
              <circle cx="24" cy="25" r="3" fill="#60a5fa" />
              <circle cx="34" cy="18" r="1.8" fill="#fbbf24" />
            </svg>
          </div>
        );

      case "camscanner":
        return (
          <div
            className={`${base} bg-gradient-to-b from-[#1e293b] to-[#0d9488] text-white`}
          >
            <span className="font-black text-[16px] tracking-tighter">CS</span>
          </div>
        );

      case "alight-motion":
        return (
          <div className={`${base} bg-[#0e1b2a]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="14" fill="none" stroke="#22d3ee" strokeWidth="3.5" opacity="0.5" />
              <path
                d="M24 10c8 2 14 10 10 18-3 6-11 8-17 4"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="24" cy="24" r="4" fill="#a7f3d0" />
            </svg>
          </div>
        );

      case "beauty-plus":
        return (
          <div className={`${base} bg-gradient-to-br from-[#ff5e99] to-[#ff2a78] text-white`}>
            <span className="font-black text-[14px] tracking-tight">B+</span>
          </div>
        );

      case "picsart":
        return (
          <div
            className={`${base} bg-gradient-to-br from-[#00d4ff] via-[#7c3aed] to-[#ff2ca3]`}
          >
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M19 36V14h8a7 7 0 010 14h-8"
                fill="none"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "lightroom":
        return (
          <div className={`${base} bg-[#001e36] border border-[#31a8ff]/40`}>
            <span className="font-bold text-[17px] text-[#31a8ff] tracking-tight">
              Lr
            </span>
          </div>
        );

      case "ibis-paint":
        return (
          <div className={`${base} bg-[#0ea5e9] flex-col`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="15" fill="#fff" />
              <path d="M18 32c2-9 9-14 14-16-2 7-7 13-14 16z" fill="#0ea5e9" />
              <circle cx="22" cy="18" r="2.2" fill="#0284c7" />
            </svg>
          </div>
        );

      case "remini":
        return (
          <div className={`${base} bg-[#b91c1c] text-white`}>
            <span
              className="font-bold text-[11px] tracking-tight"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Remini
            </span>
          </div>
        );

      case "vsco":
        return (
          <div className={`${base} bg-[#18181b]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="14" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 2.5" />
              <circle cx="24" cy="24" r="7" fill="none" stroke="#fff" strokeWidth="2.2" />
            </svg>
          </div>
        );

      case "wink":
        return (
          <div className={`${base} bg-[#111111]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="17" cy="21" r="2.6" fill="#fff" />
              <path d="M27 21h7" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
              <path
                d="M15 29c4 5 14 5 18-1"
                fill="none"
                stroke="#fff"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <path d="M35 12l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#f472b6" />
            </svg>
          </div>
        );

      // ================= MUSIC =================
      case "youtube":
        return (
          <div className={`${base} bg-white border-slate-200`}>
            <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
              <rect x="6" y="13" width="36" height="22" rx="7" fill="#ff0000" />
              <path d="M20 18.5l11 5.5-11 5.5z" fill="#fff" />
            </svg>
          </div>
        );

      case "spotify-replace":
      case "spotify-legal":
        return (
          <div className={`${base} bg-[#0b0b0b] relative`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="16" fill="#1db954" />
              <path
                d="M14 19c7-2 15-1 21 2.2M15.5 25c6-1.6 12.5-.8 17.5 1.8M17 30.8c4.8-1.1 10-.5 14 1.5"
                fill="none"
                stroke="#0b0b0b"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            {appId === "spotify-legal" && (
              <span className="absolute -bottom-0.5 right-0.5 text-[7px] font-black bg-white text-emerald-700 px-1 rounded">
                L
              </span>
            )}
          </div>
        );

      // ================= AI =================
      case "chatgpt-go":
      case "chatgpt-plus":
        return (
          <div className={`${base} bg-white border-slate-200 relative`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="6" fill="none" stroke="#111" strokeWidth="2.8" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="24"
                  cy="14"
                  rx="6"
                  ry="9"
                  fill="none"
                  stroke="#111"
                  strokeWidth="2.6"
                  transform={`rotate(${deg} 24 24)`}
                />
              ))}
            </svg>
            {appId === "chatgpt-plus" && (
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 text-white text-[9px] font-black flex items-center justify-center leading-none">
                +
              </span>
            )}
          </div>
        );

      case "claude":
        return (
          <div className={`${base} bg-white border-orange-100 flex-col`}>
            <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                (deg) => (
                  <line
                    key={deg}
                    x1="24"
                    y1="24"
                    x2="24"
                    y2="8"
                    stroke="#d97757"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    transform={`rotate(${deg} 24 24)`}
                  />
                )
              )}
            </svg>
            <span className="text-[6.5px] font-bold text-[#78350f] leading-none -mt-0.5">
              Claude
            </span>
          </div>
        );

      case "gamma-ai":
        return (
          <div className={`${base} bg-gradient-to-br from-[#4f46e5] via-[#9333ea] to-[#ec4899] text-white`}>
            <span className="font-black text-[18px] leading-none">γ</span>
          </div>
        );

      case "elicite-ai":
        return (
          <div className={`${base} bg-[#111827] text-white`}>
            <span className="font-black text-[18px] tracking-tighter">E</span>
          </div>
        );

      case "humata-ai":
        return (
          <div className={`${base} bg-[#312e81] text-white`}>
            <span className="font-black text-[16px]">H</span>
          </div>
        );

      case "perplexity":
        return (
          <div className={`${base} bg-[#0f172a]`}>
            <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
              <path
                d="M24 9v30M13 15l11 9 11-9M13 33l11-9 11 9M13 15v18M35 15v18"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      // ================= SEMINAR =================
      case "zoom":
        return (
          <div className={`${base} bg-[#2d8cff] text-white`}>
            <span className="font-extrabold text-[11px] tracking-tight">
              zoom
            </span>
          </div>
        );

      // ================= STUDENT =================
      case "microsoft-365":
        return (
          <div className={`${base} bg-white border-lavender-200 flex-col`}>
            <svg viewBox="0 0 48 34" className="w-7 h-5" aria-hidden="true">
              <path d="M12 24l12-18 12 18-12 6z" fill="#2563eb" />
              <path d="M24 6l12 18-12 6z" fill="#7c3aed" />
              <path d="M12 24l12-6 12 6-12 6z" fill="#38bdf8" />
            </svg>
            <span className="font-black text-[7px] text-[#1e3a8a] leading-none mt-0.5">
              M365
            </span>
          </div>
        );

      case "gemini":
        return (
          <div className={`${base} bg-white border-lavender-200`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <defs>
                <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4285f4" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
              <path
                d="M24 5c0 11 8 19 19 19-11 0-19 8-19 19 0-11-8-19-19-19 11 0 19-8 19-19z"
                fill="url(#gemGrad)"
              />
            </svg>
          </div>
        );

      case "grammarly":
        return (
          <div className={`${base} bg-white border-emerald-100`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="16" fill="#027e6f" />
              <path
                d="M31 19a9 9 0 10.5 9H24"
                fill="none"
                stroke="#fff"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "scribd":
        return (
          <div className={`${base} bg-[#1e7b57]`}>
            <span className="font-black text-[15px] text-white tracking-tight">
              [S]
            </span>
          </div>
        );

      case "deepl-pro":
        return (
          <div className={`${base} bg-[#0f2b46] text-white`}>
            <span className="font-black text-[12px] tracking-tight">
              DeepL
            </span>
          </div>
        );

      case "quillbot":
        return (
          <div className={`${base} bg-[#15803d]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="24" cy="24" r="14" fill="#fff" />
              <path
                d="M19 30c3-9 9-12 13-13-1 7-6 12-13 13z"
                fill="#16a34a"
              />
            </svg>
          </div>
        );

      case "goodnotes-ios":
        return (
          <div className={`${base} bg-[#fef08a] border border-amber-200 flex-col`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <rect x="11" y="10" width="26" height="28" rx="5" fill="#fff" stroke="#eab308" strokeWidth="2.5" />
              <path d="M17 19h14M17 25h14M17 31h9" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        );

      case "duolingo-super":
        return (
          <div className={`${base} bg-[#58cc02]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <circle cx="17" cy="22" r="6.5" fill="#fff" />
              <circle cx="31" cy="22" r="6.5" fill="#fff" />
              <circle cx="18" cy="22" r="3" fill="#1f2937" />
              <circle cx="30" cy="22" r="3" fill="#1f2937" />
              <path d="M21 28l3 4 3-4z" fill="#fbbf24" />
            </svg>
          </div>
        );

      case "wps-office":
        return (
          <div className={`${base} bg-[#ef4444]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M11 16l6 17 7-11 7 11 6-17"
                fill="none"
                stroke="#fff"
                strokeWidth="4.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "ilovepdf":
        return (
          <div className={`${base} bg-white border-2 border-[#111827] flex-col leading-none`}>
            <span className="font-black text-[9px] text-[#111827]">
              I <span className="text-[#ef4444]">♥</span>
            </span>
            <span className="font-black text-[9.5px] text-[#111827] mt-0.5">
              PDF
            </span>
          </div>
        );

      case "kilonotes":
        return (
          <div className={`${base} bg-gradient-to-br from-[#c084fc] to-[#f472b6] text-white`}>
            <span className="font-black text-[16px]">K</span>
          </div>
        );

      case "wattpad":
        return (
          <div className={`${base} bg-[#ff6122]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M10 17c3 0 4 15 8 15s5-12 6-12 2 12 6 12 5-15 8-15"
                fill="none"
                stroke="#fff"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      // ================= LAINNYA =================
      case "get-contact":
        return (
          <div className={`${base} bg-[#0ea5e9]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M12 13h24a4 4 0 014 4v14a4 4 0 01-4 4H22l-7 5v-5h-3a4 4 0 01-4-4V17a4 4 0 014-4z"
                fill="#fff"
              />
              <path
                d="M20 20c1 4 4 7 8 8l2-2-3-2-1 1c-2-1-3-2-4-4l1-1-2-3z"
                fill="#0ea5e9"
              />
            </svg>
          </div>
        );

      case "hma-vpn":
        return (
          <div className={`${base} bg-[#facc15] text-[#111827]`}>
            <span className="font-black text-[10px]">HMA</span>
          </div>
        );

      case "express-vpn":
        return (
          <div className={`${base} bg-[#da3940]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M14 33L24 11l10 22M19 25h10"
                fill="none"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      case "surfshark-vpn":
        return (
          <div className={`${base} bg-[#178a9e]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M14 32c2-12 10-20 22-19-4 8-8 15-22 19z"
                fill="#fff"
              />
            </svg>
          </div>
        );

      case "windscribe-vpn":
        return (
          <div className={`${base} bg-[#1e40af]`}>
            <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
              <path
                d="M12 16l6 17 6-12 6 12 6-17"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );

      default:
        return (
          <div className={`${base} bg-gradient-to-br from-lavender-500 to-berry-500 text-white font-display font-bold text-sm`}>
            {appName.slice(0, 2).toUpperCase()}
          </div>
        );
    }
  };

  return <>{renderIcon()}</>;
}
