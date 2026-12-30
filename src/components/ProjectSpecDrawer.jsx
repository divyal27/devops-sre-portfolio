import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ShieldAlert, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import ArchitectureSchematic from './ArchitectureSchematic';

export default function ProjectSpecDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-[#141413]/55 flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-full bg-[#FAF9F5] border-l border-[#141413] overflow-y-auto flex flex-col"
          >
            {/* Sticky Spec Header */}
            <div className="sticky top-0 z-10 bg-[#FAF9F5] border-b border-[#D6D3C9] px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] mb-1">
                  <span className="px-2 py-0.5 bg-[#141413] text-[#FAF9F5] font-semibold">
                    {project.code}
                  </span>
                  <span className="text-[#E84A1A] font-semibold">
                    {project.trackCode}
                  </span>
                  <span className="text-[#7A776E] truncate">
                    / {project.repoName}
                  </span>
                </div>
                <h2
                  id="drawer-project-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#141413] leading-tight"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project specification"
                className="hit44 p-2 border border-[#D6D3C9] bg-[#F4F3EE] hover:border-[#141413] text-[#141413] transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 space-y-7 flex-1">
              {/* Direct GitHub CTA + Headline Metrics */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6D3C9]">
                <div className="flex flex-wrap gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="px-3 py-1.5 bg-[#F4F3EE] border border-[#D6D3C9] font-mono text-xs"
                    >
                      <span className="text-[#7A776E] mr-1.5">{m.label}:</span>
                      <span className="font-semibold text-[#141413]">{m.value}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E84A1A] text-[#FAF9F5] font-mono text-xs font-semibold tracking-wide hover:bg-[#CF3D11] transition-colors shrink-0"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>VIEW GITHUB REPO</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Executive Spec: Problem -> Built -> Proof */}
              <div className="grid grid-cols-1 md:grid-cols-3 border border-[#D6D3C9] divide-y md:divide-y-0 md:divide-x divide-[#D6D3C9] bg-[#F4F3EE]/50">
                <div className="p-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A776E] mb-2">
                    01 // PROBLEM
                  </div>
                  <p className="text-sm text-[#141413] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A776E] mb-2">
                    02 // WHAT I BUILT
                  </div>
                  <p className="text-sm text-[#141413] leading-relaxed">
                    {project.built}
                  </p>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1D6F42] mb-2">
                    03 // OUTCOME & PROOF
                  </div>
                  <p className="text-sm text-[#141413] leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </div>

              {/* Animated Interactive Architecture Schematic */}
              <ArchitectureSchematic
                schematic={project.schematic}
                projectId={project.id}
              />

              {/* Tech Stack Breakdown */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#141413] mb-3">
                  <Layers className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>VERIFIED TECH STACK (FROM REPOSITORY)</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 bg-[#F4F3EE] border border-[#D6D3C9] font-mono text-xs text-[#141413]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Engineering Notes / Failure Handling */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#141413] mb-3">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>ENGINEERING NOTES & FAILURE HANDLING</span>
                </div>
                <ul className="space-y-2.5 border border-[#D6D3C9] bg-[#F4F3EE]/60 p-4">
                  {project.engineeringNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#141413] leading-relaxed"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#E84A1A] pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
