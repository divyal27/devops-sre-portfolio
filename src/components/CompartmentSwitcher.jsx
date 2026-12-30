import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { COMPARTMENTS, projects } from '../data/projects';

export default function CompartmentSwitcher({
  activeTrack,
  onSelectTrack,
  onSelectProject,
}) {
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
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E84A1A] mb-1.5">
              SECTION 01 // ROLE COMPARTMENTS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              Verified Systems & Architecture Schematics
            </h2>
          </div>
          <p className="text-sm text-[#57554E] max-w-md">
            Filter by engineering track. Select any system card to inspect its live animated architecture schematic and repository proof.
          </p>
        </div>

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
                className={`relative flex-1 min-w-[140px] px-4 py-3.5 text-left font-mono text-xs transition-colors border-r last:border-r-0 border-[#D6D3C9] flex items-center justify-between gap-2 ${
                  isActive
                    ? 'text-[#FAF9F5]'
                    : 'text-[#141413] hover:bg-[#ECEAE2]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCompartmentBg"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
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

        {/* Blueprint Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Card Top Spec Bar */}
                <div className="px-4 py-2.5 border-b border-[#D6D3C9] bg-[#F4F3EE]/60 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-[#141413]">
                    {project.code}
                  </span>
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#141413] hover:text-[#E84A1A] transition-colors"
                >
                  <Cpu className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>INSPECT SCHEMATIC</span>
                  <span aria-hidden="true">→</span>
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} on GitHub`}
                  className="hit44 inline-flex items-center gap-1 px-2 py-1 border border-[#D6D3C9] hover:border-[#141413] font-mono text-[11px] text-[#57554E] hover:text-[#141413] transition-colors"
                >
                  <GithubIcon className="w-3 h-3" />
                  <span>REPO</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
