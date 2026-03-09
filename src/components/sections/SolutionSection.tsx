'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const benefits = [
  'Connect directly with local energy buyers',
  'Earn passive income from excess solar production',
  'Reduce carbon footprint while building community wealth',
  'Support decentralised energy independence',
];

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);

  return { count, ref };
}

export default function SolutionSection() {
  const { count, ref } = useCountUp(600);

  return (
    <section
      id="solution"
      className="relative py-24 md:py-36 bg-[#030805] scroll-mt-20 overflow-hidden"
    >
      {/* Glow orbs */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#16a34a]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-[#4ade80]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Floating label */}
            <div className="absolute -top-4 -left-4 z-20 bg-[#16a34a] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-xl shadow-lg shadow-[#16a34a]/30">
              ⚡ Live Marketplace
            </div>

            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/8 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
              <Image
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80"
                alt="Solar panel installation in an African community"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030805]/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat chip */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-6 -right-4 z-20 bg-[#0a0f0a] border border-white/10 rounded-2xl px-5 py-4 shadow-2xl backdrop-blur-sm"
            >
              <div className="text-2xl font-black text-[#4ade80]" style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}>
                3× cheaper
              </div>
              <div className="text-xs text-slate-500 mt-0.5">vs. diesel generators</div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-[#4ade80]/40" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
                The Solution
              </span>
            </div>

            <h2
              className="font-black text-white leading-[0.95] tracking-tight mb-8"
              style={{
                fontFamily: 'var(--font-plus-jakarta, sans-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              }}
            >
              Community-Powered
              <br />
              <span className="bg-gradient-to-r from-[#4ade80] to-[#86efac] bg-clip-text text-transparent">
                Energy Sharing
              </span>
            </h2>

            {/* Animated counter */}
            <div ref={ref} className="mb-8 p-5 rounded-2xl bg-white/[0.03] border border-white/8">
              <div
                className="text-6xl md:text-7xl font-black text-white leading-none mb-1"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                <span className="bg-gradient-to-r from-[#4ade80] to-[#fbbf24] bg-clip-text text-transparent">
                  {count}M+
                </span>
              </div>
              <p className="text-slate-500 text-sm">
                People who can benefit from decentralised solar energy trading
              </p>
            </div>

            {/* Benefits */}
            <ul className="space-y-3 mb-8">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#4ade80] flex-shrink-0 mt-0.5" />
                  <span className="text-slate-400 text-sm leading-relaxed">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <a
              href="#features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4ade80] hover:gap-3 transition-all duration-200 group"
            >
              Explore core features
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}