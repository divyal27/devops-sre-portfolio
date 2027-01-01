import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Box, PlayCircle } from 'lucide-react';
import { COMPARTMENTS, projects } from '../data/projects';
import MagneticButton from './MagneticButton';
import { SPRING_MECHANICAL, EASE_OUT } from '../utils/motion';

function projectMatchesTrack(project, track) {
  if (track === 'all') return true;
  if (Array.isArray(project.tracks)) return project.tracks.includes(track);
  return project.track === track;
}

function FlagshipArchitecturalPreview() {
  return (
    <div className="bg-[#F4F3EE] hairline-border p-4 blueprint-grid">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#5A5852] mb-3">
        <span>7-NODE PIPELINE TOPOLOGY</span>
        <span className="text-[#E84A1A] font-semibold">3D CAD READY</span>
      </div>
      <svg
        viewBox="0 0 360 112"
        className="w-full h-auto block"
        aria-hidden="true"
      >
        {/* Connecting hairlines */}
        <path d="M 56 30 L 106 30" stroke="#5A5852" strokeWidth="1" />
        <path d="M 164 30 L 214 30" stroke="#5A5852" strokeWidth="1" />
        <path d="M 56 82 L 106 82" stroke="#5A5852" strokeWidth="1" strokeDasharray="3 2" />
        <path d="M 164 82 L 214 82" stroke="#E84A1A" strokeWidth="1.25" />
        <path d="M 244 44 L 244 68" stroke="#5A5852" strokeWidth="1" />
        <path d="M 272 82 L 298 56" stroke="#E84A1A" strokeWidth="1.25" />

        {/* Top row nodes: Git -> CI -> GHCR */}
        {[
          { x: 8, y: 16, code: '01', name: 'Git' },
          { x: 106, y: 16, code: '02', name: 'CI/Sec', accent: true },
          { x: 214, y: 16, code: '03', name: 'GHCR' },
        ].map((n) => (
          <g key={n.code} transform={`translate(${n.x}, ${n.y})`}>
            <rect width="58" height="28" fill="#FAF9F5" stroke="#111110" strokeWidth="1" />
            <rect width="58" height="3" fill={n.accent ? '#E84A1A' : '#111110'} />
            <text x="8" y="19" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#111110">
              {n.code} {n.name}
            </text>
          </g>
        ))}

        {/* Bottom row nodes: TF -> Argo -> K8s */}
        {[
          { x: 8, y: 68, code: '04', name: 'TF' },
          { x: 106, y: 68, code: '05', name: 'ArgoCD' },
          { x: 214, y: 68, code: '06', name: 'K8s', healthy: true },
        ].map((n) => (
          <g key={n.code} transform={`translate(${n.x}, ${n.y})`}>
            <rect width="58" height="28" fill="#FAF9F5" stroke="#111110" strokeWidth="1" />
            <rect width="58" height="3" fill={n.healthy ? '#1D6F42' : '#5A5852'} />
            <text x="8" y="19" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#111110">
              {n.code} {n.name}
            </text>
          </g>
        ))}

        {/* Right node: Observability */}
        <g transform="translate(296, 42)">
          <rect width="58" height="28" fill="#111110" />
          <rect width="58" height="3" fill="#E84A1A" />
          <text x="8" y="19" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#FAF9F5">
            07 Obs
          </text>
        </g>
      </svg>
    </div>
  );
}

function FlagshipShowcaseCard({ project, onSelectProject }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="editorial-card p-6 sm:p-8 lg:p-10 mb-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="px-2 py-0.5 bg-[#111110] text-[#FAF9F5] font-semibold tracking-tight">
              FLAGSHIP · END-TO-END
            </span>
            <span className="text-[#5A5852]">
              DevOps · SRE · DevSecOps
            </span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#111110] tracking-[-0.03em] leading-[1.08]">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left hover:text-[#E84A1A] transition-colors focus:outline-none"
              >
                {project.title}
              </button>
            </h3>
            {project.tagline && (
              <p className="font-mono text-xs sm:text-[13px] text-[#E84A1A]">
                {project.tagline}
              </p>
            )}
          </div>

          <p className="text-sm sm:text-[15px] text-[#5A5852] leading-relaxed max-w-2xl">
            {project.oneLiner}
          </p>

          {/* Strict 4-Tag Restraint on Main Showcase */}
          <div className="flex flex-wrap gap-2 pt-1">
            {['FastAPI + PostgreSQL', '4-Layer DevSecOps CI', 'Terraform + Argo CD', 'Prometheus + Loki + Grafana'].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-[#EAE7DF] font-mono text-[11px] text-[#111110]"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right Preview & Actions Column */}
        <div className="lg:col-span-5 space-y-4">
          <FlagshipArchitecturalPreview />

          <div className="flex flex-col gap-2.5">
            <MagneticButton className="w-full" strength={3}>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="tactile-press w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E84A1A] hover:bg-[#CF3D11] text-[#FAF9F5] font-mono text-xs font-semibold tracking-tight"
              >
                <Box className="w-4 h-4" aria-hidden="true" />
                <span>Launch 3D Architecture</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </MagneticButton>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#FAF9F5] hairline-border hover:border-[#111110] text-[#111110] font-mono text-xs font-medium"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#5A5852]" aria-hidden="true" />
              </a>

              {project.actionsUrl && (
                <a
                  href={project.actionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#FAF9F5] hairline-border hover:border-[#111110] text-[#111110] font-mono text-xs font-medium"
                >
                  <PlayCircle className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>CI/CD Runs</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function MinimalProjectCard({ project, onSelectProject }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.24, ease: EASE_OUT }}
      className="editorial-card p-6 flex flex-col justify-between gap-6"
    >
      <div className="space-y-3.5">
        {/* Compartment Index */}
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-[#E84A1A] font-semibold tracking-tight">
            {project.trackCode}
          </span>
          <span className="text-[#7B7870]">{project.code}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-[#111110] tracking-[-0.02em] leading-snug">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="text-left hover:text-[#E84A1A] transition-colors focus:outline-none"
          >
            {project.title}
          </button>
        </h3>

        {/* Plain-English Outcome Sentence (max 2 lines) */}
        <p className="text-sm text-[#5A5852] leading-relaxed line-clamp-2">
          {project.oneLiner}
        </p>

        {/* Strict Max 3-4 Primary Tech Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="px-2 py-0.5 bg-[#EAE7DF]/80 font-mono text-[11px] text-[#5A5852]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Quiet Action Footer */}
      <div className="pt-4 hairline-t flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="tactile-press inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#111110] hover:text-[#E84A1A]"
        >
          <span>Inspect Schematic</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} on GitHub`}
          className="hit44 inline-flex items-center gap-1 font-mono text-xs text-[#5A5852] hover:text-[#111110] transition-colors"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export default function CompartmentSwitcher({
  activeTrack,
  onSelectTrack,
  onSelectProject,
}) {
  const counts = {
    all: projects.length,
    devops: projects.filter((p) => projectMatchesTrack(p, 'devops')).length,
    sre: projects.filter((p) => projectMatchesTrack(p, 'sre')).length,
    devsecops: projects.filter((p) => projectMatchesTrack(p, 'devsecops')).length,
  };

  const filteredProjects = projects.filter((p) => projectMatchesTrack(p, activeTrack));
  const flagshipProject = filteredProjects.find((p) => p.isFlagship);
  const standardProjects = filteredProjects.filter((p) => !p.isFlagship);

  return (
    <section id="projects" className="hairline-b py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs text-[#5A5852] mb-2.5">
              01 — Selected Systems
            </div>
            <div className="overflow-hidden">
              <h2
                data-bp-mask
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111110] tracking-[-0.03em] leading-[1.05]"
              >
                Production Architecture &amp; Schematics
              </h2>
            </div>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#5A5852] leading-relaxed lg:text-right">
            Filter by engineering track. Open any system to inspect its full tech stack, failure handling, and interactive architecture view.
          </p>
        </div>

        <div data-bp-line className="h-px bg-[#111110]/15 w-full mb-10" />

        {/* Mechanical Compartment Switcher */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering role"
          className="inline-flex w-full sm:w-auto overflow-x-auto no-scrollbar hairline-border bg-[#FAF9F5] mb-10"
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
                className={`tactile-press relative px-5 py-3 font-mono text-xs flex items-center gap-3 shrink-0 border-r last:border-r-0 border-[#111110]/12 ${
                  isActive ? 'text-[#FAF9F5]' : 'text-[#5A5852] hover:text-[#111110]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCompartmentBg"
                    transition={SPRING_MECHANICAL}
                    className="absolute inset-0 bg-[#111110] pointer-events-none"
                  />
                )}
                <span className="relative z-10 font-medium tracking-tight">
                  {comp.shortLabel}
                </span>
                <span
                  className={`relative z-10 text-[11px] tabular-nums ${
                    isActive ? 'text-[#E84A1A] font-semibold' : 'text-[#7B7870]'
                  }`}
                >
                  {String(counts[comp.id]).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Pinned Flagship Editorial Feature */}
        {flagshipProject && (
          <FlagshipShowcaseCard
            project={flagshipProject}
            onSelectProject={onSelectProject}
          />
        )}

        {/* Minimalist 3-Column Spec Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {standardProjects.map((project) => (
              <MinimalProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
