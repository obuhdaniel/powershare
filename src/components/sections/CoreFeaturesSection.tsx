'use client';

import { motion } from 'framer-motion';
import FeatureCard from '@/components/ui/FeatureCard';
import { Gauge, Zap, Smartphone, BarChart3, LayoutDashboard, Shield } from 'lucide-react';

const features = [
  {
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=600&q=80',
    icon: Gauge,
    title: 'Smart Meter Integration',
    description: 'Real-time energy monitoring with IoT-enabled smart meters',
  },
  {
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80',
    icon: Zap,
    title: 'Energy Trading',
    description: 'Buy and sell solar energy peer-to-peer with transparent pricing',
  },
  {
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80',
    icon: Smartphone,
    title: 'Mobile Payments',
    description: 'Secure M-Pesa and bank integrations for instant transactions',
  },
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    icon: BarChart3,
    title: 'Analytics',
    description: 'Track your energy production, consumption, and earnings',
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    icon: LayoutDashboard,
    title: 'Dashboard',
    description: 'Comprehensive dashboard for managing all your energy assets',
  },
  {
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80',
    icon: Shield,
    title: 'Secure Platform',
    description: 'Bank-grade security protecting all transactions and data',
  },
];

export default function CoreFeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-leaf-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Core Features
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to trade solar energy efficiently and securely
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
