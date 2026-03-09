'use client';

import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, TrendingUp, Database, Bot, Scan } from 'lucide-react';

const aiFeatures = [
  {
    icon: Sparkles,
    name: 'Personalisation',
    description: 'AI-powered recommendations tailored to your energy patterns',
  },
  {
    icon: ShieldCheck,
    name: 'Fraud Detection',
    description: 'Machine learning identifies suspicious transactions in real-time',
  },
  {
    icon: TrendingUp,
    name: 'Predictive Analytics',
    description: 'Forecast energy production and demand with 95% accuracy',
  },
  {
    icon: Database,
    name: 'Data Automation',
    description: 'Automated meter reading and grid management',
  },
  {
    icon: Bot,
    name: 'Recommendation Engine',
    description: 'Smart suggestions for pricing and energy optimization',
  },
  {
    icon: Scan,
    name: 'Image Recognition',
    description: 'AI-powered solar panel health monitoring via drone imagery',
  },
];

export default function AIFeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-sky-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(74,222,128,0.3),_transparent_70%)] animate-pulse-glow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Powered by AI
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Cutting-edge artificial intelligence driving efficiency and trust
          </p>
        </motion.div>

        <div className="flex overflow-x-auto gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {aiFeatures.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-64 md:w-auto"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:border-white/30 transition-all group cursor-pointer">
                <feature.icon className="w-8 h-8 text-white mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-bold text-lg mb-2">{feature.name}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
