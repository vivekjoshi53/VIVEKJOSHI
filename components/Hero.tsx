"use client";

import { useEffect, useState } from "react";

const techPills = ["React.js","Next.js","TypeScript","Tailwind CSS","Node.js"];

const floatingCards = [
  { icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#61dafb]"><circle cx="12" cy="12" r="2.5"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" opacity="0.3"/></svg>, label:"React.js", delay:"0s", pos:"top-16 right-4 md:top-24 md:right-8" },
  { icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#F8FAFC] dark:text-[#F8FAFC]"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 01-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 00-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 00-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 01-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 01-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 01.174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 004.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 002.466-2.163 11.944 11.944 0 002.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 00-2.499-.523A33.119 33.119 0 0011.573 0z"/></svg>, label:"Next.js", delay:"1.5s", pos:"bottom-32 right-2 md:bottom-40 md:right-12" },
  { icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#3178c6]"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg>, label:"TypeScript", delay:"3s", pos:"top-32 left-4 md:top-48 md:left-8" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const roles = ["Frontend Developer","React Developer","UI Engineer","MCA Student"];
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const role = roles[currentRole];
    const speed = isDeleting ? 40 : 80;
    const t = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < role.length) setDisplayText(role.slice(0, displayText.length + 1));
        else setTimeout(() => setIsDeleting(true), 1800);
      } else {
        if (displayText.length > 0) setDisplayText(role.slice(0, displayText.length - 1));
        else { setIsDeleting(false); setCurrentRole(p => (p + 1) % roles.length); }
      }
    }, speed);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, currentRole]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#F8F7F4] dark:bg-[#0F172A]">
      {/* Dot grid */}
      <div className="absolute inset-0 opacity-25 dark:opacity-[0.06]"
        style={{ backgroundImage:"radial-gradient(circle,#94A3B8 1px,transparent 1px)", backgroundSize:"28px 28px" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F8F7F4]/70 dark:from-[#0F172A]/70 via-transparent to-[#F8F7F4]/80 dark:to-[#0F172A]/80 pointer-events-none" />

      {/* Dual glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#38BDF8]/0 dark:bg-[#38BDF8]/6 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[#8B5CF6]/0 dark:bg-[#8B5CF6]/6 blur-[100px] pointer-events-none" />

      {/* Floating tech cards */}
      {mounted && floatingCards.map((card, i) => (
        <div key={i}
          className={`absolute ${card.pos} hidden sm:flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-lg text-xs shadow-md`}
          style={{ animation:`float ${6+i*1.5}s ease-in-out infinite`, animationDelay:card.delay }}>
          {card.icon}
          <span className="font-medium text-[#172033] dark:text-[#F8FAFC]">{card.label}</span>
        </div>
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-full text-xs text-[#64748B] dark:text-[#94A3B8] mb-8 shadow-sm transition-all duration-700 ${mounted?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] dark:bg-[#38BDF8] animate-pulse" />
            Frontend Developer • MCA Student
          </div>

          {/* Headline */}
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6 text-[#172033] dark:text-[#F8FAFC] transition-all duration-700 delay-150 ${mounted?"opacity-100 translate-y-0":"opacity-0 translate-y-6"}`}>
            I build modern websites
            <br />
            <span className="text-[#0F766E] dark:text-[#38BDF8]">that turn ideas into</span>
            <br />
            digital experiences.
          </h1>

          {/* Typewriter */}
          <div className={`flex items-center gap-2 justify-center lg:justify-start mb-6 transition-all duration-700 delay-200 ${mounted?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`}>
            <span className="text-sm font-mono text-[#94A3B8]">&gt;</span>
            <span className="text-sm font-mono text-[#0F766E] dark:text-[#38BDF8]">
              {displayText}
              <span className="inline-block w-0.5 h-4 bg-[#0F766E] dark:bg-[#38BDF8] ml-0.5 animate-pulse" />
            </span>
          </div>

          {/* Description */}
          <p className={`text-[#64748B] dark:text-[#94A3B8] text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10 transition-all duration-700 delay-300 ${mounted?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`}>
            I create responsive, modern, user-focused websites and web applications — from landing pages to full-stack experiences — with clean code and thoughtful design.
          </p>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10 transition-all duration-700 delay-[400ms] ${mounted?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`}>
            <button onClick={() => scrollTo("projects")}
              className="group px-6 py-3 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-200 text-white bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#0EA5E9]">
              View My Work
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </button>
            <button onClick={() => scrollTo("contact")}
              className="px-6 py-3 text-sm font-medium rounded-lg border shadow-sm transition-all duration-200 bg-white dark:bg-[#1E293B] text-[#172033] dark:text-[#F8FAFC] border-[#E5E7EB] dark:border-[#334155] hover:border-[#0F766E]/50 dark:hover:border-[#38BDF8]/50 hover:text-[#0F766E] dark:hover:text-[#38BDF8]">
              Let&apos;s Work Together
            </button>
          </div>

          {/* Tech pills */}
          <div className={`flex flex-wrap gap-2 justify-center lg:justify-start transition-all duration-700 delay-500 ${mounted?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`}>
            {techPills.map((tech) => (
              <span key={tech} className="px-3 py-1 text-xs font-mono rounded-md shadow-sm bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8]">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className={`flex-shrink-0 transition-all duration-700 delay-200 ${mounted?"opacity-100 scale-100":"opacity-0 scale-95"}`}>
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full border border-[#0F766E]/20 dark:border-[#38BDF8]/20" style={{ animation:"spin 20s linear infinite" }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0F766E] dark:bg-[#38BDF8]" />
            </div>
            <div className="absolute inset-6 rounded-full border border-[#E5E7EB] dark:border-[#334155]" style={{ animation:"spin 15s linear infinite reverse" }}>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            </div>
            <div className="absolute inset-12 rounded-full bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] shadow-sm flex items-center justify-center">
              <div className="text-center p-4">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-[#EFF6FF] dark:bg-[#38BDF8]/10 border border-[#BFDBFE] dark:border-[#38BDF8]/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" className="stroke-[#0F766E] dark:stroke-[#38BDF8]"/>
                  </svg>
                </div>
                <p className="text-xs font-mono font-bold text-[#0F766E] dark:text-[#38BDF8]">VJ</p>
                <p className="text-[9px] font-mono mt-0.5 text-[#94A3B8]">dev.portfolio</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl px-3 py-2 text-center shadow-md" style={{ animation:"float 5s ease-in-out infinite" }}>
              <div className="font-bold text-lg leading-none text-[#0F766E] dark:text-[#38BDF8]">3+</div>
              <div className="text-[9px] mt-0.5 font-medium text-[#94A3B8]">Projects</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl px-3 py-2 text-center shadow-md" style={{ animation:"float 6s ease-in-out infinite", animationDelay:"1s" }}>
              <div className="font-bold text-lg leading-none text-[#8B5CF6]">9+</div>
              <div className="text-[9px] mt-0.5 font-medium text-[#94A3B8]">Tech Stack</div>
            </div>
            <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl px-3 py-2 text-center shadow-md" style={{ animation:"float 7s ease-in-out infinite", animationDelay:"2s" }}>
              <div className="text-emerald-500 font-bold text-sm leading-none">●</div>
              <div className="text-[9px] mt-0.5 font-medium text-[#94A3B8]">Available</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs font-mono tracking-widest text-[#94A3B8]">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#94A3B8] to-transparent" />
      </div>
    </section>
  );
}
