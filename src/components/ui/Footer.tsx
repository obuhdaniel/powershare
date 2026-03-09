import { Zap, Twitter, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const footerLinks = [
  {
    heading: 'Platform',
    links: [
      { href: '#problem', label: 'The Problem' },
      { href: '#solution', label: 'Our Solution' },
      { href: '#features', label: 'Core Features' },
      { href: '#ai', label: 'AI Capabilities' },
    ],
  },
 
];

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter / X' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@powershare.energy', label: 'Email us' },
];

export default function Footer() {
  return (
    <footer className="bg-[#030805] border-t border-white/5 pt-16 md:pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-12 mb-16">

          {/* Brand col — takes 2 cols */}
          <div className="md:col-span-2 space-y-5">
            <a href="#" className="flex items-center gap-2.5 group w-fit">
              <div className="relative">
                <div className="absolute inset-0 bg-[#4ade80] rounded-xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                <div className="relative bg-gradient-to-br from-[#4ade80] to-[#16a34a] p-2 rounded-xl">
                  <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <span
                className="text-xl font-black text-white tracking-tight"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                Power<span className="bg-gradient-to-r from-[#4ade80] to-[#86efac] bg-clip-text text-transparent">Share</span>
              </span>
            </a>

            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              A peer-to-peer energy marketplace turning excess solar power into
              community income across Africa.
            </p>

            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="group flex items-center justify-center w-9 h-9 rounded-xl border border-white/8 bg-white/3 hover:bg-white/8 hover:border-white/15 text-slate-500 hover:text-white transition-all duration-200"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="space-y-4">
              <h4
                className="text-xs font-semibold tracking-widest uppercase text-slate-600"
              >
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group flex items-center gap-1 text-sm text-slate-500 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={11}
                        className="opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter mini CTA */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-600">
              Stay Updated
            </h4>
            <p className="text-sm text-slate-500">
              Energy market insights and platform updates.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#030805] bg-gradient-to-r from-[#4ade80] to-[#86efac] hover:shadow-[0_0_24px_rgba(74,222,128,0.3)] transition-all duration-300"
            >
              Get Early Access
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/8 to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © 2026 PowerShare · Built for Africa · All rights reserved
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Privacy</a>
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Terms</a>
            
          </div>
        </div>
      </div>
    </footer>
  );
}