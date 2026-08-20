"use client";

import { useEffect, useRef } from "react";

const reasons = [
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3" /></svg>, title:"Responsive & Mobile-First", body:"Every project is built mobile-first. Your website will look and perform perfectly across all screen sizes." },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>, title:"Clean, Maintainable Code", body:"Structured, readable code with consistent naming and sensible architecture — easy to extend and hand off." },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" /></svg>, title:"Modern UI/UX", body:"Typography, spacing, visual hierarchy, and interactions — all intentional. The result feels designed, not assembled." },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>, title:"Fast-Loading Websites", body:"Optimized assets, minimized renders, and best practices so your site loads fast and ranks well in search." },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" /></svg>, title:"Client-Focused Communication", body:"Clear timelines, regular updates, and an open feedback loop — no surprises, just steady progress." },
  { icon:<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>, title:"Attention to Detail", body:"From pixel-perfect spacing to smooth hover states — the difference between good and great is always in the details." },
];

export default function WhyMe() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold:0.1 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    if (gridRef.current)   observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-28 overflow-hidden bg-white dark:bg-[#0F172A]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#E5E7EB] dark:via-[#334155] to-transparent" />
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] rounded-full bg-[#38BDF8]/0 dark:bg-[#38BDF8]/4 blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-widest uppercase text-[#0F766E] dark:text-[#38BDF8]">05 — Why Me</span>
          <div className="flex-1 h-px bg-[#E5E7EB] dark:bg-[#334155]" />
        </div>
        <div ref={headerRef} className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-[#172033] dark:text-[#F8FAFC]">
            Why work<br /><span className="text-[#0F766E] dark:text-[#38BDF8]">with me?</span>
          </h2>
          <p className="text-sm max-w-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">Technical skill and design sensibility — delivering websites that look great, work great, and make a lasting impression.</p>
        </div>

        <div ref={gridRef} className="stagger grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((r, idx) => (
            <div key={r.title} className="group relative bg-[#F8F7F4] dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-2xl p-6 hover:bg-white dark:hover:bg-[#1a2744] hover:border-[#0F766E]/20 dark:hover:border-[#38BDF8]/20 hover:shadow-sm transition-all duration-300">
              <div className="absolute top-5 right-5 text-[10px] font-mono text-[#E5E7EB] dark:text-[#334155] group-hover:text-[#38BDF8]/20 transition-colors">/{String(idx + 1).padStart(2, "0")}</div>
              <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#38BDF8]/10 border border-[#BFDBFE] dark:border-[#38BDF8]/20 flex items-center justify-center text-[#0F766E] dark:text-[#38BDF8] mb-5 group-hover:bg-[#DBEAFE] dark:group-hover:bg-[#38BDF8]/20 transition-colors duration-300">
                {r.icon}
              </div>
              <h3 className="font-semibold text-sm mb-2 leading-tight text-[#172033] dark:text-[#F8FAFC]">{r.title}</h3>
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
