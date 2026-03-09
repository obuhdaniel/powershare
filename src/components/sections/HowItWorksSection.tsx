'use client';

import { motion } from 'framer-motion';
import StepTile from '@/components/ui/StepTile';

const steps = [
  {
    number: 1,
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf2f26f?w=400&q=80',
    title: 'Install Smart Meter',
    description: 'Connect your solar system to our smart meter',
  },
  {
    number: 2,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80',
    title: 'Set Your Terms',
    description: 'Define your price and availability',
  },
  {
    number: 3,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80',
    title: 'List Excess Energy',
    description: 'Publish your available power to the marketplace',
  },
  {
    number: 4,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&q=80',
    title: 'Connect with Buyers',
    description: 'Match with local energy consumers',
  },
  {
    number: 5,
    image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=400&q=80',
    title: 'Get Paid',
    description: 'Receive secure mobile payments instantly',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Turn your rooftop solar into income in five simple steps
          </p>
        </motion.div>

        <div className="flex overflow-x-auto gap-4 pb-4 md:grid md:grid-cols-5 md:gap-6 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {steps.map((step, index) => (
            <StepTile key={step.number} {...step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
