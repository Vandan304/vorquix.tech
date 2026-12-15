import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import VorquixLogo from './VorquixLogo';
import { NAV_LINKS } from '../data/agencyData';

export default function Navbar({ onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/94 backdrop-blur-md shadow-[0_8px_30px_rgba(2,18,59,0.06)] border-b border-[#02123B]/[0.06] py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left: VORQIX Logo */}
        <VorquixLogo variant="horizontal" size="md" />

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="group relative py-1 text-sm font-medium text-[#02123B]/80 transition-colors duration-200 hover:text-[#02123B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] rounded"
            >
              {link.label}
              <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#0060FF] to-[#0099FF] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right: Let's Talk Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#02123B] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(2,18,59,0.16)] transition-all duration-300 hover:bg-[#0060FF] hover:shadow-[0_10px_25px_rgba(0,96,255,0.3)] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#02123B]/10 bg-white/85 p-2.5 text-[#02123B] backdrop-blur-sm transition hover:bg-[#F2F7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-full left-0 right-0 border-b border-[#02123B]/10 bg-white/98 backdrop-blur-xl shadow-xl px-6 py-6"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#02123B] transition hover:bg-[#F2F7FF] hover:text-[#0060FF]"
                >
                  {link.label}
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0060FF] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0046C7]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
