'use client';

import { motion } from 'framer-motion';
import StatCard from '@/components/ui/StatCard';

const stats = [
  {
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80',
    stat: '600M+',
    description: 'Africans without reliable electricity',
  },
  {
    image: 'https://images.unsplash.com/photo-1519160558534-579f5106e43f?w=600&q=80',
    stat: '85M',
    description: 'Nigerians lack grid access',
  },
  {
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80',
    stat: '$B',
    description: 'Lost annually to energy poverty',
  },
];

const rootCauses = [
  'Aging Grid Infrastructure',
  'Rural Inaccessibility',
  'High Connection Costs',
  'Unreliable Supply',
];

export default function ProblemSection() {
  return (
    <section id="problem" className="py-16 md:py-24 bg-sky-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The Energy Crisis in Africa
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Millions of Africans live without reliable electricity, limiting
            economic opportunity and quality of life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.stat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {rootCauses.map((cause) => (
            <span
              key={cause}
              className="bg-solar-100 text-solar-500 px-4 py-2 rounded-full text-sm font-medium"
            >
              {cause}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
