import React from 'react';
import { profile } from '../data/profile';

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#D6D3C9] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E84A1A] mb-1.5">
            SECTION 03 // PRODUCTION RECORD
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
            Experience & Education
          </h2>
        </div>

        <div className="space-y-4">
          {profile.experience.map((exp) => (
            <div
              key={exp.id}
              className="border border-[#D6D3C9] bg-[#FAF9F5] grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 p-5 border-b lg:border-b-0 lg:border-r border-[#D6D3C9] bg-[#F4F3EE]/50 flex flex-col justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] text-[#E84A1A] font-semibold mb-1">
                    {exp.code} // {exp.period}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141413]">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-[#57554E] mt-0.5">
                    {exp.company} · {exp.location}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-[#FAF9F5] border border-[#D6D3C9] font-mono text-[11px] text-[#57554E]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 p-5">
                <ul className="space-y-2.5">
                  {exp.achievements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#141413] leading-relaxed"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#7A776E] pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* Education Spec Row */}
          <div className="border border-[#D6D3C9] bg-[#FAF9F5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[11px] text-[#7A776E] font-semibold">
                {profile.education.code} // EDUCATION
              </div>
              <div className="font-display text-base font-bold text-[#141413] mt-0.5">
                {profile.education.degree} — {profile.education.institution}
              </div>
            </div>
            <div className="font-mono text-xs text-[#57554E] shrink-0">
              {profile.education.period} · {profile.education.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
