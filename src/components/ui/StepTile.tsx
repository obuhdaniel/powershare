'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface StepTileProps {
  number: number;
  image: string;
  title: string;
  description: string;
  index: number;
}

export default function StepTile({ number, image, title, description, index }: StepTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex-shrink-0 w-48 md:w-auto"
    >
      <div className="relative bg-slate-800/50 rounded-2xl p-4 md:p-6 backdrop-blur-sm border border-slate-700">
        <div className="absolute -top-3 -left-3 w-8 h-8 bg-solar-400 rounded-full flex items-center justify-center text-slate-900 font-bold text-sm">
          {number}
        </div>
        
        <div className="relative h-32 w-full mb-4 rounded-lg overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 192px, 250px"
          />
        </div>
        
        <h3 className="font-bold text-white text-sm md:text-base mb-1">{title}</h3>
        <p className="text-slate-400 text-xs md:text-sm">{description}</p>
      </div>
      
      {index < 4 && (
        <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-px border-t-2 border-dashed border-slate-600" />
      )}
    </motion.div>
  );
}
