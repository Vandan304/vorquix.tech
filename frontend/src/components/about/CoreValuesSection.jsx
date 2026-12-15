import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Lightbulb, Users, Award } from 'lucide-react';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Creativity',
    description:
      'Original thinking and expressive design systems that give every brand a distinct, memorable voice.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Innovation',
    description:
      'Forward-looking architectures, modern frameworks, and smart automation built for what comes next.',
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'Collaboration',
    description:
      'Transparent, responsive partnership—working alongside your team as an extension of your business.',
    icon: Users,
  },
  {
    number: '04',
    title: 'Excellence',
    description:
      'Uncompromising attention to code quality, visual polish, performance, and measurable outcomes.',
    icon: Award,
  },
];

export default function CoreValuesSection() {
  return (
    <div className="border-y border-[#02123B]/[0.06] bg-[#F7FAFF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
            CORE VALUES
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl">
            Principles That Guide Every Project.
          </h3>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-[24px] border border-[#02123B]/[0.07] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0060FF]/35 hover:shadow-[0_20px_48px_-16px_rgba(2,18,59,0.1)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F7FF] text-[#0060FF] border border-[#02123B]/[0.05] transition-colors duration-300 group-hover:bg-[#0060FF] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-widest text-[#52607A]/60 transition-colors group-hover:text-[#0060FF]">
                    {value.number}
                  </span>
                </div>

                <h4 className="mt-6 font-display text-xl font-bold text-[#02123B]">
                  {value.title}
                </h4>

                <p className="mt-2.5 text-sm leading-relaxed text-[#52607A]">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
