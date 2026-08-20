"use client";

import { useEffect, useRef } from "react";

const services = [
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3" /></svg>, title:"Responsive Website Development", description:"Mobile-first, fully responsive websites that work flawlessly across every device and screen size.", tags:["HTML","CSS","JavaScript"] },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>, title:"React.js Development", description:"Modern, component-based React applications with clean architecture, hooks, state management, and optimal performance.", tags:["React.js","TypeScript","Next.js"] },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>, title:"Landing Page Development", description:"High-converting, visually striking landing pages designed to capture attention and drive action.", tags:["React.js","Tailwind CSS","Animations"] },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>, title:"Business Websites", description:"Professional business websites that build credibility, showcase services, and generate leads.", tags:["Next.js","SEO","Performance"] },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>, title:"Portfolio Websites", description:"Personal portfolio websites that showcase your work with personality — designed to impress recruiters and clients.", tags:["Next.js","Animations","Design"] },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>, title:"Website Redesign", description:"Transform outdated websites into modern, fast, and engaging experiences — keeping what works, elevating everything else.", tags:["UI/UX","React.js","Performance"] },
];

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add("visible"); }, { threshold:0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="relative py-28 overflow-hidden bg-[#F8F7F4] dark:bg-[#0F172A]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#E5E7EB] dark:via-[#334155] to-transparent" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/0 dark:bg-[#8B5CF6]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-widest uppercase text-[#0F766E] dark:text-[#38BDF8]">04 — Services</span>
          <div className="flex-1 h-px bg-[#E5E7EB] dark:bg-[#334155]" />
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-[#172033] dark:text-[#F8FAFC]">
            What I can<br /><span className="text-[#0F766E] dark:text-[#38BDF8]">build for you</span>
          </h2>
          <p className="text-sm max-w-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">From simple landing pages to complex React applications — I bring your digital vision to life.</p>
        </div>

        <div ref={gridRef} className="stagger grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, idx) => (
            <div key={s.title} className="shimmer group relative bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-2xl p-6 hover:border-[#0F766E]/25 dark:hover:border-[#38BDF8]/25 hover:shadow-md dark:hover:shadow-[0_4px_20px_rgba(56,189,248,0.06)] transition-all duration-300 cursor-default">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-[#38BDF8]/10 border border-[#BFDBFE] dark:border-[#38BDF8]/20 flex items-center justify-center text-[#0F766E] dark:text-[#38BDF8] mb-5 group-hover:bg-[#DBEAFE] dark:group-hover:bg-[#38BDF8]/20 transition-colors duration-300">
                {s.icon}
              </div>
              <div className="absolute top-5 right-5 text-xs font-mono text-[#E5E7EB] dark:text-[#334155] group-hover:text-[#38BDF8]/20 transition-colors duration-300">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <h3 className="font-semibold text-base mb-2 leading-tight text-[#172033] dark:text-[#F8FAFC] group-hover:text-[#0F766E] dark:group-hover:text-[#38BDF8] transition-colors duration-200">{s.title}</h3>
              <p className="text-sm leading-relaxed mb-5 text-[#64748B] dark:text-[#94A3B8]">{s.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-[#F8F7F4] dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8] group-hover:border-[#0F766E]/20 dark:group-hover:border-[#38BDF8]/20 transition-colors duration-300">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
