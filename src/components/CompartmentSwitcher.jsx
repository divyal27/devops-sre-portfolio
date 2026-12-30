import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { COMPARTMENTS, projects } from '../data/projects';
import { GithubIcon } from './BrandIcons';
import {
  SPRING_MECHANICAL,
  SPRING_TILT,
  EASE_OUT,
  VIEWPORT_ONCE,
  blueprintLineVariants,
} from '../utils/motion';

function TiltSpecCard({ project, onSelectProject, finePointer, reducedMotion }) {
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4.5, -4.5]), SPRING_TILT);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), SPRING_TILT);

  const handleMouseMove = (e) => {
    if (!finePointer || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: EASE_OUT }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          finePointer && !reducedMotion
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="group relative h-full bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] spec-card-depth flex flex-col justify-between"
      >
        {/* Corner Registration Marks — light up in Safety Orange on hover */}
        <span
          aria-hidden="true"
          className="absolute -top-px -left-px w-2.5 h-2.5 border-t-2 border-l-2 border-transparent group-hover:border-[#E84A1A] transition-colors pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute -top-px -right-px w-2.5 h-2.5 border-t-2 border-r-2 border-transparent group-hover:border-[#E84A1A] transition-colors pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-px -left-px w-2.5 h-2.5 border-b-2 border-l-2 border-transparent group-hover:border-[#E84A1A] transition-colors pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-px -right-px w-2.5 h-2.5 border-b-2 border-r-2 border-transparent group-hover:border-[#E84A1A] transition-colors pointer-events-none"
        />

        <div>
          {/* Card Top Spec Bar */}
          <div className="px-4 py-2.5 border-b border-[#D6D3C9] bg-[#F4F3EE]/60 flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold text-[#141413]">{project.code}</span>
            <span className="text-[#E84A1A] font-semibold">
              {project.trackCode}
            </span>
          </div>

          {/* Card Body */}
          <div className="p-5 space-y-3.5">
            <h3 className="font-display text-lg font-bold text-[#141413] leading-snug group-hover:text-[#E84A1A] transition-colors">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left focus:outline-none"
              >
                {project.title}
              </button>
            </h3>

            <p className="text-sm text-[#57554E] leading-relaxed">
              {project.oneLiner}
            </p>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="px-2 py-1.5 bg-[#F4F3EE] border border-[#D6D3C9]"
                >
                  <div className="font-mono text-[9px] uppercase text-[#7A776E] truncate">
                    {m.label}
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#141413] truncate">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack Tags (top 5) */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.slice(0, 5).map((tool) => (
                <span
                  key={tool}
                  className="px-2 py-0.5 bg-[#ECEAE2]/70 font-mono text-[11px] text-[#57554E]"
                >
                  {tool}
                </span>
              ))}
              {project.techStack.length > 5 && (
                <span className="px-2 py-0.5 font-mono text-[11px] text-[#7A776E]">
                  +{project.techStack.length - 5}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Action Footer */}
        <div className="px-4 py-3 border-t border-[#D6D3C9] flex items-center justify-between gap-2 bg-[#FAF9F5]">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="tactile-press inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#141413] hover:text-[#E84A1A]"
          >
            <Cpu className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
            <span>INSPECT 2.5D SCHEMATIC</span>
            <span aria-hidden="true">→</span>
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} on GitHub`}
            className="tactile-press hit44 inline-flex items-center gap-1 px-2 py-1 border border-[#D6D3C9] hover:border-[#141413] font-mono text-[11px] text-[#57554E] hover:text-[#141413]"
          >
            <GithubIcon className="w-3 h-3" />
            <span>REPO</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function CompartmentSwitcher({
  activeTrack,
  onSelectTrack,
  onSelectProject,
}) {
  const [finePointer, setFinePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    setFinePointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const counts = {
    all: projects.length,
    devops: projects.filter((p) => p.track === 'devops').length,
    sre: projects.filter((p) => p.track === 'sre').length,
    devsecops: projects.filter((p) => p.track === 'devsecops').length,
  };

  const filteredProjects =
    activeTrack === 'all'
      ? projects
      : projects.filter((p) => p.track === activeTrack);

  return (
    <section id="projects" className="border-b border-[#D6D3C9] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scroll-Drawn Blueprint Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.36, ease: EASE_OUT }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5"
        >
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E84A1A] mb-1.5">
              SECTION 01 // ROLE COMPARTMENTS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              Verified Systems & Architecture Schematics
            </h2>
          </div>
          <p className="text-sm text-[#57554E] max-w-md">
            Filter by DevOps, SRE, or DevSecOps track. Select any system card to inspect its interactive 2.5D schematic and repository proof.
          </p>
        </motion.div>

        <motion.div
          variants={blueprintLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          style={{ transformOrigin: 'left' }}
          className="h-px bg-[#D6D3C9] w-full mb-6"
        />

        {/* Hardware-Spec Mechanical Compartment Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering role"
          className="flex items-stretch overflow-x-auto no-scrollbar border border-[#141413] bg-[#FAF9F5] mb-8"
        >
          {COMPARTMENTS.map((comp) => {
            const isActive = activeTrack === comp.id;
            return (
              <button
                key={comp.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectTrack(comp.id)}
                className={`tactile-press relative flex-1 min-w-[140px] px-4 py-3.5 text-left font-mono text-xs border-r last:border-r-0 border-[#D6D3C9] flex items-center justify-between gap-2 ${
                  isActive
                    ? 'text-[#FAF9F5]'
                    : 'text-[#141413] hover:bg-[#ECEAE2]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCompartmentBg"
                    transition={SPRING_MECHANICAL}
                    className="absolute inset-0 bg-[#141413] pointer-events-none"
                  />
                )}
                <span className="relative z-10 font-semibold tracking-wide">
                  {comp.shortLabel}
                </span>
                <span
                  className={`relative z-10 px-1.5 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? 'bg-[#E84A1A] text-[#FAF9F5]'
                      : 'bg-[#ECEAE2] text-[#57554E]'
                  }`}
                >
                  {String(counts[comp.id]).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Blueprint Project Grid with Smooth Layout Reflow */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <TiltSpecCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
                finePointer={finePointer}
                reducedMotion={reducedMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
