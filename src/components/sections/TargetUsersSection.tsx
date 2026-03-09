'use client';

import { motion } from 'framer-motion';
import UserCard from '@/components/ui/UserCard';

const users = [
  {
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80',
    name: 'Amara',
    role: 'Solar Household',
    benefit: 'Earn $50-200 monthly by selling excess solar energy to neighbors',
  },
  {
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
    name: 'Emmanuel',
    role: 'Small Business',
    benefit: 'Reduce energy costs by 40% while supporting local solar producers',
  },
  {
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80',
    name: 'Village Collective',
    role: 'Rural Community',
    benefit: 'Bring reliable electricity to off-grid communities through shared solar',
  },
];

export default function TargetUsersSection() {
  return (
    <section className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Who PowerShare Is For
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Creating energy independence for households, businesses, and communities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {users.map((user, index) => (
            <motion.div
              key={user.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <UserCard {...user} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
