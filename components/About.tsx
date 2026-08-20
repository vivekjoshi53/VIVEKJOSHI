"use client";

import { useEffect, useRef } from "react";

const tech = [
  { name:"HTML",         category:"Markup",    color:"#e34f26", icon:"🔶" },
  { name:"CSS",          category:"Styling",   color:"#1572b6", icon:"🔷" },
  { name:"JavaScript",   category:"Language",  color:"#f7df1e", icon:"⚡" },
  { name:"React.js",     category:"Framework", color:"#61dafb", icon:"⚛" },
  { name:"Next.js",      category:"Framework", color:"#38BDF8", icon:"▲" },
  { name:"Tailwind CSS", category:"Styling",   color:"#38bdf8", icon:"🎨" },
  { name:"TypeScript",   category:"Language",  color:"#3178c6", icon:"🔷" },
  { name:"Java",         category:"Language",  color:"#f89820", icon:"☕" },
  { name:"Python",       category:"Language",  color:"#3776ab", icon:"🐍" },
  { name:"MySQL",        category:"Database",  color:"#4479a1", icon:"🗃" },
  { name:"MongoDB",      category:"Database",  color:"#47a248", icon:"🍃" },
];

const stats = [
  { value:"3+",  label:"Projects Built", color:"text-[#0F766E] dark:text-[#38BDF8]" },
  { value:"9+",  label:"Technologies",   color:"text-[#8B5CF6]" },
  { value:"MCA", label:"Student",        color:"text-[#0F766E] dark:text-[#38BDF8]" },
  { value:"∞",   label:"Curiosity",      color:"text-[#8B5CF6]" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    if (gridRef.current)    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-28 overflow-hidden bg-[#F8F7F4] dark:bg-[#0F172A]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#E5E7EB] dark:via-[#334155] to-transparent" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono tracking-widest uppercase text-[#0F766E] dark:text-[#38BDF8]">02 — About</span>
          <div className="flex-1 h-px bg-[#E5E7EB] dark:bg-[#334155]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={sectionRef} className="reveal">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-6 tracking-tight text-[#172033] dark:text-[#F8FAFC]">
              Crafting digital<br />
              <span className="text-[#0F766E] dark:text-[#38BDF8]">experiences with intent.</span>
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              <p>I&apos;m <span className="font-semibold text-[#172033] dark:text-[#F8FAFC]">Vivek Joshi</span> — a Frontend Developer and MCA student passionate about creating responsive, modern, and visually engaging websites.</p>
              <p>I focus on the details that make a product feel polished — from smooth micro-interactions and thoughtful layouts to clean, maintainable code.</p>
              <p>When I&apos;m not building interfaces, I&apos;m exploring new frameworks, studying design systems, or looking for the next interesting problem to solve.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {stats.map(stat => (
                <div key={stat.label} className="bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-4 text-center shadow-sm hover:border-[#0F766E]/30 dark:hover:border-[#38BDF8]/30 transition-colors duration-300">
                  <div className={`text-2xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-[#94A3B8]">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              <a href="mailto:vivekjoshi.53107@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-lg border shadow-sm transition-all duration-200 bg-white dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8] hover:border-[#0F766E]/40 dark:hover:border-[#38BDF8]/40 hover:text-[#0F766E] dark:hover:text-[#38BDF8]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
                Get in Touch
              </a>
              <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" }); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm transition-colors duration-200 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F766E] dark:hover:text-[#38BDF8]">
                View Work
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
              </a>
            </div>
          </div>

          <div ref={gridRef} className="stagger">
            <p className="text-xs font-mono tracking-widest uppercase mb-6 text-[#94A3B8] dark:text-[#64748B]">Tech I Work With</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {tech.map(item => (
                <div key={item.name} className="group relative bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-3 hover:border-[#0F766E]/25 dark:hover:border-[#38BDF8]/25 hover:shadow-sm transition-all duration-300 cursor-default">
                  <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: item.color }} />
                  <div className="text-xl mb-2 leading-none">{item.icon}</div>
                  <div className="text-xs font-semibold leading-tight text-[#172033] dark:text-[#F8FAFC]">{item.name}</div>
                  <div className="text-[10px] mt-0.5 text-[#94A3B8]">{item.category}</div>
                  <div className="absolute bottom-0 left-3 right-3 h-px rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300" style={{ background: item.color }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
