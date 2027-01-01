import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { skillDomains } from '../data/skills';
import { projects } from '../data/projects';
import { SPRING_ACCORDION } from '../utils/motion';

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
    <section id="skills" className="hairline-b py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs text-[#5A5852] mb-2.5">
              03 — Capabilities
            </div>
            <div className="overflow-hidden">
              <h2
                data-bp-mask
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111110] tracking-[-0.03em] leading-[1.05]"
              >
                Domain-Grouped Skills Matrix
              </h2>
            </div>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#5A5852] leading-relaxed lg:text-right">
            Select any tool to inspect the exact repositories and workflows where it is implemented.
          </p>
        </div>

        <div data-bp-line className="h-px bg-[#111110]/15 w-full mb-10" />

        {/* Slide-Down Tool Proof Drawer Strip */}
        <AnimatePresence initial={false}>
          {selectedTool && (
            <motion.div
              key="tool-proof-strip"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={SPRING_ACCORDION}
              className="overflow-hidden mb-8"
            >
              <div className="p-5 bg-[#FAF9F5] border border-[#111110] flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="px-2 py-0.5 bg-[#E84A1A] text-[#FAF9F5] font-semibold">
                      Proof
                    </span>
                    <span className="font-semibold text-[#111110]">
                      {selectedTool.name}
                    </span>
                    <span className="text-[#5A5852]">
                      — verified in {linkedProjects.length}{' '}
                      {linkedProjects.length === 1 ? 'repository' : 'repositories'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTool(null)}
                    aria-label="Clear tool selection"
                    className="tactile-press hit44 p-1.5 hairline-border bg-[#F4F3EE] hover:border-[#111110] text-[#111110]"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {selectedTool.internshipNote && (
                  <div className="font-mono text-xs text-[#1D6F42] bg-[#F4F3EE] hairline-border px-3 py-2">
                    Production workflow: {selectedTool.internshipNote}
                  </div>
                )}

                {linkedProjects.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="tactile-press inline-flex items-center gap-2 px-3 py-1.5 bg-[#F4F3EE] hairline-border hover:border-[#E84A1A] font-mono text-xs text-[#111110]"
                      >
                        <span className="text-[#E84A1A] font-semibold">{proj.code}</span>
                        <span>{proj.title}</span>
                        <ArrowRight className="w-3 h-3 text-[#5A5852]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Architectural Spec Grid */}
        <div
          data-bp-stagger-group
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10"
        >
          {skillDomains.map((group) => (
            <div
              key={group.id}
              data-bp-stagger-item
              className="pt-5 hairline-t flex flex-col gap-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#111110] tracking-[-0.01em]">
                  {group.domain}
                </h3>
                <span className="font-mono text-[11px] text-[#7B7870]">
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
                      onClick={() => setSelectedTool(isSelected ? null : tool)}
                      aria-pressed={isSelected}
                      className={`tactile-press inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs border ${
                        isSelected
                          ? 'bg-[#111110] text-[#FAF9F5] border-[#111110]'
                          : 'bg-[#FAF9F5] text-[#111110] border-[#111110]/12 hover:border-[#111110]/45'
                      }`}
                    >
                      <span>{tool.name}</span>
                      <span
                        className={`text-[10px] tabular-nums ${
                          isSelected ? 'text-[#E84A1A] font-semibold' : 'text-[#7B7870]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
