import React from 'react';
import { motion } from 'framer-motion';

const TECH_STACK = [
  {
    name: 'React',
    color: '#61DAFB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#0088CC" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2.2" fill="#0088CC" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    color: '#339933',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
          stroke="#339933"
          strokeWidth="1.8"
          fill="#339933"
          fillOpacity="0.12"
        />
        <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#339933">
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'Express',
    color: '#111827',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="#111827" strokeWidth="1.6" />
        <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#111827">
          EX
        </text>
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    color: '#47A248',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 2.5C12 2.5 17 7.5 17 13C17 17 14.5 19.5 12 21.5C9.5 19.5 7 17 7 13C7 7.5 12 2.5 12 2.5Z"
          fill="#47A248"
          fillOpacity="0.2"
          stroke="#47A248"
          strokeWidth="1.6"
        />
        <line x1="12" y1="8" x2="12" y2="21" stroke="#47A248" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: 'Python',
    color: '#3776AB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 3C8.5 3 8.5 5 8.5 6.5V8.5H13.5V9.5H6.5C4.5 9.5 3 11 3 13.5C3 16 4.5 17.5 6.5 17.5H8V15C8 13.2 9.3 12 11 12H14.5C15.9 12 17 10.9 17 9.5V6.5C17 4.5 15.5 3 12 3Z"
          fill="#3776AB"
        />
        <path
          d="M12 21C15.5 21 15.5 19 15.5 17.5V15.5H10.5V14.5H17.5C19.5 14.5 21 13 21 10.5C21 8 19.5 6.5 17.5 6.5H16V9C16 10.8 14.7 12 13 12H9.5C8.1 12 7 13.1 7 14.5V17.5C7 19.5 8.5 21 12 21Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'PHP',
    color: '#777BB4',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" fillOpacity="0.18" stroke="#777BB4" strokeWidth="1.6" />
        <text x="12" y="14.2" textAnchor="middle" fontSize="7" fontWeight="700" fill="#4F5B93">
          PHP
        </text>
      </svg>
    ),
  },
  {
    name: 'Django',
    color: '#092E20',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#092E20" />
        <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">
          dj
        </text>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    color: '#02123B',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#02123B" />
        <path d="M8.5 16V8L16.5 17.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="15.5" y1="8" x2="15.5" y2="13" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function TechStackStrip() {
  const items = [...TECH_STACK, ...TECH_STACK];

  return (
    <motion.section
      aria-label="Technology Stack"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden border-y border-[#02123B]/[0.07] bg-white py-9"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-5 text-center">
        <p className="font-display text-xs font-bold tracking-[0.22em] text-[#0060FF] uppercase">
          Our Tech Stack
        </p>
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

      {/* Continuous Right-to-Left Marquee */}
      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex shrink-0 items-center gap-4 pr-4 whitespace-nowrap"
        >
          {items.map((tech, idx) => (
            <motion.div
              key={`${tech.name}-${idx}`}
              whileHover={{ scale: 1.07 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#02123B]/10 bg-[#F2F7FF] px-5 py-2.5 shadow-xs cursor-default"
            >
              {tech.icon}
              <span className="font-display text-sm font-semibold tracking-wide text-[#02123B]">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
