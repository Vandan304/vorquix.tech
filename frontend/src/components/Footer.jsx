import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import VorquixLogo from './VorquixLogo';
import { FOOTER_QUICK_LINKS, FOOTER_SERVICES } from '../data/agencyData';

const SOCIAL_PLACEHOLDERS = [
  { label: 'LinkedIn', href: '#contact' },
  { label: 'Instagram', href: '#contact' },
  { label: 'X / Twitter', href: '#contact' },
  { label: 'Dribbble', href: '#contact' },
];

export default function Footer() {
  const handleSmoothScroll = (e, href) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[#02123B]/[0.07] bg-[#F2F7FF] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <VorquixLogo variant="horizontal" size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#52607A]">
              VORQIX is your global IT partner providing website development,
              social media marketing, digital marketing, SEO and custom software
              solutions.
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {SOCIAL_PLACEHOLDERS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => handleSmoothScroll(e, social.href)}
                  title={`${social.label} (Placeholder)`}
                  className="inline-flex items-center gap-1 rounded-full border border-[#02123B]/10 bg-white px-3.5 py-1.5 text-xs font-medium text-[#02123B] transition hover:border-[#0060FF]/45 hover:text-[#0060FF]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#02123B] uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="text-sm text-[#52607A] transition-colors hover:text-[#0060FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#02123B] uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    onClick={(e) => handleSmoothScroll(e, service.href)}
                    className="text-sm text-[#52607A] transition-colors hover:text-[#0060FF]"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#02123B] uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#52607A]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0060FF]" />
                <span>[Email Address Placeholder]</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0060FF]" />
                <span>[Phone Number Placeholder]</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0060FF]" />
                <span>[Studio Location Placeholder]</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#02123B]/[0.08] pt-8 sm:flex-row">
          <p className="text-xs text-[#52607A]">
            © 2026 VORQIX. All Rights Reserved.
          </p>
          <p className="text-xs font-medium tracking-wide text-[#52607A]">
            Innovate · Build · Transform
          </p>
        </div>
      </div>
    </footer>
  );
}
