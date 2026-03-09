'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-36 scroll-mt-20 overflow-hidden bg-[#030805]"
    >
      {/* Background image */}
      <motion.div style={{ scale: imageScale }} className="absolute inset-0 z-0 origin-center">
        <Image
          src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1920&q=80"
          alt="Aerial solar farm at sunrise"
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
      </motion.div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030805] via-[#030805]/70 to-[#030805]/40 z-[1]" />

      {/* Glow orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#16a34a]/15 rounded-full blur-[100px] pointer-events-none z-[2]" />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[300px] bg-[#fbbf24]/10 rounded-full blur-[80px] pointer-events-none z-[2]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-[#4ade80]/25 bg-[#4ade80]/5 text-[#4ade80] text-xs font-semibold tracking-widest uppercase"
        >
          <Sparkles size={12} />
          Shape the Future
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-black text-white leading-[0.95] tracking-tight mb-6"
          style={{
            fontFamily: 'var(--font-plus-jakarta, sans-serif)',
            fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
          }}
        >
          Build the Future of
          <br />
          <span className="bg-gradient-to-r from-[#4ade80] via-[#86efac] to-[#fbbf24] bg-clip-text text-transparent">
            Community Energy
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-slate-400 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Join thousands of early adopters transforming Africa&apos;s energy landscape —
          one kilowatt at a time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <a
            href="#"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-black text-[#030805] overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(251,191,36,0.35)] hover:scale-[1.02]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b]" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#fde68a] to-[#fbbf24] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative tracking-tight">Join Early Access</span>
            <ArrowRight size={16} className="relative group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-2xl font-semibold text-white border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 backdrop-blur-sm transition-all duration-300"
          >
            Partner With Us
          </a>
        </motion.div>

        {/* Email Capture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="max-w-md mx-auto"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-[#16a34a]/15 border border-[#4ade80]/30 text-[#4ade80] font-semibold text-base"
            >
              <span className="text-xl">🌞</span>
              You&apos;re on the list! We&apos;ll be in touch.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="relative">
              {/* Glow ring on focus */}
              <div
                className={`absolute -inset-px rounded-2xl transition-all duration-300 pointer-events-none ${
                  focused
                    ? 'bg-gradient-to-r from-[#4ade80]/40 via-[#4ade80]/20 to-[#fbbf24]/30 blur-sm'
                    : 'opacity-0'
                }`}
              />
              <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm overflow-hidden transition-all duration-300 focus-within:border-[#4ade80]/50">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-5 py-4 bg-transparent text-white placeholder-slate-600 text-sm focus:outline-none"
                />
                <div className="pr-2">
                  <button
                    type="submit"
                    className="group relative overflow-hidden px-5 py-2.5 rounded-xl font-semibold text-sm text-[#030805] transition-all duration-200 hover:scale-[1.02]"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#4ade80] to-[#86efac]" />
                    <span className="relative">Subscribe</span>
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-3">
                No spam, ever. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}