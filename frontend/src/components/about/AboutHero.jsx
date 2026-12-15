import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Layers, Sparkles, Cpu, Globe } from 'lucide-react';

export default function AboutHero({ onOpenInquiry }) {
  const compositionRef = useRef(null);
  const floatPrimaryRef = useRef(null);
  const floatSecondaryRef = useRef(null);
  const floatOrbRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(floatPrimaryRef.current, {
        y: -14,
        x: 6,
        rotation: 1.5,
        duration: 4.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(floatSecondaryRef.current, {
        y: 12,
        x: -6,
        rotation: -2,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.5,
      });

      gsap.to(floatOrbRef.current, {
        y: -10,
        scale: 1.05,
        duration: 3.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.3,
      });

      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: 'none',
      });
    }, compositionRef);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-14 sm:pb-28">
      {/* Subtle architectural grid & soft blue/violet ambient gradients */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70" />
      <div
        className="pointer-events-none absolute -top-28 right-[-6%] h-[460px] w-[460px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,96,255,0.18) 0%, rgba(99,102,241,0.12) 48%, rgba(255,255,255,0) 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Hero Copy & Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0060FF]/20 bg-[#F2F7FF] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#0060FF]" />
              <span className="text-xs font-bold tracking-[0.18em] text-[#0060FF] uppercase">
                ABOUT VORQIX
              </span>
            </div>

            <h2 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#02123B] leading-[1.1] sm:text-4xl lg:text-[3.1rem]">
              More Than Digital.{' '}
              <span className="text-vorquix-gradient inline-block">
                We Create What Comes Next.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#52607A] sm:text-lg">
              VORQIX is an international digital creative and engineering
              agency. We partner with ambitious brands to craft refined digital
              products, scalable software platforms, and growth-focused
              marketing ecosystems built for lasting relevance.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenInquiry?.()}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0060FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(0,96,255,0.28)] transition-all duration-300 hover:bg-[#0046C7] hover:shadow-[0_16px_34px_rgba(0,96,255,0.36)] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] focus-visible:ring-offset-2"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center gap-2 rounded-full border border-[#02123B]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#02123B] transition-all duration-300 hover:border-[#0060FF]/45 hover:bg-[#F2F7FF] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] focus-visible:ring-offset-2"
              >
                <span>Explore Capabilities</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Abstract Digital Composition (No Circular Logo) */}
          <motion.div
            ref={compositionRef}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
            aria-hidden="true"
          >
            <div className="relative mx-auto aspect-square max-w-[500px] overflow-hidden rounded-[32px] border border-[#02123B]/[0.08] bg-[#F7FAFF] p-7 sm:p-10 shadow-[0_24px_60px_-18px_rgba(2,18,59,0.1)]">
              {/* Soft blue & violet gradients */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full blur-3xl opacity-65"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0,96,255,0.26) 0%, rgba(99,102,241,0.18) 55%, transparent 100%)',
                }}
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-16 h-68 w-68 rounded-full blur-3xl opacity-55"
                style={{
                  background:
                    'radial-gradient(circle, rgba(124,92,255,0.2) 0%, rgba(0,153,255,0.14) 55%, transparent 100%)',
                }}
              />

              {/* Subtle grid pattern */}
              <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-85" />

              {/* Rotating dashed orbital geometry */}
              <div
                ref={ringRef}
                className="pointer-events-none absolute inset-8 flex items-center justify-center"
              >
                <svg viewBox="0 0 360 360" className="h-full w-full opacity-55">
                  <circle
                    cx="180"
                    cy="180"
                    r="150"
                    fill="none"
                    stroke="url(#aboutGeoRing)"
                    strokeWidth="1.2"
                    strokeDasharray="7 9"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="105"
                    fill="none"
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="1"
                  />
                  <circle cx="330" cy="180" r="4.5" fill="#0060FF" />
                  <circle cx="75" cy="180" r="4" fill="#6366F1" />
                  <defs>
                    <linearGradient id="aboutGeoRing" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0060FF" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Layered Translucent Glassmorphic Composition */}
              <div className="relative flex h-full w-full flex-col justify-between">
                {/* Top Status Pill */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#02123B] shadow-sm backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#0060FF] to-[#6366F1]" />
                    DIGITAL ARCHITECTURE
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0060FF]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6366F1]/55" />
                  </div>
                </div>

                {/* Centerpiece Translucent Glass Stack + Floating Geometric Shapes */}
                <div className="relative my-auto flex items-center justify-center py-6">
                  {/* Back Frosted Glass Layer */}
                  <div className="absolute h-48 w-64 -rotate-6 rounded-3xl border border-white/70 bg-white/45 shadow-lg backdrop-blur-md" />

                  {/* Main Translucent Glass Card */}
                  <div className="glass-panel relative w-[82%] max-w-[310px] rounded-3xl p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0060FF] to-[#6366F1] text-white shadow-md">
                        <Layers className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#0060FF]/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#0060FF] uppercase">
                        SYSTEMS × CRAFT
                      </span>
                    </div>

                    {/* Abstract Isometric Prism & Metric Bars */}
                    <div className="mt-5 flex items-center gap-4">
                      <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0">
                        <defs>
                          <linearGradient id="glassPrismA" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#0060FF" />
                            <stop offset="100%" stopColor="#6366F1" />
                          </linearGradient>
                          <linearGradient id="glassPrismB" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#93C5FD" />
                            <stop offset="100%" stopColor="#0060FF" />
                          </linearGradient>
                        </defs>
                        <polygon points="40,8 70,25 40,42 10,25" fill="url(#glassPrismB)" opacity="0.9" />
                        <polygon points="10,25 40,42 40,72 10,55" fill="url(#glassPrismA)" opacity="0.95" />
                        <polygon points="70,25 40,42 40,72 70,55" fill="#02123B" opacity="0.82" />
                      </svg>

                      <div className="flex-1 space-y-2.5">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#02123B]/10">
                          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#0060FF] to-[#0099FF]" />
                        </div>
                        <div className="h-2 w-4/5 overflow-hidden rounded-full bg-[#02123B]/10">
                          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#6366F1] to-[#0060FF]" />
                        </div>
                        <div className="flex items-center gap-1.5 pt-0.5">
                          <span className="h-1.5 w-6 rounded-full bg-[#0060FF]/45" />
                          <span className="h-1.5 w-10 rounded-full bg-[#6366F1]/40" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Geometric Pill Top-Left */}
                  <div
                    ref={floatPrimaryRef}
                    className="glass-panel absolute -left-2 -top-2 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-lg"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0060FF]/12 text-[#0060FF]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[11px] font-bold text-[#02123B]">Brand Craft</p>
                      <p className="text-[10px] text-[#52607A]">Visual Precision</p>
                    </div>
                  </div>

                  {/* Floating Geometric Gradient Cube Top-Right */}
                  <div
                    ref={floatOrbRef}
                    className="absolute -right-1 top-3 h-12 w-12 rotate-12 rounded-2xl border border-white/50 shadow-[0_14px_30px_rgba(0,96,255,0.28)]"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(0,96,255,0.92) 0%, rgba(99,102,241,0.88) 100%)',
                    }}
                  />

                  {/* Floating Glass Pill Bottom-Right */}
                  <div
                    ref={floatSecondaryRef}
                    className="glass-panel absolute -bottom-2 right-0 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-lg"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#02123B] text-white">
                      <Cpu className="h-4 w-4 text-[#7CC4FF]" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[11px] font-bold text-[#02123B]">Modern Stack</p>
                      <p className="text-[10px] text-[#52607A]">Global Scale</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Architectural Strip */}
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { idx: '01', label: 'Strategy', icon: Globe },
                    { idx: '02', label: 'Design', icon: Sparkles },
                    { idx: '03', label: 'Engineering', icon: Cpu },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/80 bg-white/80 px-3 py-2.5 text-center shadow-xs backdrop-blur-sm"
                    >
                      <p className="text-[10px] font-bold tracking-wider text-[#0060FF] uppercase">
                        {item.idx}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#02123B]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
