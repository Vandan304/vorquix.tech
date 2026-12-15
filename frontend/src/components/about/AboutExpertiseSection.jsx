import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Megaphone,
  Share2,
  Search,
  Code2,
  Layers,
} from 'lucide-react';

const EXPERTISE_ITEMS = [
  {
    title: 'Web Development',
    description:
      'High-performing websites, e-commerce platforms, and responsive web applications engineered for speed and conversion.',
    icon: Globe,
  },
  {
    title: 'Digital Marketing',
    description:
      'Full-funnel acquisition strategies, campaign positioning, and analytics built to turn attention into measurable growth.',
    icon: Megaphone,
  },
  {
    title: 'Social Media Marketing',
    description:
      'Cohesive editorial calendars, creative visual storytelling, and audience-building campaigns across social platforms.',
    icon: Share2,
  },
  {
    title: 'SEO',
    description:
      'Technical search architecture, semantic optimization, and content strategies that elevate organic visibility.',
    icon: Search,
  },
  {
    title: 'Software Development',
    description:
      'Custom business software, SaaS portals, API integrations, and workflow automation tailored to your operations.',
    icon: Code2,
  },
  {
    title: 'UI/UX',
    description:
      'Human-centered research, modular design systems, and refined digital interfaces crafted for effortless usability.',
    icon: Layers,
  },
];

export default function AboutExpertiseSection() {
  return (
    <div className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
              OUR EXPERTISE
            </span>
            <h3 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl">
              Multidisciplinary Capabilities Under One Roof.
            </h3>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52607A]">
            Six core disciplines working in harmony—from brand experience to
            scalable software and organic growth.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[24px] border border-[#02123B]/[0.07] bg-[#F7FAFF]/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0060FF]/35 hover:bg-white hover:shadow-[0_20px_48px_-16px_rgba(2,18,59,0.09)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0060FF] border border-[#02123B]/[0.06] shadow-xs transition-all duration-300 group-hover:bg-[#0060FF] group-hover:text-white group-hover:shadow-[0_10px_22px_rgba(0,96,255,0.28)]">
                  <Icon className="h-5 w-5" />
                </div>

                <h4 className="mt-6 font-display text-lg font-bold text-[#02123B]">
                  {item.title}
                </h4>

                <p className="mt-2.5 text-sm leading-relaxed text-[#52607A]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
