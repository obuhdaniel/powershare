'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const users = [
  {
    image: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?q=80&w=687',
    name: 'Amara O.',
    role: 'Solar Household',
    roleColor: '#4ade80',
    benefit: 'Earns ₦50–200k monthly selling excess solar to neighbours.',
    detail: 'Lagos, Nigeria',
  },
  {
    image: 'https://images.unsplash.com/photo-1552493450-2b5ce80ed13f?q=80&w=600',
    name: 'Emmanuel K.',
    role: 'Small Business',
    roleColor: '#fbbf24',
    benefit: 'Cuts energy costs by 40% while supporting local solar producers.',
    detail: 'Nairobi, Kenya',
  },
  {
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80',
    name: 'Kano Collective',
    role: 'Rural Community',
    roleColor: '#38bdf8',
    benefit: 'Brings reliable electricity to 800 off-grid homes via shared solar.',
    detail: 'Kano State, Nigeria',
  },
];

export default function TargetUsersSection() {
  return (
    <section
      id="users"
      className="relative py-24 md:py-36 bg-[#030805] scroll-mt-20 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#16a34a]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#4ade80]/40" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
                Who It's For
              </span>
            </div>
            <h2
              className="font-black text-white leading-[0.95] tracking-tight"
              style={{
                fontFamily: 'var(--font-plus-jakarta, sans-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              }}
            >
              Built for Real
              <br />
              <span className="text-white/30">African Lives</span>
            </h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
            Designed for the energy realities of households, businesses, and communities across the continent.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {users.map((user, i) => (
            <motion.div
              key={user.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl overflow-hidden border border-white/8 hover:border-white/16 bg-white/[0.02] transition-all duration-500 hover:shadow-[0_0_48px_rgba(0,0,0,0.4)] cursor-pointer"
              style={{ '--accent': user.roleColor } as React.CSSProperties}
            >
              {/* Portrait image */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={user.image}
                  alt={user.name}
                  fill
                  className="object-cover object-top opacity-70 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030805] via-[#030805]/20 to-transparent" />

                {/* Role badge — top right */}
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                  style={{
                    background: `${user.roleColor}20`,
                    border: `1px solid ${user.roleColor}40`,
                    color: user.roleColor,
                  }}
                >
                  {user.role}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 -mt-2 relative">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3
                      className="font-black text-white text-lg leading-tight"
                      style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
                    >
                      {user.name}
                    </h3>
                    <span className="text-xs text-slate-500">{user.detail}</span>
                  </div>
                  <div className="w-7 h-7 rounded-xl border border-white/10 flex items-center justify-center text-slate-600 group-hover:text-white group-hover:border-white/25 group-hover:bg-white/5 transition-all duration-300">
                    <ArrowUpRight size={13} />
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed">{user.benefit}</p>

                {/* Accent bottom bar */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${user.roleColor}50, transparent)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}