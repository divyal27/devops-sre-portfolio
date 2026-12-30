import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import {
  VIEWPORT_ONCE,
  blueprintLineVariants,
  EASE_OUT,
  cardStaggerContainer,
  cardStaggerItem,
} from '../utils/motion';

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#D6D3C9] py-12 sm:py-16 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.36, ease: EASE_OUT }}
          className="mb-5"
        >
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E84A1A] mb-1.5">
            SECTION 04 // EXPERIENCE & EDUCATION
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
            Verified Work History & Education
          </h2>
        </motion.div>

        <motion.div
          variants={blueprintLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          style={{ transformOrigin: 'left' }}
          className="h-px bg-[#D6D3C9] w-full mb-8"
        />

        <motion.div
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="space-y-4"
        >
          {profile.experience.map((exp) => (
            <motion.div
              key={exp.id}
              variants={cardStaggerItem}
              className="border border-[#D6D3C9] bg-[#F4F3EE]/35 grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 p-5 border-b lg:border-b-0 lg:border-r border-[#D6D3C9] bg-[#F4F3EE]/70 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[11px] text-[#E84A1A] font-semibold">
                      {exp.code} // {exp.employmentType.toUpperCase()}
                    </span>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#141413] text-[#FAF9F5] font-mono text-[10px] font-semibold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D6F42]" aria-hidden="true" />
                        Present
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#141413]">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-[#141413] mt-0.5">
                    {exp.company}
                  </div>
                  <div className="font-mono text-xs text-[#57554E] mt-1">
                    {exp.period}
                  </div>
                  <div className="font-mono text-[11px] text-[#7A776E] mt-0.5">
                    {exp.location}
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

              <div className="lg:col-span-8 p-5 bg-[#FAF9F5] flex items-center">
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
            </motion.div>
          ))}

          {/* Education Spec Row */}
          <motion.div
            variants={cardStaggerItem}
            className="border border-[#D6D3C9] bg-[#FAF9F5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="font-mono text-[11px] text-[#7A776E] font-semibold">
                {profile.education.code} // EDUCATION
              </div>
              <div className="font-display text-base font-bold text-[#141413] mt-0.5">
                {profile.education.institution}
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#57554E] shrink-0">
              <span className="px-2 py-0.5 bg-[#141413] text-[#FAF9F5] text-[10px] font-semibold uppercase tracking-wider">
                {profile.education.status}
              </span>
              <span>{profile.education.location}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
