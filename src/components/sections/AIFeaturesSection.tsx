'use client';

import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, TrendingUp, Database, Bot, Scan, MessageSquare } from 'lucide-react';

const aiFeatures = [
  {
    icon: Sparkles,
    name: 'Personalisation',
    description: 'AI-powered recommendations tailored to your unique energy usage patterns and goals.',
    color: '#fbbf24',
  },
  {
    icon: ShieldCheck,
    name: 'Fraud Detection',
    description: 'Machine learning identifies anomalous meter behaviour and suspicious transactions in real time.',
    color: '#f87171',
  },
  {
    icon: TrendingUp,
    name: 'Predictive Analytics',
    description: 'Forecast energy production and demand with high accuracy to maximise marketplace uptime.',
    color: '#4ade80',
  },
  {
    icon: Database,
    name: 'Data Automation',
    description: 'Automated meter reading, grid reporting, and regulatory compliance at scale.',
    color: '#38bdf8',
  },
  {
    icon: Bot,
    name: 'Recommendation Engine',
    description: 'Smart pricing suggestions and optimal energy listing windows for every producer.',
    color: '#a78bfa',
  },
  {
    icon: MessageSquare,
    name: 'Chatbot Support',
    description: 'Instant AI-powered assistance for buyers and producers, 24/7 in local languages.',
    color: '#fb923c',
  },
  {
    icon: Scan,
    name: 'Image Recognition',
    description: 'AI-powered solar panel health monitoring — verify installations and catch hardware faults.',
    color: '#34d399',
  },
];

export default function AIFeaturesSection() {
  return (
    <section
      id="ai"
      className="relative py-24 md:py-36 bg-[#060a06] overflow-hidden"
    >
      {/* Radial mesh background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(22,163,74,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(251,191,36,0.07) 0%, transparent 60%)',
        }}
      />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-[#4ade80]/25 bg-[#4ade80]/5 text-[#4ade80] text-xs font-semibold tracking-widest uppercase">
            <Sparkles size={11} />
            Intelligence Layer
          </div>
          <h2
            className="font-black text-white leading-[0.95] tracking-tight mb-4"
            style={{
              fontFamily: 'var(--font-plus-jakarta, sans-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            }}
          >
            Powered by AI
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Seven AI capabilities running in the background — keeping the grid smart,
            safe, and self-optimising.
          </p>
        </motion.div>

        {/* Cards — horizontal scroll mobile, wrap grid desktop */}
        <div className="flex overflow-x-auto gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {aiFeatures.map((feature, i) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex-shrink-0 w-64 md:w-auto snap-center group"
            >
              <div className="relative h-full rounded-2xl p-5 bg-white/[0.03] border border-white/8 hover:border-white/16 backdrop-blur-sm transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,0,0,0.3)] overflow-hidden cursor-pointer">
                {/* Subtle inner glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse 80% 60% at 20% 20%, ${feature.color}12 0%, transparent 70%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="relative w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
                >
                  <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>

                <h3
                  className="font-bold text-white text-sm mb-2"
                  style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
                >
                  {feature.name}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">{feature.description}</p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-4 right-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}