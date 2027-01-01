import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ShieldAlert, Layers, ChevronDown, PlayCircle } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import ArchitectureSchematic from './ArchitectureSchematic';
import SentinelOpsViewport from './SentinelOpsViewport';
import MagneticButton from './MagneticButton';
import { EASE_DRAWER, EASE_OUT, SPRING_ACCORDION } from '../utils/motion';

export default function ProjectSpecDrawer({ project, onClose }) {
  const [notesExpanded, setNotesExpanded] = useState(true);

  useEffect(() => {
    setNotesExpanded(true);
  }, [project?.id]);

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
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="fixed inset-0 z-50 bg-[#111110]/45 backdrop-blur-[2px] flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            key={project.id}
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: EASE_DRAWER }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-full bg-[#FAF9F5] border-l border-[#111110]/20 overflow-y-auto flex flex-col"
          >
            {/* Spacious Sticky Header */}
            <div className="sticky top-0 z-10 bg-[#FAF9F5]/95 backdrop-blur-sm hairline-b px-6 sm:px-9 py-5 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs mb-1.5">
                  <span className="text-[#E84A1A] font-semibold">
                    {project.trackCode}
                  </span>
                  <span className="text-[#7B7870]">/ {project.code}</span>
                </div>
                <h2
                  id="drawer-project-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#111110] tracking-[-0.02em] leading-snug"
                >
                  {project.title}
                </h2>
                {project.tagline && (
                  <p className="font-mono text-xs text-[#5A5852] mt-1">
                    {project.tagline}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project specification"
                className="tactile-press hit44 p-2 hairline-border bg-[#F4F3EE] hover:border-[#111110] text-[#111110] shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Spacious Studio Body */}
            <div className="p-6 sm:p-9 space-y-9 flex-1">
              {/* Metrics + Repository CTAs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 hairline-b">
                <div className="flex flex-wrap gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="px-3 py-1.5 bg-[#F4F3EE] hairline-border font-mono text-xs"
                    >
                      <span className="text-[#7B7870] mr-1.5">{m.label}:</span>
                      <span className="font-semibold text-[#111110]">{m.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {project.actionsUrl && (
                    <MagneticButton strength={3}>
                      <a
                        href={project.actionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#FAF9F5] hairline-border hover:border-[#111110] text-[#111110] font-mono text-xs font-medium"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                        <span>View CI/CD Runs</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#5A5852]" aria-hidden="true" />
                      </a>
                    </MagneticButton>
                  )}
                  <MagneticButton strength={3}>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-press inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E84A1A] text-[#FAF9F5] font-mono text-xs font-semibold hover:bg-[#CF3D11]"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </MagneticButton>
                </div>
              </div>

              {/* Executive Spec: Problem -> Built -> Proof */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="font-mono text-[11px] font-semibold text-[#7B7870]">
                    01 · Problem
                  </div>
                  <p className="text-sm text-[#111110] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[11px] font-semibold text-[#7B7870]">
                    02 · Architecture Built
                  </div>
                  <p className="text-sm text-[#111110] leading-relaxed">
                    {project.built}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[11px] font-semibold text-[#1D6F42]">
                    03 · Outcome &amp; Proof
                  </div>
                  <p className="text-sm text-[#111110] leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </div>

              {/* Interactive 3D CAD Viewport (SentinelOps) OR 2.5D Architecture Schematic */}
              {project.has3DViewer && project.architecture3D ? (
                <SentinelOpsViewport architecture3D={project.architecture3D} />
              ) : (
                <ArchitectureSchematic
                  schematic={project.schematic}
                  projectId={project.id}
                />
              )}

              {/* Full Verified Tech Stack */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#5A5852]">
                  <Layers className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>Full Repository Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 bg-[#EAE7DF]/75 font-mono text-xs text-[#111110]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Slide-Down Expander: Engineering Notes & Highlights */}
              <div className="hairline-border bg-[#F4F3EE]/50">
                <button
                  type="button"
                  onClick={() => setNotesExpanded((v) => !v)}
                  aria-expanded={notesExpanded}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-3 bg-[#FAF9F5] hover:bg-[#EAE7DF]/40 transition-colors"
                >
                  <span className="flex items-center gap-2 font-mono text-xs font-semibold text-[#111110]">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                    <span>Engineering Highlights &amp; Failure Handling ({project.engineeringNotes.length})</span>
                  </span>
                  <motion.span
                    animate={{ rotate: notesExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="text-[#5A5852]"
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {notesExpanded && (
                    <motion.div
                      key="notes-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={SPRING_ACCORDION}
                      className="overflow-hidden hairline-t"
                    >
                      <ul className="space-y-3 p-5">
                        {project.engineeringNotes.map((note, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3.5 text-sm text-[#111110] leading-relaxed"
                          >
                            <span className="font-mono text-xs font-semibold text-[#E84A1A] pt-0.5 shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
