'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { MonitorSmartphone, LayoutDashboard, BarChart2 } from 'lucide-react';

const tabs = [
  {
    id: 'marketplace',
    label: 'Marketplace',
    icon: MonitorSmartphone,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85',
    caption: 'Browse and purchase solar energy from verified local producers',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85',
    caption: 'Monitor your solar output, trades, and earnings in real time',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart2,
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1400&q=85',
    caption: 'Deep energy insights and predictive forecasting powered by AI',
  },
];

export default function ProductPreviewSection() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section
      className="relative py-24 md:py-36 bg-[#030805] overflow-hidden scroll-mt-20"
    >
      {/* Glow behind preview */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#16a34a]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#4ade80]/40" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
              Product Preview
            </span>
            <div className="h-px w-10 bg-[#4ade80]/40" />
          </div>
          <h2
            className="font-black text-white leading-[0.95] tracking-tight mb-4"
            style={{
              fontFamily: 'var(--font-plus-jakarta, sans-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            }}
          >
            The Platform
            <br />
            <span className="text-white/30">Experience</span>
          </h2>
          <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
            Designed for clarity and speed — even on 3G connections across Africa.
          </p>
        </motion.div>

        {/* Pill tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex gap-1 p-1 rounded-2xl bg-white/[0.04] border border-white/8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  active.id === tab.id
                    ? 'text-[#030805]'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {active.id === tab.id && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#4ade80] to-[#86efac]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <tab.icon size={14} className="relative" />
                <span className="relative">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Preview frame */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Outer glow frame */}
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-white/15 via-white/5 to-white/5 shadow-[0_48px_96px_rgba(0,0,0,0.6)]">
            {/* Browser chrome bar */}
            <div className="rounded-t-3xl bg-[#0f1710] px-5 py-3 flex items-center gap-3 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 mx-4">
                <div className="max-w-sm mx-auto h-6 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center">
                  <span className="text-[10px] text-slate-600">app.powershare.energy</span>
                </div>
              </div>
            </div>

            {/* Image panel */}
            <div className="relative aspect-video rounded-b-3xl overflow-hidden bg-[#0a0f0a]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={active.label}
                    fill
                    className="object-cover opacity-90"
                    sizes="(max-width: 1280px) 100vw, 1152px"
                  />
                  {/* Inner vignette */}
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(3,8,5,0.4)]" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Caption */}
          <AnimatePresence mode="wait">
            <motion.p
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-center text-slate-500 text-sm mt-5"
            >
              {active.caption}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}