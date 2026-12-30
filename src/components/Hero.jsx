import React, { useState } from 'react';
import {
  FileText,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { toast } from 'sonner';
import { profile } from '../data/profile';

export default function Hero({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success(`Copied ${profile.email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(`Email: ${profile.email}`);
    }
  };

  return (
    <section id="top" className="border-b border-[#D6D3C9] blueprint-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D6D3C9] font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[#57554E]">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#FAF9F5] border border-[#D6D3C9] text-[#141413] font-medium">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#1D6F42]"
              />
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
              {profile.location}
            </span>
          </div>
          <div className="text-[#7A776E]">
            DOC-REV 2027.01 · 09 VERIFIED SYSTEMS
          </div>
        </div>

        {/* Main Identity & Fast-Track Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#E84A1A]">
              {profile.rolesDisplay}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#141413] leading-[1.04]">
              {profile.name}
            </h1>
            <p className="text-base sm:text-lg text-[#57554E] max-w-2xl leading-relaxed">
              {profile.positioning}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#E84A1A] text-[#FAF9F5] font-mono text-xs font-semibold tracking-wide hover:bg-[#CF3D11] active:translate-y-px transition-all"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>VIEW / PRINT RESUME</span>
              </button>
              <a
                href={profile.resumeTexUrl}
                download="Divyal_Padalkar_Resume.tex"
                title="Download LaTeX Resume Source (.tex)"
                aria-label="Download LaTeX Resume Source"
                className="hit44 inline-flex items-center justify-center px-3.5 py-3 bg-[#FAF9F5] border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F5] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413] font-mono text-xs font-medium transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#7A776E]" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413] font-mono text-xs font-medium transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#7A776E]" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413] font-mono text-xs transition-colors"
            >
              <span className="truncate text-[#57554E]">{profile.email}</span>
              <span className="inline-flex items-center gap-1 text-[#141413] font-semibold shrink-0">
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1D6F42]" aria-hidden="true" />
                    <span className="text-[#1D6F42]">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>COPY</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Verified Internship Telemetry Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#D6D3C9] bg-[#FAF9F5] divide-y md:divide-y-0 md:divide-x divide-[#D6D3C9]">
          {profile.verifiedImpact.map((metric) => (
            <div key={metric.code} className="p-4 sm:p-5 flex flex-col justify-between gap-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#7A776E]">
                <span>{metric.code} // {metric.label.toUpperCase()}</span>
                <span className="text-[#57554E]">{metric.source}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-[#141413] tracking-tight">
                  {metric.value}
                </span>
                <span className="text-xs text-[#57554E] leading-snug">
                  {metric.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
