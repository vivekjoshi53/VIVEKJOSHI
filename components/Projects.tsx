"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    number:"01", title:"FitForge Gym", tagline:"Premium fitness & training platform",
    description:"A high-energy gym website featuring membership plans, trainer profiles, class schedules, and a booking system. Built with a bold, performance-focused visual identity.",
    tags:["React.js","Tailwind CSS","Responsive","UI/UX"],
    features:["Programs & services showcase","Membership tiers & pricing","Trainer profiles grid","Testimonials carousel","Booking & contact CTA"],
    accent:"#0F766E", accentDark:"#38BDF8", visual:"gym",
    liveUrl:"https://gym-d6trc0i4j-vivekjoshi53s-projects.vercel.app/",
  },
  {
    number:"02", title:"The Green Table", tagline:"Elegant dining experience online",
    description:"An upscale restaurant website with a curated menu, gallery, and reservation flow. The design mirrors the ambience of a fine-dining establishment.",
    tags:["Next.js","TypeScript","Animations","Responsive"],
    features:["Hero with parallax imagery","Interactive menu sections","Featured dishes cards","Photo gallery grid","Reservation system"],
    accent:"#059669", accentDark:"#8B5CF6", visual:"restaurant",
    liveUrl:"https://the-green-table.vercel.app/",
  },
  {
    number:"03", title:"Prime Estates", tagline:"Modern property search platform",
    description:"A professional real estate platform with property listings, smart search filters, agent profiles, and lead generation — built to drive conversions.",
    tags:["React.js","Tailwind CSS","TypeScript","Responsive"],
    features:["Property search & filters","Featured property cards","Property detail pages","Location & map info","Agent contact section"],
    accent:"#2563EB", accentDark:"#38BDF8", visual:"realestate",
    liveUrl:"https://prime-estatess.vercel.app/",
  },
];

function MockUI({ visual, accent }: { visual: string; accent: string }) {
  if (visual === "gym") return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2">
        <div className="flex items-center gap-3 bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-lg p-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background:`${accent}18` }}>💪</div>
          <div className="flex-1"><div className="h-2 w-20 rounded-full mb-1" style={{ background:`${accent}60` }} /><div className="h-1.5 w-14 bg-[#E5E7EB] dark:bg-[#334155] rounded-full" /></div>
          <div className="text-xs font-bold" style={{ color:accent }}>PRO</div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Strength","Cardio","Yoga"].map(t => (
            <div key={t} className="bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-lg p-2 text-center">
              <div className="h-1.5 w-full bg-[#E5E7EB] dark:bg-[#334155] rounded-full mb-1.5" />
              <div className="text-[9px] text-[#94A3B8]">{t}</div>
            </div>
          ))}
        </div>
        <div className="border rounded-lg p-3 flex items-center justify-between" style={{ background:`${accent}10`, borderColor:`${accent}30` }}>
          <div><div className="h-2 w-24 rounded-full mb-1" style={{ background:`${accent}50` }} /><div className="h-1.5 w-16 bg-[#E5E7EB] dark:bg-[#334155] rounded-full" /></div>
          <div className="px-3 py-1 text-[9px] text-white font-bold rounded-md" style={{ background:accent }}>JOIN NOW</div>
        </div>
      </div>
    </div>
  );
  if (visual === "restaurant") return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2">
        <div className="bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-4 text-center">
          <div className="text-2xl mb-2">🍽</div>
          <div className="h-2 w-32 rounded-full mx-auto mb-1.5" style={{ background:`${accent}50` }} />
          <div className="h-1.5 w-24 bg-[#E5E7EB] dark:bg-[#334155] rounded-full mx-auto" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["🥩 Steak","🥗 Salad","🍷 Wine","🍮 Dessert"].map(item => (
            <div key={item} className="bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-lg p-2.5 flex items-center gap-2">
              <span className="text-sm">{item.split(" ")[0]}</span>
              <div><div className="h-1.5 w-12 bg-[#E5E7EB] dark:bg-[#334155] rounded-full mb-1" /><div className="h-1 w-8 rounded-full" style={{ background:`${accent}40` }} /></div>
            </div>
          ))}
        </div>
        <div className="border rounded-lg p-3 flex items-center justify-between" style={{ background:`${accent}08`, borderColor:`${accent}30` }}>
          <div className="text-xs font-medium" style={{ color:accent }}>Reserve a Table</div>
          <div className="px-3 py-1 rounded-md text-[9px] border font-medium" style={{ color:accent, borderColor:`${accent}40`, background:`${accent}12` }}>Book Now</div>
        </div>
      </div>
    </div>
  );
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2">
        <div className="bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-lg p-3 flex gap-2">
          <div className="flex-1 bg-[#F8F7F4] dark:bg-[#334155]/40 border border-[#E5E7EB] dark:border-[#334155] rounded-md px-2 py-1.5 flex items-center gap-1.5">
            <svg className="w-3 h-3 text-[#94A3B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/></svg>
            <div className="h-1.5 w-16 bg-[#E5E7EB] dark:bg-[#334155] rounded-full" />
          </div>
          <div className="px-3 py-1.5 text-[9px] text-white font-medium rounded-md" style={{ background:accent }}>Search</div>
        </div>
        {[{ beds:"3 BHK", price:"₹85L", loc:"Pune, MH" },{ beds:"2 BHK", price:"₹52L", loc:"Mumbai, MH" }].map((p,i) => (
          <div key={i} className="bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] rounded-lg p-3 flex gap-3 items-center">
            <div className="w-12 h-10 rounded-md flex items-center justify-center text-lg" style={{ background:`${accent}15` }}>🏠</div>
            <div className="flex-1">
              <div className="flex items-center justify-between"><div className="h-2 w-16 rounded-full" style={{ background:`${accent}40` }} /><span className="text-[10px] font-bold" style={{ color:accent }}>{p.price}</span></div>
              <div className="h-1.5 w-20 bg-[#E5E7EB] dark:bg-[#334155] rounded-full mt-1" />
              <div className="text-[9px] text-[#94A3B8] mt-0.5">{p.beds} · {p.loc}</div>
            </div>
          </div>
        ))}
        <div className="border rounded-lg p-2.5 flex items-center justify-between" style={{ background:`${accent}08`, borderColor:`${accent}25` }}>
          <div className="text-[10px]" style={{ color:accent }}>View all 24 properties →</div>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background:accent }} />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".project-card");
    if (!cards) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    cards.forEach(c => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="relative py-28 overflow-hidden bg-white dark:bg-[#0F172A]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#E5E7EB] dark:via-[#334155] to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-widest uppercase text-[#0F766E] dark:text-[#38BDF8]">03 — Projects</span>
          <div className="flex-1 h-px bg-[#E5E7EB] dark:bg-[#334155]" />
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-[#172033] dark:text-[#F8FAFC]">Selected work</h2>
          <p className="text-sm max-w-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">A few projects that showcase my frontend skills — each built with care for detail and user experience.</p>
        </div>

        <div ref={sectionRef} className="space-y-6">
          {projects.map((project, idx) => (
            <div key={project.number}
              className="project-card reveal group relative overflow-hidden rounded-2xl border bg-white dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155] transition-all duration-500 hover:shadow-xl dark:hover:shadow-[0_8px_40px_rgba(56,189,248,0.07)] hover:border-[#0F766E]/30 dark:hover:border-[#38BDF8]/30"
              style={{ transitionDelay:`${idx * 100}ms` }}>
              {/* Top glow line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background:`linear-gradient(90deg,transparent,${project.accentDark},transparent)` }} />

              <div className="relative flex flex-col lg:flex-row">
                <div className="flex-1 p-8 lg:p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest" style={{ color:project.accentDark }}>
                      {project.number}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-[#F8F7F4] dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8]">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold mb-1 tracking-tight text-[#172033] dark:text-[#F8FAFC]">{project.title}</h3>
                  <p className="text-sm mb-4 font-medium" style={{ color:project.accentDark }}>{project.tagline}</p>
                  <p className="text-sm leading-relaxed mb-8 max-w-md text-[#64748B] dark:text-[#94A3B8]">{project.description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-10">
                    {project.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background:project.accentDark }} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-lg hover:opacity-90 hover:-translate-y-0.5"
                    style={{ background:project.accentDark }}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
                    Live Demo
                  </a>
                </div>

                <div className="lg:w-80 xl:w-96 min-h-[260px] lg:min-h-0 border-t lg:border-t-0 lg:border-l border-[#E5E7EB] dark:border-[#334155] flex items-stretch overflow-hidden">
                  <div className="w-full transition-transform duration-700 group-hover:scale-105 origin-center bg-[#F8F7F4] dark:bg-[#0F172A]">
                    <MockUI visual={project.visual} accent={project.accent} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
