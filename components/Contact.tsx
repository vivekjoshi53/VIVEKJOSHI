"use client";

import { useState, useEffect, useRef } from "react";

const projectTypes = ["Business Website","Portfolio Website","Landing Page","React.js Application","Website Redesign","E-Commerce","Other"];
const WA = "919106129458";

type F = { name:string; email:string; phone:string; projectType:string; message:string; };

export default function Contact() {
  const [form, setForm]     = useState<F>({ name:"",email:"",phone:"",projectType:"",message:"" });
  const [sent, setSent]     = useState(false);
  const [focused, setFocus] = useState<string|null>(null);
  const leftRef  = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold:0.1 }
    );
    if (leftRef.current)  observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]:e.target.value }));

  const buildWA = (d:F) => {
    const t = encodeURIComponent(`Hi Vivek! 👋\n\nI found your portfolio and I'm interested in working with you.\n\n*Name:* ${d.name}\n*Email:* ${d.email}\n*Phone:* ${d.phone||"Not provided"}\n*Project Type:* ${d.projectType||"Not specified"}\n\n*Message:*\n${d.message}\n\nLooking forward to hearing from you!`);
    return `https://wa.me/${WA}?text=${t}`;
  };

  const onSubmit = (e:React.FormEvent) => {
    e.preventDefault();
    window.open(buildWA(form),"_blank","noopener,noreferrer");
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name:"",email:"",phone:"",projectType:"",message:"" }); }, 4000);
  };

  const inputCls = (name:string) =>
    `w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200
     bg-white dark:bg-[#0F172A] text-[#172033] dark:text-[#F8FAFC] placeholder-[#CBD5E1] dark:placeholder-[#334155]
     ${focused===name
       ? "border-[#0F766E] dark:border-[#38BDF8] shadow-[0_0_0_3px_rgba(15,118,110,0.1)] dark:shadow-[0_0_0_3px_rgba(56,189,248,0.1)]"
       : "border-[#E5E7EB] dark:border-[#334155] hover:border-[#CBD5E1] dark:hover:border-[#475569]"
     }`;

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-white dark:bg-[#0F172A]">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#E5E7EB] dark:via-[#334155] to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-widest uppercase text-[#0F766E] dark:text-[#38BDF8]">06 — Contact</span>
          <div className="flex-1 h-px bg-[#E5E7EB] dark:bg-[#334155]" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-16 text-[#172033] dark:text-[#F8FAFC]">Let&apos;s work together</h2>

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 items-start">
          {/* Left */}
          <div ref={leftRef} className="reveal space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2 text-[#172033] dark:text-[#F8FAFC]">Get in touch</h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">Fill out the form and I&apos;ll get back to you via WhatsApp — usually within a few hours.</p>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <a href="mailto:vivekjoshi.53107@gmail.com"
                className="group flex items-center gap-4 p-4 rounded-xl border shadow-sm transition-all duration-200 bg-[#F8F7F4] dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155] hover:border-[#0F766E]/30 dark:hover:border-[#38BDF8]/30 hover:bg-white dark:hover:bg-[#1a2744]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#EFF6FF] dark:bg-[#38BDF8]/10 border border-[#BFDBFE] dark:border-[#38BDF8]/20 text-[#0F766E] dark:text-[#38BDF8]">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-[18px] h-[18px]"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-mono mb-0.5 text-[#94A3B8]">Email</div>
                  <div className="text-sm font-medium transition-colors duration-200 text-[#172033] dark:text-[#F8FAFC] group-hover:text-[#0F766E] dark:group-hover:text-[#38BDF8]">vivekjoshi.53107@gmail.com</div>
                </div>
              </a>

              {/* WhatsApp */}
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl border shadow-sm transition-all duration-200 bg-[#F8F7F4] dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155] hover:border-[#25d366]/30 hover:bg-white dark:hover:bg-[#1a2744]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#f0fdf4] dark:bg-[#25d366]/10 border border-[#bbf7d0] dark:border-[#25d366]/20 text-[#16a34a] dark:text-[#25d366]">
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-[18px] h-[18px]"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-mono mb-0.5 text-[#94A3B8]">WhatsApp</div>
                  <div className="text-sm font-medium transition-colors duration-200 text-[#172033] dark:text-[#F8FAFC] group-hover:text-[#25d366]">+91 9106129458</div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl border shadow-sm bg-[#F8F7F4] dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#F5F3FF] dark:bg-[#8B5CF6]/10 border border-[#DDD6FE] dark:border-[#8B5CF6]/20 text-[#7C3AED] dark:text-[#8B5CF6]">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-[18px] h-[18px]"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-mono mb-0.5 text-[#94A3B8]">Location</div>
                  <div className="text-sm font-medium text-[#172033] dark:text-[#F8FAFC]">Pune, Maharashtra, India</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-[#EFF6FF] dark:bg-[#38BDF8]/5 border border-[#BFDBFE] dark:border-[#38BDF8]/15">
              <span className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse bg-[#0F766E] dark:bg-[#38BDF8]" />
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Currently available for new projects. Typical response time: <span className="font-medium text-[#0F766E] dark:text-[#38BDF8]">2–4 hours</span>.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div ref={rightRef} className="reveal" style={{ transitionDelay:"150ms" }}>
            <div className="rounded-2xl border p-6 md:p-8 shadow-sm bg-[#F8F7F4] dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155]">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[#EFF6FF] dark:bg-[#38BDF8]/10 border border-[#BFDBFE] dark:border-[#38BDF8]/20 text-[#0F766E] dark:text-[#38BDF8]">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-[#172033] dark:text-[#F8FAFC]">Opening WhatsApp…</h3>
                  <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">Your message is ready. Complete the send in WhatsApp to reach me directly.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="block text-[10px] uppercase tracking-widest font-mono mb-2 text-[#94A3B8]">Full Name *</label><input name="name" type="text" required value={form.name} onChange={onChange} onFocus={() => setFocus("name")} onBlur={() => setFocus(null)} placeholder="Vivek Joshi" className={inputCls("name")} /></div>
                    <div><label className="block text-[10px] uppercase tracking-widest font-mono mb-2 text-[#94A3B8]">Email Address *</label><input name="email" type="email" required value={form.email} onChange={onChange} onFocus={() => setFocus("email")} onBlur={() => setFocus(null)} placeholder="you@example.com" className={inputCls("email")} /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="block text-[10px] uppercase tracking-widest font-mono mb-2 text-[#94A3B8]">Phone (Optional)</label><input name="phone" type="tel" value={form.phone} onChange={onChange} onFocus={() => setFocus("phone")} onBlur={() => setFocus(null)} placeholder="+91 98765 43210" className={inputCls("phone")} /></div>
                    <div><label className="block text-[10px] uppercase tracking-widest font-mono mb-2 text-[#94A3B8]">Project Type</label>
                      <select name="projectType" value={form.projectType} onChange={onChange} onFocus={() => setFocus("projectType")} onBlur={() => setFocus(null)} className={`${inputCls("projectType")} cursor-pointer`}>
                        <option value="">Select type…</option>
                        {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div><label className="block text-[10px] uppercase tracking-widest font-mono mb-2 text-[#94A3B8]">Message *</label><textarea name="message" required rows={5} value={form.message} onChange={onChange} onFocus={() => setFocus("message")} onBlur={() => setFocus(null)} placeholder="Tell me about your project — what you need, your timeline, and any details that would help me understand the scope." className={`${inputCls("message")} resize-none`} /></div>

                  <button type="submit" className="w-full group flex items-center justify-center gap-2 py-3.5 text-sm font-semibold rounded-xl transition-all duration-200 shadow-sm text-white bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#0EA5E9]">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Send via WhatsApp
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                  </button>
                  <p className="text-xs text-center text-[#94A3B8]">Clicking &quot;Send&quot; will open WhatsApp with your message pre-filled.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
