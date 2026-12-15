import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

const CARDS = [
  {
    id: 'mission',
    eyebrow: 'OUR MISSION',
    title: 'Empowering Growth Through Purposeful Digital Craft.',
    description:
      'To partner with forward-thinking businesses and transform complex challenges into intuitive digital experiences, dependable software, and measurable market momentum.',
    icon: Target,
    accent: 'from-[#0060FF] to-[#0099FF]',
  },
  {
    id: 'vision',
    eyebrow: 'OUR VISION',
    title: 'Setting the Benchmark for Creative & Technical Excellence.',
    description:
      'To be the trusted global IT and creative partner known for shaping category-defining brands, resilient digital products, and human-centered innovation.',
    icon: Eye,
    accent: 'from-[#02123B] to-[#0060FF]',
  },
];

export default function MissionVisionSection() {
  return (
    <div className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 md:grid-cols-2">
          {CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[28px] border border-[#02123B]/[0.07] bg-[#F7FAFF] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#0060FF]/35 hover:bg-white hover:shadow-[0_24px_54px_-18px_rgba(2,18,59,0.1)]"
              >
                {/* Top subtle gradient bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
                    {card.eyebrow}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0060FF] border border-[#02123B]/[0.06] shadow-xs transition-colors duration-300 group-hover:bg-[#0060FF] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-7 font-display text-2xl font-extrabold tracking-tight text-[#02123B] leading-snug">
                  {card.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#52607A] sm:text-base">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
