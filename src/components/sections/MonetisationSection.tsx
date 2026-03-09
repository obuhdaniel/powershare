'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Percent, TrendingUp, Handshake } from 'lucide-react';

const revenuePillars = [
  {
    icon: Percent,
    title: 'Transaction Fees',
    description: 'Small fee on each energy transaction between buyers and sellers',
  },
  {
    icon: TrendingUp,
    title: 'Analytics Subscriptions',
    description: 'Premium analytics and insights for commercial users',
  },
  {
    icon: Handshake,
    title: 'Hardware Partnerships',
    description: 'Revenue share from solar meter and panel partnerships',
  },
];

export default function MonetisationSection() {
  return (
    <section className="py-16 md:py-24 bg-leaf-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Image
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80"
          alt="Fintech background"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            How We Build Revenue
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Sustainable business model aligned with community energy growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {revenuePillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <pillar.icon className="w-7 h-7 text-leaf-600" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{pillar.title}</h3>
                <p className="text-white/80 text-sm">{pillar.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
