'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Percent, TrendingUp, Handshake } from 'lucide-react';

const pillars = [
  {
    number: '01',
    icon: Percent,
    title: 'Transaction Fees',
    description:
      'A small percentage on every energy trade between buyers and sellers — aligning our revenue with community activity.',
    metric: '~2–4%',
    metricLabel: 'per transaction',
  },
  {
    number: '02',
    icon: TrendingUp,
    title: 'Analytics Subscriptions',
    description:
      'Premium energy intelligence, forecasting, and compliance reporting for businesses and grid operators.',
    metric: 'SaaS',
    metricLabel: 'recurring revenue',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Hardware Partnerships',
    description:
      'Revenue share from certified solar installers, smart meter manufacturers, and inverter brands.',
    metric: '₦B+',
    metricLabel: 'addressable market',
  },
];

export default function MonetisationSection() {
  return (
    <section
      id="monetisation"
      className="relative py-24 md:py-36 bg-[#060a06] overflow-hidden"
    >
      {/* Background texture image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1920&q=80"
          alt="Solar energy background"
          fill
          className="object-cover opacity-[0.06]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060a06] via-transparent to-[#060a06]" />
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#4ade80]/30 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#16a34a]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#4ade80]/40" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
              Business Model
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
            How We Build
            <br />
            <span className="bg-gradient-to-r from-[#4ade80] to-[#fbbf24] bg-clip-text text-transparent">
              Sustainable Revenue
            </span>
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Three complementary revenue streams aligned with community growth — we succeed when our users succeed.
          </p>
        </motion.div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl bg-white/[0.03] border border-white/8 hover:border-[#4ade80]/20 p-7 transition-all duration-500 hover:shadow-[0_0_40px_rgba(74,222,128,0.07)] overflow-hidden"
            >
              {/* Number */}
              <div
                className="text-7xl font-black leading-none mb-6 select-none"
                style={{
                  fontFamily: 'var(--font-plus-jakarta, sans-serif)',
                  color: 'rgba(74,222,128,0.06)',
                  letterSpacing: '-0.04em',
                }}
              >
                {pillar.number}
              </div>

              {/* Icon */}
              <div className="w-11 h-11 rounded-2xl bg-[#4ade80]/10 border border-[#4ade80]/20 flex items-center justify-center mb-5 group-hover:bg-[#4ade80]/15 transition-colors duration-300">
                <pillar.icon className="w-5 h-5 text-[#4ade80]" />
              </div>

              <h3
                className="font-black text-white text-lg mb-3"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                {pillar.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{pillar.description}</p>

              {/* Metric chip */}
              <div className="inline-flex flex-col items-start px-4 py-2.5 rounded-xl bg-[#4ade80]/5 border border-[#4ade80]/15">
                <span
                  className="text-xl font-black text-[#4ade80]"
                  style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
                >
                  {pillar.metric}
                </span>
                <span className="text-xs text-slate-600">{pillar.metricLabel}</span>
              </div>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4ade80]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}