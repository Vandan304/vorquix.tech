import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand your brand, audience, goals, and technical landscape.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Define the architecture, roadmap, and measurable growth strategy.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Craft intuitive interfaces, brand systems, and interactive prototypes.',
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Engineer clean, scalable, and thoroughly tested digital solutions.',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'Launch seamlessly with ongoing optimization and dedicated support.',
  },
];

export default function AboutProcessSection() {
  const containerRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-t border-[#02123B]/[0.06] bg-[#F2F7FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
            HOW WE WORK
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl">
            Five Disciplined Steps From Vision to Delivery.
          </h3>
        </motion.div>

        <div className="relative mt-14">
          {/* Desktop Timeline Progress Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[27px] hidden lg:block h-[2px] bg-[#02123B]/[0.08]"
          >
            <div
              ref={progressLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#02123B] via-[#0060FF] to-[#0099FF]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {ABOUT_PROCESS_STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col"
              >
                <div className="relative z-10 flex items-center gap-3 lg:mb-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#02123B]/[0.08] bg-white font-display text-base font-extrabold text-[#0060FF] shadow-sm transition-all duration-300 group-hover:border-[#0060FF] group-hover:bg-[#0060FF] group-hover:text-white group-hover:shadow-[0_12px_24px_rgba(0,96,255,0.28)]">
                    {item.step}
                  </div>
                </div>

                <div className="mt-4 lg:mt-0 flex-1 rounded-2xl border border-[#02123B]/[0.06] bg-white p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#0060FF]/30 group-hover:shadow-[0_18px_40px_-14px_rgba(2,18,59,0.08)]">
                  <h4 className="font-display text-lg font-bold text-[#02123B]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#52607A]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
