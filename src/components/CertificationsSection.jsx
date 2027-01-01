import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { certifications } from '../data/certifications';
import { profile } from '../data/profile';

export default function CertificationsSection() {
  return (
    <section id="credentials" className="hairline-b py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-xs text-[#5A5852] mb-2.5">
              05 — Credentials
            </div>
            <div className="overflow-hidden">
              <h2
                data-bp-mask
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111110] tracking-[-0.03em] leading-[1.05]"
              >
                Certifications &amp; Training
              </h2>
            </div>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#5A5852] hover:text-[#111110] transition-colors"
          >
            <span>LinkedIn Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div data-bp-line className="h-px bg-[#111110]/15 w-full" />

        <div data-bp-stagger-group className="divide-y divide-[#111110]/12">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              data-bp-stagger-item
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs text-[#5A5852]">
                {cert.issuer}
              </div>
              <div className="md:col-span-6 space-y-1">
                <h3 className="font-display text-base font-semibold text-[#111110]">
                  {cert.name}
                </h3>
                <p className="text-sm text-[#5A5852] leading-relaxed">
                  {cert.summary}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right font-mono text-xs text-[#7B7870]">
                <span>{cert.issuedDate || cert.domain}</span>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 inline-flex items-center gap-0.5 text-[#E84A1A] hover:underline"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
