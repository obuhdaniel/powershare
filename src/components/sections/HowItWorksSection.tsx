'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const steps = [
  {
    number: 1,
    image: 'https://images.unsplash.com/photo-1645360954716-a0b7a8d45535?q=80&w=600',
    title: 'Install Smart Meter',
    description: 'Connect your solar system to our IoT-enabled smart meter in under an hour.',
  },
  {
    number: 2,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
    title: 'Set Your Terms',
    description: 'Define your price per kWh, availability windows, and buyer preferences.',
  },
  {
    number: 3,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    title: 'List Excess Energy',
    description: 'Publish your available power to the local marketplace instantly.',
  },
  {
    number: 4,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80',
    title: 'Match with Buyers',
    description: 'AI pairs you with nearby consumers for maximum efficiency.',
  },
  {
    number: 5,
    image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=600&q=80',
    title: 'Get Paid',
    description: 'Receive secure mobile payments directly — instantly and automatically.',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 md:py-36 bg-[#060a06] scroll-mt-20 overflow-hidden"
    >
      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#16a34a]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#4ade80]/40" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
                How It Works
              </span>
            </div>
            <h2
              className="font-black text-white leading-[0.95] tracking-tight"
              style={{
                fontFamily: 'var(--font-plus-jakarta, sans-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              }}
            >
              From Rooftop to
              <br />
              <span className="text-white/30">Revenue in 5 Steps</span>
            </h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed md:text-right">
            Our streamlined onboarding gets solar producers earning in under 24 hours.
          </p>
        </div>

        {/* Steps — horizontal scroll mobile, grid desktop */}
        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-[4.5rem] left-[calc(10%+1.5rem)] right-[calc(10%+1.5rem)] h-px border-t border-dashed border-white/10 z-0" />

          <div className="flex overflow-x-auto gap-4 pb-6 lg:grid lg:grid-cols-5 lg:gap-4 lg:pb-0 snap-x snap-mandatory scrollbar-hide">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-shrink-0 w-60 lg:w-auto snap-center group"
              >
                <div className="relative bg-white/[0.03] border border-white/8 rounded-2xl overflow-hidden hover:border-[#4ade80]/25 transition-all duration-500 hover:shadow-[0_0_32px_rgba(74,222,128,0.08)]">
                  {/* Image */}
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                      sizes="(max-width: 1024px) 240px, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060a06] via-transparent to-transparent" />

                    {/* Step number badge */}
                    <div className="absolute top-3 left-3 z-10 w-8 h-8 rounded-xl bg-[#4ade80] text-[#030805] font-black text-sm flex items-center justify-center shadow-lg shadow-[#4ade80]/30">
                      {step.number}
                    </div>
                  </div>

                  {/* Text */}
                  <div className="p-4">
                    <h3
                      className="font-bold text-white text-sm mb-1.5"
                      style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}