import React from 'react';
import { profile } from '../data/profile';

export default function ExperienceSection() {
  return (
    <section id="experience" className="hairline-b py-24 lg:py-32 bg-[#FAF9F5]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs text-[#5A5852] mb-2.5">
              02 — Experience &amp; Education
            </div>
            <div className="overflow-hidden">
              <h2
                data-bp-mask
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111110] tracking-[-0.03em] leading-[1.05]"
              >
                Verified Work Ledger
              </h2>
            </div>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#5A5852] leading-relaxed lg:text-right">
            Production engineering history and academic background, aligned directly with LinkedIn.
          </p>
        </div>

        <div data-bp-line className="h-px bg-[#111110]/15 w-full" />

        {/* Swiss Editorial Ledger — Aligned Columns, Hairline Dividers, Zero Bulky Cards */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 py-3.5 hairline-b font-mono text-[11px] text-[#7B7870]">
          <div className="col-span-3">Duration</div>
          <div className="col-span-4">Role &amp; Organization</div>
          <div className="col-span-5">Scope &amp; Stack</div>
        </div>

        <div data-bp-stagger-group className="divide-y divide-[#111110]/12">
          {profile.experience.map((exp) => (
            <div
              key={exp.id}
              data-bp-stagger-item
              className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              {/* Col 1: Duration & Status */}
              <div className="lg:col-span-3 space-y-1.5">
                <div className="font-mono text-xs font-medium text-[#111110] tabular-nums">
                  {exp.period}
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#5A5852]">
                  <span>{exp.employmentType}</span>
                  {exp.isCurrent && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#EAE7DF] text-[#111110] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D6F42]" aria-hidden="true" />
                      Present
                    </span>
                  )}
                </div>
              </div>

              {/* Col 2: Role, Company & Location */}
              <div className="lg:col-span-4 space-y-1">
                <h3 className="font-display text-xl font-semibold text-[#111110] tracking-[-0.02em]">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-[#111110]">
                  {exp.company}
                </div>
                <div className="font-mono text-xs text-[#7B7870]">
                  {exp.location}
                </div>
              </div>

              {/* Col 3: Concise Factual Scope & Tools */}
              <div className="lg:col-span-5 space-y-4">
                <ul className="space-y-2">
                  {exp.achievements.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#5A5852] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 bg-[#F4F3EE] hairline-border font-mono text-[11px] text-[#5A5852]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education Ledger Row */}
          <div
            data-bp-stagger-item
            className="py-8 lg:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
          >
            <div className="lg:col-span-3 flex items-center gap-2 font-mono text-xs text-[#5A5852]">
              <span className="text-[#111110] font-medium">Education</span>
              <span className="px-2 py-0.5 bg-[#EAE7DF] text-[#111110] text-[11px] font-medium">
                {profile.education.status}
              </span>
            </div>
            <div className="lg:col-span-4">
              <div className="font-display text-lg font-semibold text-[#111110] tracking-[-0.02em]">
                {profile.education.institution}
              </div>
            </div>
            <div className="lg:col-span-5 font-mono text-xs text-[#7B7870]">
              {profile.education.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
