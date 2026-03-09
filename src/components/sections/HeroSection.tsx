'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { ArrowRight, TrendingUp, Users, Sun } from 'lucide-react';

const badges = [
  { label: 'Sell Solar Power', icon: Sun, color: 'from-amber-500/20 to-amber-400/10 border-amber-400/30 text-amber-300' },
  { label: 'Buy Local Energy', icon: TrendingUp, color: 'from-emerald-500/20 to-emerald-400/10 border-emerald-400/30 text-emerald-300' },
  { label: 'Power Communities', icon: Users, color: 'from-sky-500/20 to-sky-400/10 border-sky-400/30 text-sky-300' },
];

const stats = [
  { value: '600M', label: 'Africans underserved' },
  { value: '85M', label: 'Nigerians off-grid' },
  { value: '3x', label: 'Lower energy costs' },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="main"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030805]"
    >
      {/* Parallax image */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80"
          alt="African rooftops with solar panels at golden hour"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030805] via-[#030805]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030805]/80 via-transparent to-[#030805]/40" />
      </motion.div>

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#16a34a]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#fbbf24]/8 blur-[100px] pointer-events-none" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-16"
      >
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/5 text-[#4ade80] text-xs font-semibold tracking-widest uppercase mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ade80]" />
          </span>
          Now in Early Access · Africa
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-black text-white leading-[0.95] tracking-tight mb-6"
          style={{
            fontFamily: 'var(--font-plus-jakarta, sans-serif)',
            fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
          }}
        >
          Turn Excess Solar
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#4ade80] via-[#86efac] to-[#fbbf24] bg-clip-text text-transparent">
              Energy Into Income
            </span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-base md:text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          The peer-to-peer energy marketplace connecting solar producers with
          energy consumers — building resilient microgrids across Africa.
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {badges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border bg-gradient-to-r backdrop-blur-sm text-sm font-medium ${badge.color}`}
            >
              <badge.icon size={14} />
              {badge.label}
            </motion.div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-[#030805] overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(74,222,128,0.4)] hover:scale-[1.02]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#4ade80] to-[#86efac]" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#86efac] to-[#fbbf24] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative font-black tracking-tight">Join Early Access</span>
            <ArrowRight size={16} className="relative group-hover:translate-x-1 transition-transform duration-200" />
          </a>

          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 backdrop-blur-sm transition-all duration-300"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center px-3 py-3 rounded-2xl bg-white/[0.03] border border-white/8 backdrop-blur-sm"
            >
              <div
                className="text-2xl md:text-3xl font-black text-white mb-0.5"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030805] to-transparent z-10" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
      </motion.div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  );
}