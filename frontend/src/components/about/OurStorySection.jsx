import React from 'react';
import { motion } from 'framer-motion';

const STORY_HIGHLIGHTS = [
  { label: 'Approach', value: 'Design-Led Engineering' },
  { label: 'Mindset', value: 'Built for Long-Term Growth' },
  { label: 'Standard', value: 'Global Agency Craft' },
];

export default function OurStorySection() {
  return (
    <div className="relative border-t border-[#02123B]/[0.06] bg-[#F7FAFF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
              OUR STORY
            </span>
            <h3 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl">
              Born From the Belief That Great Technology Deserves Great Design.
            </h3>

            <blockquote className="mt-8 border-l-2 border-[#0060FF] pl-5 text-base font-medium italic leading-relaxed text-[#02123B]/85">
              &ldquo;We don&apos;t just ship websites or campaigns—we architect
              digital foundations that help ambitious businesses stand out and
              scale with confidence.&rdquo;
            </blockquote>
          </motion.div>

          {/* Right Narrative & Editorial Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-base leading-relaxed text-[#52607A] sm:text-lg">
              VORQIX began with a clear observation: too many businesses were
              forced to choose between agencies that understood aesthetics and
              engineering teams that understood systems. We set out to bridge
              that divide under one roof.
            </p>
            <p className="text-base leading-relaxed text-[#52607A] sm:text-lg">
              Today, our multidisciplinary team unites brand strategists, UI/UX
              designers, full-stack engineers, and digital growth specialists.
              Every engagement—whether a flagship web platform, custom software
              product, or multi-channel marketing engine—is shaped by clarity,
              precision, and measurable business momentum.
            </p>

            {/* Editorial Highlight Strip */}
            <div className="mt-8 grid gap-4 pt-4 sm:grid-cols-3">
              {STORY_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-[#02123B]/[0.07] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0060FF]/30"
                >
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#0060FF] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-sm font-bold text-[#02123B]">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
