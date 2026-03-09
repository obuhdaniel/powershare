'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Gauge, Zap, Smartphone, BarChart3, LayoutDashboard, Shield } from 'lucide-react';

const features = [
  {
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=700&q=80',
    icon: Gauge,
    title: 'Smart Meter Integration',
    description: 'Real-time energy monitoring with IoT-enabled smart meters that track every watt.',
    wide: true,
  },
  {
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&q=80',
    icon: Zap,
    title: 'Energy Trading',
    description: 'Buy and sell solar energy peer-to-peer with transparent, dynamic pricing.',
    wide: false,
  },
  {
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=700&q=80',
    icon: Smartphone,
    title: 'Mobile Payments',
    description: 'Secure M-Pesa and bank integrations for instant frictionless transactions.',
    wide: false,
  },
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80',
    icon: BarChart3,
    title: 'Analytics',
    description: 'Track energy production, consumption, and earnings in real time.',
    wide: false,
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80',
    icon: LayoutDashboard,
    title: 'Microgrid Dashboard',
    description: 'Comprehensive control panel for managing all your energy assets.',
    wide: true,
  },
  {
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80',
    icon: Shield,
    title: 'Secure Platform',
    description: 'Bank-grade encryption protecting every transaction and data point.',
    wide: false,
  },
];

export default function CoreFeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-24 md:py-36 bg-[#030805] scroll-mt-20 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#16a34a]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#4ade80]/40" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#4ade80]/70">
                Core Features
              </span>
            </div>
            <h2
              className="font-black text-white leading-[0.95] tracking-tight"
              style={{
                fontFamily: 'var(--font-plus-jakarta, sans-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              }}
            >
              Everything You Need
              <br />
              <span className="text-white/30">to Trade Energy</span>
            </h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
            A complete platform built for Africa's unique energy infrastructure challenges.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative rounded-2xl overflow-hidden border border-white/8 bg-white/[0.02] hover:border-white/16 hover:shadow-[0_0_40px_rgba(74,222,128,0.06)] transition-all duration-500 cursor-pointer ${
                feature.wide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${feature.wide ? 'h-48' : 'h-44'}`}>
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover opacity-45 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                  sizes={feature.wide ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030805] via-[#030805]/20 to-transparent" />

                {/* Icon badge */}
                <div className="absolute bottom-4 left-4 w-9 h-9 rounded-xl bg-[#030805]/80 border border-white/10 backdrop-blur-sm flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-[#4ade80]" />
                </div>
              </div>

              {/* Text */}
              <div className="p-5">
                <h3
                  className="font-bold text-white text-base mb-1.5"
                  style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
                >
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>

              {/* Hover glow bottom line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4ade80]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}