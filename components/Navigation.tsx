"use client";

import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { label: "Home",     href: "#home" },
  { label: "About",    href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact",  href: "#contact" },
];

function SunIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function ThemeToggle() {
  const { theme, toggle, mounted } = useTheme();
  const isDark = mounted && theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex items-center gap-2 group"
    >
      <span className={`transition-colors duration-200 ${isDark ? "text-[#38BDF8]" : "text-[#64748B] group-hover:text-[#0F766E]"}`}>
        {mounted ? (isDark ? <SunIcon /> : <MoonIcon />) : <MoonIcon />}
      </span>
      <span className={`relative inline-flex w-11 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${isDark ? "bg-[#38BDF8]" : "bg-[#D1D5DB]"}`}>
        <span className={`absolute top-[3px] w-[18px] h-[18px] bg-white rounded-full shadow transition-all duration-300 ${isDark ? "left-[23px]" : "left-[3px]"}`} />
      </span>
    </button>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active,   setActive]   = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = ["home","about","projects","services","contact"];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    document.getElementById(href.replace("#",""))?.scrollIntoView({ behavior:"smooth", block:"start" });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[#F8F7F4]/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-[#E5E7EB] dark:border-[#334155] shadow-sm"
          : "py-5 bg-transparent"
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

          <button onClick={() => go("#home")} className="font-bold text-lg tracking-tight text-[#172033] dark:text-[#F8FAFC]">
            <span className="text-[#0F766E] dark:text-[#38BDF8]">V</span>ivek
            <span className="text-[#0F766E] dark:text-[#38BDF8]">.</span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, href }) => {
              const id = href.replace("#","");
              const isActive = active === id;
              return (
                <li key={href}>
                  <button onClick={() => go(href)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? "text-[#172033] dark:text-[#F8FAFC]" : "text-[#64748B] dark:text-[#94A3B8] hover:text-[#172033] dark:hover:text-[#F8FAFC]"
                    }`}>
                    {label}
                    {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#0F766E] dark:bg-[#38BDF8]" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a href="mailto:vivekjoshi.53107@gmail.com"
              className="px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 text-white bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#0EA5E9]">
              Hire Me
            </a>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5 p-1.5" aria-label="Toggle menu">
              <span className={`block w-5 h-[1.5px] bg-[#172033] dark:bg-[#F8FAFC] transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
              <span className={`block w-5 h-[1.5px] bg-[#172033] dark:bg-[#F8FAFC] transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-5 h-[1.5px] bg-[#172033] dark:bg-[#F8FAFC] transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-72 bg-white dark:bg-[#1E293B] border-l border-[#E5E7EB] dark:border-[#334155] shadow-xl transition-transform duration-300 flex flex-col pt-24 pb-8 px-6 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ label, href }) => {
              const id = href.replace("#","");
              const isActive = active === id;
              return (
                <li key={href}>
                  <button onClick={() => go(href)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#EFF6FF] dark:bg-[#38BDF8]/10 text-[#0F766E] dark:text-[#38BDF8]"
                        : "text-[#64748B] dark:text-[#94A3B8] hover:text-[#172033] dark:hover:text-[#F8FAFC] hover:bg-[#F8F7F4] dark:hover:bg-[#334155]/40"
                    }`}>
                    {isActive && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0F766E] dark:bg-[#38BDF8] mr-3 mb-0.5" />}
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto">
            <a href="mailto:vivekjoshi.53107@gmail.com" onClick={() => setMenuOpen(false)}
              className="block w-full text-center px-4 py-3 text-sm font-semibold rounded-lg transition-colors duration-200 text-white bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#0EA5E9]">
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
