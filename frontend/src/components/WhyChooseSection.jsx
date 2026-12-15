import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, Compass, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/agencyData';

const FEATURE_ICONS = {
  Sparkles,
  Cpu,
  Compass,
  ShieldCheck,
};

export default function WhyChooseSection() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Positioning Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
              WHY CHOOSE VORQIX
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl lg:text-[2.65rem]">
              Built on Precision, Creativity &amp; Partnership.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#52607A] sm:text-lg">
              We unite strategic design, dependable software engineering, and
              modern digital marketing so every initiative moves your business
              forward with clarity.
            </p>

            {/* Clean decorative badge strip */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#02123B]/[0.07] bg-[#F2F7FF] px-5 py-3.5">
              <div className="h-2.5 w-2.5 rounded-full bg-[#0060FF]" />
              <span className="text-xs font-semibold tracking-wide text-[#02123B]">
                Innovate · Build · Transform
              </span>
            </div>
          </motion.div>

          {/* Right Column: Clean 2-Column Feature Grid */}
          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.iconName] || Sparkles;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-[24px] border border-[#02123B]/[0.07] bg-[#F2F7FF]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0060FF]/35 hover:bg-white hover:shadow-[0_20px_48px_-16px_rgba(2,18,59,0.09)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0060FF] shadow-sm border border-[#02123B]/[0.06] transition-colors duration-300 group-hover:bg-[#0060FF] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-[#02123B]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52607A]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
