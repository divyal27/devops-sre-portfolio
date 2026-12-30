import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { skillDomains } from '../data/skills';
import { projects } from '../data/projects';
import {
  VIEWPORT_ONCE,
  blueprintLineVariants,
  EASE_OUT,
  SPRING_ACCORDION,
  cardStaggerContainer,
  cardStaggerItem,
} from '../utils/motion';

export default function SkillsMatrix({ onSelectProject }) {
  const [selectedTool, setSelectedTool] = useState(null);

  const projectMap = useMemo(() => {
    const map = {};
    for (const p of projects) map[p.id] = p;
    return map;
  }, []);

  const linkedProjects = useMemo(() => {
    if (!selectedTool) return [];
    return selectedTool.projectIds.map((id) => projectMap[id]).filter(Boolean);
  }, [selectedTool, projectMap]);

  return (
    <section id="skills" className="border-b border-[#D6D3C9] py-12 sm:py-16 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.36, ease: EASE_OUT }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5"
        >
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E84A1A] mb-1.5">
              SECTION 02 // PROOF-BACKED CAPABILITIES
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              Domain-Grouped Skills Matrix
            </h2>
          </div>
          <p className="text-sm text-[#57554E] max-w-md">
            No arbitrary percentages. Click any tool across CI/CD, AWS, Kubernetes, Observability, Security, Linux, or Team Ops to inspect the repositories using it.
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

        {/* Slide-Down Active Tool Proof Strip */}
        <AnimatePresence initial={false}>
          {selectedTool && (
            <motion.div
              key="tool-proof-strip"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={SPRING_ACCORDION}
              className="overflow-hidden mb-6"
            >
              <div className="p-4 border border-[#141413] bg-[#F4F3EE] flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="px-2 py-0.5 bg-[#E84A1A] text-[#FAF9F5] font-semibold">
                      TOOL PROOF
                    </span>
                    <span className="font-semibold text-[#141413]">
                      {selectedTool.name}
                    </span>
                    <span className="text-[#57554E]">
                      — verified in {linkedProjects.length}{' '}
                      {linkedProjects.length === 1 ? 'repository' : 'repositories'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTool(null)}
                    aria-label="Clear tool selection"
                    className="tactile-press hit44 p-1 border border-[#D6D3C9] bg-[#FAF9F5] hover:border-[#141413] text-[#141413]"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {selectedTool.internshipNote && (
                  <div className="font-mono text-xs text-[#1D6F42] bg-[#FAF9F5] border border-[#D6D3C9] px-3 py-2">
                    PRODUCTION PROOF: {selectedTool.internshipNote}
                  </div>
                )}

                {linkedProjects.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="tactile-press inline-flex items-center gap-2 px-3 py-1.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#E84A1A] font-mono text-xs text-[#141413]"
                      >
                        <span className="text-[#E84A1A] font-semibold">{proj.code}</span>
                        <span>{proj.title}</span>
                        <ArrowRight className="w-3 h-3 text-[#7A776E]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 7-Domain Responsive Blueprint Grid */}
        <motion.div
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#D6D3C9] bg-[#F4F3EE]/40"
        >
          {skillDomains.map((group) => (
            <motion.div
              key={group.id}
              variants={cardStaggerItem}
              className="p-5 border-b border-r border-[#D6D3C9] flex flex-col gap-3.5 bg-[#FAF9F5]"
            >
              <div className="flex items-center justify-between border-b border-[#D6D3C9] pb-2">
                <h3 className="font-display text-base font-bold text-[#141413]">
                  {group.domain}
                </h3>
                <span className="font-mono text-[11px] text-[#7A776E]">
                  {group.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool) => {
                  const isSelected = selectedTool?.name === tool.name;
                  const count = tool.projectIds.length + (tool.internshipNote ? 1 : 0);
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() =>
                        setSelectedTool(isSelected ? null : tool)
                      }
                      aria-pressed={isSelected}
                      className={`tactile-press inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs border ${
                        isSelected
                          ? 'bg-[#141413] text-[#FAF9F5] border-[#141413]'
                          : 'bg-[#F4F3EE] text-[#141413] border-[#D6D3C9] hover:border-[#141413]'
                      }`}
                    >
                      <span>{tool.name}</span>
                      <span
                        className={`text-[10px] px-1 ${
                          isSelected
                            ? 'bg-[#E84A1A] text-[#FAF9F5]'
                            : 'text-[#7A776E]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
