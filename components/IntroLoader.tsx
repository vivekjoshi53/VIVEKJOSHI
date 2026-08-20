"use client";

import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"in" | "typing" | "out">("in");

  useEffect(() => {
    // Only show on first visit per session
    if (sessionStorage.getItem("intro_shown")) return;
    sessionStorage.setItem("intro_shown", "1");
    setVisible(true);

    // phase: in → typing (0.4s) → out (2.6s) → hide (3.3s)
    const t1 = setTimeout(() => setPhase("typing"), 400);
    const t2 = setTimeout(() => setPhase("out"), 2800);
    const t3 = setTimeout(() => setVisible(false), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center
        bg-[#F8F7F4] dark:bg-[#0F172A]
        transition-opacity duration-500
        ${phase === "out" ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full bg-[#0F766E]/8 blur-[120px]" />
      </div>

      <div className={`relative flex flex-col items-center gap-8 transition-all duration-500
        ${phase === "in" ? "opacity-0 translate-y-6 scale-95" : "opacity-100 translate-y-0 scale-100"}`}>

        {/* Developer SVG illustration */}
        <div className="relative">
          <svg
            viewBox="0 0 220 180"
            className="w-52 h-44 sm:w-64 sm:h-52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Desk */}
            <rect x="20" y="138" width="180" height="8" rx="4" fill="#E5E7EB" className="dark:fill-[#2a3347]" />
            <rect x="48" y="146" width="10" height="22" rx="3" fill="#D1D5DB" className="dark:fill-[#1e2535]" />
            <rect x="162" y="146" width="10" height="22" rx="3" fill="#D1D5DB" className="dark:fill-[#1e2535]" />

            {/* Laptop base */}
            <rect x="55" y="100" width="110" height="40" rx="5" fill="#D1D5DB" className="dark:fill-[#1e2535]" />
            {/* Laptop hinge */}
            <rect x="55" y="99" width="110" height="4" rx="2" fill="#9CA3AF" className="dark:fill-[#2a3347]" />
            {/* Laptop screen */}
            <rect x="60" y="44" width="100" height="58" rx="5" fill="#1a2030" className="dark:fill-[#0f1117]" />
            <rect x="63" y="47" width="94" height="52" rx="3" fill="#111827" />
            {/* Screen glow */}
            <rect x="63" y="47" width="94" height="52" rx="3" fill="url(#screenGlow)" opacity="0.6" />

            {/* Code lines on screen — animated */}
            <g className={phase === "typing" ? "opacity-100" : "opacity-0"} style={{ transition: "opacity 0.3s" }}>
              <rect x="70" y="55" width="30" height="3" rx="1.5" fill="#14b8a6" style={{ animation: "fadeIn 0.3s 0.1s both" }} />
              <rect x="74" y="62" width="50" height="3" rx="1.5" fill="#94a3b8" style={{ animation: "fadeIn 0.3s 0.25s both" }} />
              <rect x="74" y="69" width="38" height="3" rx="1.5" fill="#94a3b8" style={{ animation: "fadeIn 0.3s 0.4s both" }} />
              <rect x="70" y="76" width="25" height="3" rx="1.5" fill="#14b8a6" style={{ animation: "fadeIn 0.3s 0.55s both" }} />
              <rect x="74" y="83" width="55" height="3" rx="1.5" fill="#94a3b8" style={{ animation: "fadeIn 0.3s 0.7s both" }} />
              {/* Cursor blink */}
              <rect x="131" y="83" width="2" height="3" rx="1" fill="#14b8a6" style={{ animation: "pulse 0.8s ease-in-out infinite" }} />
            </g>

            {/* Chair back */}
            <rect x="88" y="148" width="44" height="4" rx="2" fill="#9CA3AF" className="dark:fill-[#2a3347]" />
            <rect x="100" y="152" width="20" height="14" rx="3" fill="#9CA3AF" className="dark:fill-[#2a3347]" />

            {/* Body */}
            <ellipse cx="110" cy="130" rx="22" ry="14" fill="#0F766E" className="dark:fill-[#14b8a6]" />

            {/* Head */}
            <circle cx="110" cy="86" r="16" fill="#FBBF24" />
            {/* Hair */}
            <ellipse cx="110" cy="72" rx="14" ry="7" fill="#172033" className="dark:fill-[#f0f4f8]" />
            <rect x="96" y="70" width="28" height="6" rx="3" fill="#172033" className="dark:fill-[#f0f4f8]" />
            {/* Eyes */}
            <circle cx="104" cy="86" r="2" fill="#172033" className="dark:fill-[#0f1117]" />
            <circle cx="116" cy="86" r="2" fill="#172033" className="dark:fill-[#0f1117]" />
            {/* Smile */}
            <path d="M105 92 Q110 96 115 92" stroke="#172033" strokeWidth="1.5" strokeLinecap="round" className="dark:stroke-[#0f1117]" />

            {/* Arms typing */}
            <path
              d="M92 120 Q80 128 76 118"
              stroke="#FBBF24" strokeWidth="7" strokeLinecap="round"
              style={{ animation: phase === "typing" ? "armLeft 0.5s ease-in-out infinite alternate" : "none" }}
            />
            <path
              d="M128 120 Q140 128 144 118"
              stroke="#FBBF24" strokeWidth="7" strokeLinecap="round"
              style={{ animation: phase === "typing" ? "armRight 0.5s ease-in-out infinite alternate" : "none" }}
            />

            {/* Coffee cup */}
            <rect x="155" y="122" width="16" height="14" rx="3" fill="#D1D5DB" className="dark:fill-[#2a3347]" />
            <rect x="157" y="120" width="12" height="4" rx="2" fill="#9CA3AF" className="dark:fill-[#1e2535]" />
            <path d="M171 127 Q177 127 177 131 Q177 135 171 135" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Steam */}
            <path d="M161 118 Q163 113 161 108" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"
              style={{ animation: "steam 1.5s ease-in-out infinite" }} />
            <path d="M166 117 Q168 112 166 107" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"
              style={{ animation: "steam 1.5s ease-in-out infinite", animationDelay: "0.4s" }} />

            <defs>
              <radialGradient id="screenGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>

          {/* Floating particles */}
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#0F766E] dark:bg-[#14b8a6] opacity-60"
              style={{
                top: `${20 + i * 12}%`,
                left: `${5 + i * 18}%`,
                animation: `float ${2 + i * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        {/* Name + tagline */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172033] dark:text-[#f0f4f8] tracking-tight">
            <span className="text-[#0F766E] dark:text-[#14b8a6]">Vivek</span> Joshi
          </h1>
          <p className="text-sm text-[#64748B] dark:text-[#94a3b8] font-mono">Frontend Developer · Building experiences</p>
        </div>

        {/* Progress bar */}
        <div className="w-48 sm:w-64 h-0.5 bg-[#E5E7EB] dark:bg-[#2a3347] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0F766E] dark:bg-[#14b8a6] rounded-full"
            style={{
              animation: "loadBar 2.4s cubic-bezier(0.4,0,0.2,1) forwards",
              animationDelay: "0.4s",
              width: "0%",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes loadBar {
          0%   { width: 0%; }
          60%  { width: 75%; }
          85%  { width: 92%; }
          100% { width: 100%; }
        }
        @keyframes armLeft {
          from { d: path("M92 120 Q80 128 76 118"); }
          to   { d: path("M92 120 Q80 124 76 116"); }
        }
        @keyframes armRight {
          from { d: path("M128 120 Q140 128 144 118"); }
          to   { d: path("M128 120 Q140 124 144 116"); }
        }
        @keyframes steam {
          0%, 100% { transform: translateY(0) scaleX(1); opacity: 0.6; }
          50%       { transform: translateY(-4px) scaleX(0.8); opacity: 0.2; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-4px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
