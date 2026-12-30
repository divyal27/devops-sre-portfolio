import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowUpRight } from 'lucide-react';
import { certifications } from '../data/certifications';
import { profile } from '../data/profile';
import { VIEWPORT_ONCE, blueprintLineVariants, EASE_OUT } from '../utils/motion';

export default function CertificationsSection() {
  return (
    <section id="credentials" className="border-b border-[#D6D3C9] py-12 sm:py-16">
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
              SECTION 05 // CREDENTIALS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              Certifications & Verified Training
            </h2>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#57554E] hover:text-[#141413] transition-colors"
          >
            <span>VIEW FULL LINKEDIN PROFILE</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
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
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.38, ease: EASE_OUT }}
          className="border border-[#D6D3C9] bg-[#FAF9F5] overflow-x-auto"
        >
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[#D6D3C9] bg-[#ECEAE2]/70 font-mono text-[11px] uppercase tracking-wider text-[#57554E]">
                <th className="py-3 px-4 font-semibold">SPEC</th>
                <th className="py-3 px-4 font-semibold">CREDENTIAL</th>
                <th className="py-3 px-4 font-semibold">ISSUER</th>
                <th className="py-3 px-4 font-semibold">DOMAIN</th>
                <th className="py-3 px-4 font-semibold text-right">STATUS / VERIFY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6D3C9] bg-[#FAF9F5] text-sm">
              {certifications.map((cert) => (
                <tr key={cert.id} className="hover:bg-[#F4F3EE]/60 transition-colors">
                  <td className="py-4 px-4 font-mono text-xs font-semibold text-[#7A776E] align-top">
                    {cert.code}
                  </td>
                  <td className="py-4 px-4 align-top">
                    <div className="font-display font-bold text-[#141413] flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#E84A1A] shrink-0" aria-hidden="true" />
                      <span>{cert.name}</span>
                    </div>
                    <p className="text-xs text-[#57554E] mt-1 leading-relaxed max-w-md">
                      {cert.summary}
                    </p>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-[#141413] align-top">
                    {cert.issuer}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-[#57554E] align-top">
                    {cert.domain}
                  </td>
                  <td className="py-4 px-4 text-right align-top">
                    <div className="inline-flex flex-col items-end gap-1">
                      <span className="px-2 py-0.5 bg-[#ECEAE2] border border-[#D6D3C9] font-mono text-[11px] font-medium text-[#141413]">
                        {cert.issuedDate || cert.status}
                      </span>
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E84A1A] hover:underline"
                        >
                          <span>VERIFY</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
