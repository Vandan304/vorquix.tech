import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Share2,
  TrendingUp,
  Code2,
  Layers,
  ArrowUpRight,
  X,
  Check,
} from 'lucide-react';
import { SERVICES } from '../data/agencyData';

const SERVICE_ICONS = {
  Globe,
  Share2,
  TrendingUp,
  Code2,
  Layers,
};

export default function ServicesSection({ onStartWithService }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="relative bg-[#F2F7FF] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
            WHAT WE DO
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
            Everything Your Business Needs To Grow Digitally.
          </h2>
        </motion.div>

        {/* 5 Interactive Service Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName] || Globe;
            const isWideOnLg = index === 3 || index === 4;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#02123B]/[0.06] bg-white p-8 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#0060FF]/35 hover:shadow-[0_24px_54px_-16px_rgba(2,18,59,0.1)] ${
                  isWideOnLg && index === 3 ? 'lg:col-span-1' : ''
                }`}
              >
                {/* Subtle Hover Gradient Accent */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.accentGradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#F2F7FF] text-[#0060FF] border border-[#02123B]/[0.05] transition-all duration-300 group-hover:bg-[#0060FF] group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(0,96,255,0.3)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-sm font-bold tracking-widest text-[#52607A]/60 transition-colors duration-300 group-hover:text-[#0060FF]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-bold tracking-tight text-[#02123B]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#52607A] sm:text-[15px]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="relative mt-8 pt-5 border-t border-[#02123B]/[0.06]">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#02123B] transition-colors duration-200 group-hover:text-[#0060FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] rounded"
                  >
                    <span>Explore service</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}

          {/* 6th Balanced Studio Card for Grid Harmony on 3-col Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-[#02123B] via-[#041B52] to-[#062B7A] p-8 text-white shadow-[0_24px_54px_-16px_rgba(2,18,59,0.34)]"
          >
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-2xl opacity-50"
              style={{
                background: 'radial-gradient(circle, #0099FF 0%, transparent 70%)',
              }}
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#7CC4FF] uppercase">
                TAILORED SOLUTIONS
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold leading-snug">
                Need a custom digital roadmap?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Combine web engineering, brand design, and growth marketing into
                one cohesive engagement built around your goals.
              </p>
            </div>
            <div className="relative mt-8">
              <button
                type="button"
                onClick={() => onStartWithService('Custom Digital Roadmap')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0060FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(0,96,255,0.35)] transition-all duration-300 hover:bg-[#0099FF] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Discuss Your Needs</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02123B]/55 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl border border-[#02123B]/[0.06]"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#52607A] transition hover:bg-[#F2F7FF] hover:text-[#02123B] cursor-pointer"
                aria-label="Close service details"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="text-xs font-bold tracking-[0.18em] text-[#0060FF] uppercase">
                Service {selectedService.number}
              </span>
              <h3
                id="service-modal-title"
                className="mt-2 font-display text-2xl font-extrabold text-[#02123B]"
              >
                {selectedService.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52607A]">
                {selectedService.shortDescription}
              </p>

              <div className="mt-6 space-y-3 rounded-2xl bg-[#F2F7FF] p-5">
                <p className="text-xs font-bold tracking-wider text-[#02123B] uppercase">
                  Core Capabilities
                </p>
                {selectedService.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#02123B]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0060FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full px-5 py-2.5 text-sm font-medium text-[#52607A] transition hover:bg-[#F2F7FF] hover:text-[#02123B] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onStartWithService(title);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0060FF] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0046C7] cursor-pointer"
                >
                  <span>Start With {selectedService.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
