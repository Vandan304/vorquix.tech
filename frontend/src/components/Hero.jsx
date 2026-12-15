import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Sparkles, Layers, Code2, Globe } from 'lucide-react';

export default function Hero({ onOpenInquiry }) {
  const visualRef = useRef(null);
  const floatARef = useRef(null);
  const floatBRef = useRef(null);
  const floatCRef = useRef(null);
  const orbitRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(floatARef.current, {
        y: -16,
        x: 6,
        rotation: 2.5,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(floatBRef.current, {
        y: 14,
        x: -8,
        rotation: -3,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.4,
      });

      gsap.to(floatCRef.current, {
        y: -12,
        rotation: 4,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.8,
      });

      gsap.to(orbitRef.current, {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
      });
    }, visualRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(visualRef.current.querySelector('.parallax-layer'), {
      x: relX * 18,
      y: relY * 14,
      duration: 0.7,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!visualRef.current) return;
    gsap.to(visualRef.current.querySelector('.parallax-layer'), {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  };

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.11,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle architectural grid & ambient gradients */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-75" />
      <div
        className="pointer-events-none absolute -top-40 right-[-8%] h-[560px] w-[560px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,96,255,0.18) 0%, rgba(0,153,255,0.1) 45%, rgba(255,255,255,0) 75%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-[-6%] h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,96,255,0.13) 0%, rgba(242,247,255,0) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 xl:col-span-6"
          >
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#0060FF]/20 bg-[#F2F7FF] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#0060FF]" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#0060FF] uppercase">
                YOUR GLOBAL IT PARTNER
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#02123B] leading-[1.08] sm:text-5xl lg:text-[3.65rem]"
            >
              We Build{' '}
              <span className="text-vorquix-gradient inline-block">
                Digital Experiences
              </span>{' '}
              That Move Businesses Forward.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#52607A] sm:text-lg"
            >
              We combine creative thinking, modern technology and strategic
              marketing to help businesses build their digital presence and grow.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={scrollToServices}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0060FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(0,96,255,0.28)] transition-all duration-300 hover:bg-[#0046C7] hover:shadow-[0_16px_34px_rgba(0,96,255,0.38)] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] focus-visible:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center gap-2 rounded-full border border-[#02123B]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#02123B] transition-all duration-300 hover:border-[#0060FF]/45 hover:bg-[#F2F7FF] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] focus-visible:ring-offset-2"
              >
                <span>Start a Project</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Abstract 3D Glassmorphic Visual */}
          <motion.div
            ref={visualRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6 xl:col-span-6"
            aria-hidden="true"
          >
            <div className="parallax-layer relative mx-auto aspect-[4/3.6] max-w-[540px] select-none">
              {/* Soft backdrop aura */}
              <div
                className="absolute inset-6 rounded-[40px] blur-2xl opacity-70"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(0,96,255,0.18) 0%, rgba(0,153,255,0.14) 55%, rgba(242,247,255,0.7) 100%)',
                }}
              />

              {/* Rotating Orbital Ring SVG */}
              <div
                ref={orbitRef}
                className="pointer-events-none absolute inset-4 flex items-center justify-center"
              >
                <svg viewBox="0 0 400 400" className="h-full w-full opacity-55">
                  <circle
                    cx="200"
                    cy="200"
                    r="165"
                    fill="none"
                    stroke="url(#heroOrbitGrad)"
                    strokeWidth="1.2"
                    strokeDasharray="8 10"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="122"
                    fill="none"
                    stroke="rgba(0,96,255,0.22)"
                    strokeWidth="1"
                  />
                  <circle cx="365" cy="200" r="5" fill="#0060FF" />
                  <circle cx="78" cy="200" r="4" fill="#0099FF" />
                  <defs>
                    <linearGradient id="heroOrbitGrad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0060FF" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#0099FF" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Central 3D Glassmorphic Core Card */}
              <div className="glass-panel absolute left-1/2 top-1/2 w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#02123B]/[0.07] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0060FF]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0099FF]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#02123B]/15" />
                  </div>
                  <span className="rounded-full bg-[#0060FF]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#0060FF] uppercase">
                    VORQIX STUDIO
                  </span>
                </div>

                {/* Abstract 3D Geometric Polyhedron + Minimal Interface Nodes */}
                <div className="mt-5 grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-5 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#02123B] via-[#041B52] to-[#062B7A] p-4 shadow-inner">
                    <svg viewBox="0 0 120 120" className="h-24 w-24">
                      <defs>
                        <linearGradient id="prismFace1" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#0060FF" />
                          <stop offset="100%" stopColor="#0099FF" />
                        </linearGradient>
                        <linearGradient id="prismFace2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#0060FF" stopOpacity="0.45" />
                        </linearGradient>
                      </defs>
                      {/* Isometric 3D Crystal */}
                      <polygon points="60,12 102,38 60,64 18,38" fill="url(#prismFace2)" />
                      <polygon points="18,38 60,64 60,108 18,82" fill="url(#prismFace1)" opacity="0.92" />
                      <polygon points="102,38 60,64 60,108 102,82" fill="#0046C7" opacity="0.8" />
                      <polyline
                        points="60,12 102,38 102,82 60,108 18,82 18,38 60,12"
                        fill="none"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  <div className="col-span-7 space-y-3">
                    <div className="rounded-xl bg-[#F2F7FF] p-3 border border-[#02123B]/[0.05]">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#02123B]">Design System</span>
                        <Sparkles className="h-3.5 w-3.5 text-[#0060FF]" />
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#02123B]/10">
                        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#0060FF] to-[#0099FF]" />
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#F2F7FF] p-3 border border-[#02123B]/[0.05]">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#02123B]">Engineering &amp; SEO</span>
                        <Code2 className="h-3.5 w-3.5 text-[#0099FF]" />
                      </div>
                      <div className="mt-2 flex gap-1.5">
                        <span className="h-1.5 w-1/2 rounded-full bg-[#0060FF]" />
                        <span className="h-1.5 w-1/3 rounded-full bg-[#0099FF]/45" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom subtle waveform bar */}
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#F2F7FF]/90 px-4 py-3 border border-[#02123B]/[0.05]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0060FF]/12 text-[#0060FF]">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[11px] font-semibold text-[#02123B]">Innovate · Build · Transform</p>
                      <p className="text-[10px] text-[#52607A]">Web · Software · Growth</p>
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-5">
                    <span className="w-1 h-2 rounded-full bg-[#0060FF]/40" />
                    <span className="w-1 h-3.5 rounded-full bg-[#0060FF]/65" />
                    <span className="w-1 h-5 rounded-full bg-[#0060FF]" />
                    <span className="w-1 h-3 rounded-full bg-[#0099FF]/85" />
                    <span className="w-1 h-4 rounded-full bg-[#0060FF]/75" />
                  </div>
                </div>
              </div>

              {/* Floating Geometric 3D Sphere Top-Left */}
              <div
                ref={floatARef}
                className="glass-panel absolute left-2 top-5 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0060FF] to-[#0099FF] text-white shadow-sm">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#02123B]">UI/UX Craft</p>
                  <p className="text-[11px] text-[#52607A]">Brand &amp; Product</p>
                </div>
              </div>

              {/* Floating Abstract 3D Sphere Top-Right */}
              <div
                ref={floatCRef}
                className="absolute right-4 top-8 h-16 w-16 rounded-2xl rotate-12 shadow-[0_18px_36px_rgba(0,96,255,0.28)]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(0,96,255,0.94) 0%, rgba(0,153,255,0.88) 100%)',
                }}
              >
                <div className="h-full w-full rounded-2xl border border-white/40 bg-white/10 backdrop-blur-sm" />
              </div>

              {/* Floating Glass Pill Bottom-Right */}
              <div
                ref={floatBRef}
                className="glass-panel absolute bottom-4 right-2 flex items-center gap-3 rounded-2xl px-4 py-3"
              >
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#02123B] text-white">
                  <span className="h-2 w-2 rounded-full bg-[#0099FF]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#02123B]">Scalable Code</p>
                  <p className="text-[11px] text-[#52607A]">Modern Stack</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
