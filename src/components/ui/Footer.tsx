import { Zap, Twitter, Linkedin, Mail } from 'lucide-react';

const footerLinks = [
  { href: '#problem', label: 'Problem' },
  { href: '#solution', label: 'Solution' },
  { href: '#features', label: 'Features' },
  { href: '#contact', label: 'Contact' },
];

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter/X' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@powershare.energy', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="flex items-center gap-2">
            <Zap className="w-7 h-7 text-leaf-600" />
            <span className="text-xl font-bold">PowerShare</span>
          </div>

          <div className="flex flex-wrap gap-6 justify-center">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 hover:text-white transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex gap-4 justify-start md:justify-end">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-slate-400 hover:text-white transition-colors p-2"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-8 text-center">
          <p className="text-slate-400 text-sm">
            © 2025 PowerShare · Built for Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
