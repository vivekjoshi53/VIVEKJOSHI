"use client";

const navLinks = [
  { label:"Home",     href:"#home" },
  { label:"About",    href:"#about" },
  { label:"Projects", href:"#projects" },
  { label:"Services", href:"#services" },
  { label:"Contact",  href:"#contact" },
];

const socials = [
  { label:"GitHub",    href:"https://github.com/vivekjoshi53",
    icon:<svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg> },
  { label:"LinkedIn",  href:"https://www.linkedin.com/in/vivek-joshi-2019b7284",
    icon:<svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
  { label:"Instagram", href:"https://instagram.com/vivek_vj53",
    icon:<svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162S8.597 18.163 12 18.163s6.162-2.759 6.162-6.162S15.403 5.838 12 5.838zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
];

export default function Footer() {
  const go = (href:string) => document.getElementById(href.replace("#",""))?.scrollIntoView({ behavior:"smooth", block:"start" });

  return (
    <footer className="relative border-t bg-[#F8F7F4] dark:bg-[#0F172A] border-[#E5E7EB] dark:border-[#334155]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0F766E]/30 dark:via-[#38BDF8]/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="font-bold text-xl tracking-tight mb-3 text-[#172033] dark:text-[#F8FAFC]">
              <span className="text-[#0F766E] dark:text-[#38BDF8]">V</span>ivek<span className="text-[#0F766E] dark:text-[#38BDF8]">.</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-6 text-[#64748B] dark:text-[#94A3B8]">Building modern digital experiences with code and creativity. Based in Pune, ready to work globally.</p>
            <div className="flex items-center gap-2">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center shadow-sm transition-all duration-200 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] text-[#94A3B8] dark:text-[#64748B] hover:text-[#0F766E] dark:hover:text-[#38BDF8] hover:border-[#0F766E]/30 dark:hover:border-[#38BDF8]/30">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="text-[10px] uppercase tracking-widest font-mono mb-4 text-[#94A3B8] dark:text-[#64748B]">Navigation</div>
            <ul className="space-y-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <button onClick={() => go(href)} className="text-sm transition-colors duration-200 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F766E] dark:hover:text-[#38BDF8]">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[10px] uppercase tracking-widest font-mono mb-4 text-[#94A3B8] dark:text-[#64748B]">Contact</div>
            <ul className="space-y-2.5">
              <li><a href="mailto:vivekjoshi.53107@gmail.com" className="text-sm transition-colors duration-200 break-all text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F766E] dark:hover:text-[#38BDF8]">vivekjoshi.53107@gmail.com</a></li>
              <li><a href="https://wa.me/919106129458" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors duration-200 text-[#64748B] dark:text-[#94A3B8] hover:text-[#25d366]">+91 9106129458</a></li>
              <li><span className="text-sm text-[#64748B] dark:text-[#94A3B8]">Pune, Maharashtra, India</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 border-[#E5E7EB] dark:border-[#334155]">
          <p className="text-xs text-[#94A3B8] dark:text-[#64748B]">© 2026 Vivek Joshi. All rights reserved.</p>
          <p className="text-xs text-[#94A3B8] dark:text-[#64748B]">
            Built with <span className="text-[#64748B] dark:text-[#94A3B8]">Next.js</span>, <span className="text-[#64748B] dark:text-[#94A3B8]">React</span> &amp; <span className="text-[#64748B] dark:text-[#94A3B8]">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
