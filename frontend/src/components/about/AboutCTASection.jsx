import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutCTASection({ onOpenInquiry }) {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#02123B] via-[#041B52] to-[#062B7A] px-7 py-16 text-center shadow-[0_30px_70px_-20px_rgba(2,18,59,0.4)] sm:px-14 sm:py-20"
        >
          {/* Ambient Blue & Violet Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(0,96,255,0.75) 0%, rgba(0,96,255,0) 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-20 h-88 w-88 rounded-full blur-3xl opacity-40"
            style={{
              background:
                'radial-gradient(circle, rgba(99,102,241,0.7) 0%, rgba(0,153,255,0) 70%)',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/10"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#7CC4FF] uppercase">
              PARTNER WITH VORQIX
            </span>

            <h3 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.025em] text-white leading-[1.14] sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something Meaningful Together.
            </h3>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Ready to elevate your digital presence with strategic design and
              modern engineering? Let&apos;s start a conversation.
            </p>

            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenInquiry?.()}
                className="group inline-flex items-center gap-3 rounded-full bg-[#0060FF] px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(0,96,255,0.45)] transition-all duration-300 hover:bg-[#0099FF] hover:shadow-[0_18px_40px_rgba(0,153,255,0.5)] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#02123B]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
