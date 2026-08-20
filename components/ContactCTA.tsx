"use client";

import { useEffect, useRef } from "react";

export default function ContactCTA() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add("visible"); }, { threshold:0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-28 overflow-hidden bg-[#F8F7F4] dark:bg-[#0F172A]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#E5E7EB] dark:via-[#334155] to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[300px] rounded-full bg-[#0F766E]/4 dark:bg-[#38BDF8]/5 blur-[100px]" />
        <div className="absolute w-[400px] h-[200px] rounded-full bg-[#8B5CF6]/0 dark:bg-[#8B5CF6]/5 blur-[80px] translate-x-40" />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <div ref={ref} className="reveal relative bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-3xl p-10 md:p-16 text-center overflow-hidden shadow-sm dark:shadow-none">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#0F766E]/20 dark:border-[#38BDF8]/20 rounded-tl-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#8B5CF6]/20 dark:border-[#8B5CF6]/30 rounded-br-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFF6FF] dark:bg-[#38BDF8]/10 border border-[#BFDBFE] dark:border-[#38BDF8]/20 rounded-full text-xs font-medium mb-8 text-[#0F766E] dark:text-[#38BDF8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] dark:bg-[#38BDF8] animate-pulse" />
            Open to new projects
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-6 text-[#172033] dark:text-[#F8FAFC]">
            Have an idea? Let&apos;s build<br />
            <span className="text-[#0F766E] dark:text-[#38BDF8]">something great together.</span>
          </h2>

          <p className="text-base leading-relaxed max-w-xl mx-auto mb-10 text-[#64748B] dark:text-[#94A3B8]">
            Whether you need a business website, portfolio, landing page, or custom frontend experience — I&apos;d love to hear about your project.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" })}
              className="group px-8 py-3.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all duration-200 text-white bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#0EA5E9]">
              Start a Conversation
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </button>
            <a href="https://wa.me/919106129458" target="_blank" rel="noopener noreferrer"
              className="group px-8 py-3.5 text-sm font-medium rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all duration-200 bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8] hover:border-[#25d366]/40 hover:text-[#25d366] dark:hover:text-[#25d366]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
