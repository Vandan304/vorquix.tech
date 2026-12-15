import React from 'react';
import { motion } from 'framer-motion';

const PHRASES = [
  'CREATIVE THINKING.',
  'SMART TECHNOLOGY.',
  'MEANINGFUL DIGITAL EXPERIENCES.',
];

export default function ExpertiseStrip() {
  return (
    <section
      aria-label="Core Expertise"
      className="relative overflow-hidden border-y border-[#02123B]/[0.07] bg-[#F2F7FF] py-5"
    >
      {/* Desktop & Tablet Clean Kinetic Strip */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex items-center justify-center gap-6 lg:gap-10 text-center"
        >
          {PHRASES.map((phrase, index) => (
            <React.Fragment key={phrase}>
              <span className="font-display text-xs lg:text-sm font-bold tracking-[0.2em] text-[#02123B]/85 uppercase">
                {phrase}
              </span>
              {index < PHRASES.length - 1 && (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#0060FF]"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Mobile Smooth Continuous Ticker */}
        <div className="md:hidden flex overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="flex shrink-0 items-center gap-6 pr-6 whitespace-nowrap"
          >
            {[...PHRASES, ...PHRASES].map((phrase, idx) => (
              <React.Fragment key={`${phrase}-${idx}`}>
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#02123B]/85 uppercase">
                  {phrase}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0060FF]" aria-hidden="true" />
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
