import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Sparkles } from 'lucide-react';
import { SAMPLE_PROJECTS } from '../data/agencyData';

export default function FeaturedWorkSection({ onOpenInquiry }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="work" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0060FF] uppercase">
              OUR PORTFOLIO
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#02123B] leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
              Selected Work. Real Creativity.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52607A]">
            Illustrative sample concepts showcasing VORQIX design standards,
            engineering architecture, and digital brand direction.
          </p>
        </motion.div>

        {/* Project Showcase Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {SAMPLE_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.7,
                delay: (index % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-[#02123B]/[0.07] bg-[#F2F7FF] transition-all duration-400 hover:-translate-y-1.5 hover:border-[#0060FF]/35 hover:shadow-[0_26px_60px_-18px_rgba(2,18,59,0.12)]"
            >
              {/* Image Reveal Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5EEFB]">
                <motion.img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Clear Sample Project Label */}
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/94 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#02123B] uppercase shadow-sm backdrop-blur-md border border-[#02123B]/[0.06]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0060FF]" />
                  {project.badge}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between bg-white p-7 sm:p-8">
                <div>
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#0060FF] uppercase">
                    {project.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#02123B]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52607A] sm:text-[15px]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between pt-5 border-t border-[#02123B]/[0.06]">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#02123B] transition-colors duration-200 group-hover:text-[#0060FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] rounded"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <span className="text-xs font-medium text-[#52607A]">
                    Concept Showcase
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Sample Project Preview Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02123B]/55 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#02123B]/[0.07]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F2F7FF]">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#02123B] shadow-md backdrop-blur-md transition hover:bg-white cursor-pointer"
                  aria-label="Close project preview"
                >
                  <X className="h-5 w-5" />
                </button>
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/94 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#02123B] uppercase shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#0060FF]" />
                  {activeProject.badge}
                </span>
              </div>

              <div className="p-7 sm:p-9">
                <span className="text-xs font-semibold tracking-[0.15em] text-[#0060FF] uppercase">
                  {activeProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-extrabold text-[#02123B] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#52607A] sm:text-base">
                  {activeProject.overview}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.scope.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F2F7FF] px-3.5 py-1.5 text-xs font-medium text-[#02123B] border border-[#02123B]/[0.06]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#02123B]/[0.07] pt-6">
                  <p className="text-xs text-[#52607A]">
                    Note: This is an illustrative sample concept by VORQIX.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeProject.category;
                      setActiveProject(null);
                      onOpenInquiry(cat);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0060FF] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0046C7] cursor-pointer"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
