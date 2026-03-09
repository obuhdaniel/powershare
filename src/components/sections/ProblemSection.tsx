'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const stats = [
  {
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80',
    stat: '600M+',
    label: 'Africans',
    description: 'without reliable electricity',
    accent: '#4ade80',
  },
  {
    image: 'https://images.unsplash.com/photo-1519160558534-579f5106e43f?w=600&q=80',
    stat: '85M',
    label: 'Nigerians',
    description: 'completely off the grid',
    accent: '#fbbf24',
  },
  {
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80',
    stat: '$1Bn',
    label: 'Lost annually',
    description: 'to energy poverty & outages',
    accent: '#38bdf8',
  },
];

const rootCauses = [
  'Aging Grid Infrastructure',
  'Rural Inaccessibility',
  'High Connection Costs',
  'Unreliable Supply',
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative py-24 md:py-36 bg-[#060a06] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-[#fbbf24]/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-[#4ade80]/50" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
            The Problem
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-black text-white leading-[0.92] tracking-tight mb-6"
          style={{
            fontFamily: 'var(--font-plus-jakarta, sans-serif)',
            fontSize: 'clamp(2.4rem, 6vw, 5rem)',
          }}
        >
          Africa's Electricity
          <br />
          <span className="text-white/30">Crisis is Real</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-slate-500 text-base md:text-lg max-w-lg mb-16 leading-relaxed"
        >
          Millions of Africans live without reliable electricity, limiting
          economic opportunity and quality of life every single day.
        </motion.p>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.stat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/8 hover:border-white/16 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={stat.image}
                  alt={stat.description}
                  fill
                  className="object-cover opacity-50 group-hover:opacity-65 group-hover:scale-105 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a06] via-[#060a06]/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 -mt-6 relative">
                <div
                  className="text-5xl md:text-6xl font-black mb-1 leading-none"
                  style={{
                    fontFamily: 'var(--font-plus-jakarta, sans-serif)',
                    color: stat.accent,
                  }}
                >
                  {stat.stat}
                </div>
                <div className="text-white font-semibold text-base mb-1">{stat.label}</div>
                <div className="text-slate-500 text-sm">{stat.description}</div>
              </div>

              {/* Accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, ${stat.accent}00, ${stat.accent}, ${stat.accent}00)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Root causes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-600 self-center mr-2">
            Root Causes:
          </span>
          {rootCauses.map((cause, i) => (
            <motion.span
              key={cause}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 + i * 0.08 }}
              className="px-4 py-1.5 rounded-full text-xs font-medium border border-[#fbbf24]/20 bg-[#fbbf24]/5 text-[#fbbf24]/70"
            >
              {cause}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}