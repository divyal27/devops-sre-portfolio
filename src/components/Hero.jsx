import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { toast } from 'sonner';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import IsometricStack3D from './IsometricStack3D';
import MagneticButton from './MagneticButton';
import { HeroTelemetryTick } from './TelemetryTick';
import { slideDownReveal, blueprintLineVariants, EASE_OUT } from '../utils/motion';

export default function Hero({ onOpenResume, activeTrack, onSelectTrack }) {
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

  const nameParts = profile.name.split(' ');

  return (
    <section id="top" className="border-b border-[#D6D3C9] blueprint-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Top Metadata Strip with Live Monospace Telemetry Tick */}
        <motion.div
          variants={slideDownReveal}
          initial="hidden"
          animate="visible"
          custom={0}
          className="flex flex-wrap items-center justify-between gap-3 pb-5 font-mono text-xs"
        >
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
          <HeroTelemetryTick />
        </motion.div>

        {/* Animated Blueprint Divider */}
        <motion.div
          variants={blueprintLineVariants}
          initial="hidden"
          animate="visible"
          style={{ transformOrigin: 'left' }}
          className="h-px bg-[#D6D3C9] w-full"
        />

        {/* Main Identity + Interactive 3D Isometric Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: '105%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.42, delay: 0.05, ease: EASE_OUT }}
                className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#E84A1A]"
              >
                {profile.rolesDisplay}
              </motion.p>
            </div>

            {/* Crisp Split-Line Masked Drafting Reveal */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#141413] leading-[1.04] flex flex-wrap gap-x-3.5">
              {nameParts.map((word, idx) => (
                <span key={word} className="overflow-hidden inline-block pb-1">
                  <motion.span
                    initial={{ opacity: 0, y: '105%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + idx * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              variants={slideDownReveal}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="text-base sm:text-lg text-[#57554E] max-w-xl leading-relaxed"
            >
              {profile.positioning}
            </motion.p>

            {/* Recruiter Fast-Track Action Row with Subtle Magnetic CTAs */}
            <motion.div
              variants={slideDownReveal}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="pt-2 space-y-2.5 max-w-xl"
            >
              <div className="flex flex-wrap gap-2">
                <MagneticButton className="flex-1 min-w-[190px]">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="tactile-press w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#E84A1A] text-[#FAF9F5] font-mono text-xs font-semibold tracking-wide hover:bg-[#CF3D11]"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>VIEW / PRINT RESUME</span>
                  </button>
                </MagneticButton>

                <MagneticButton strength={3}>
                  <a
                    href={profile.resumeTexUrl}
                    download="Divyal_Padalkar_Resume.tex"
                    title="Download LaTeX Resume Source (.tex)"
                    aria-label="Download LaTeX Resume Source"
                    className="tactile-press hit44 inline-flex items-center justify-center px-3.5 py-3 bg-[#FAF9F5] border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F5]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </a>
                </MagneticButton>

                <MagneticButton strength={3}>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex items-center justify-center gap-1.5 px-3.5 py-3 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413] font-mono text-xs font-medium"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-[#7A776E]" aria-hidden="true" />
                  </a>
                </MagneticButton>

                <MagneticButton strength={3}>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex items-center justify-center gap-1.5 px-3.5 py-3 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413] font-mono text-xs font-medium"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-[#7A776E]" aria-hidden="true" />
                  </a>
                </MagneticButton>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="tactile-press w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413] font-mono text-xs"
              >
                <span className="truncate text-[#57554E]">{profile.email}</span>
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.14, ease: EASE_OUT }}
                      className="inline-flex items-center gap-1 text-[#1D6F42] font-semibold shrink-0"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>COPIED</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.14, ease: EASE_OUT }}
                      className="inline-flex items-center gap-1 text-[#141413] font-semibold shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>COPY EMAIL</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          </div>

          {/* Interactive 3D Isometric Infrastructure Stack */}
          <motion.div
            variants={slideDownReveal}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="lg:col-span-5"
          >
            <IsometricStack3D
              activeTrack={activeTrack}
              onSelectTrack={onSelectTrack}
            />
          </motion.div>
        </div>

        {/* Verified Telemetry Strip */}
        <motion.div
          variants={slideDownReveal}
          initial="hidden"
          animate="visible"
          custom={0.28}
          className="grid grid-cols-1 md:grid-cols-3 border border-[#D6D3C9] bg-[#FAF9F5] divide-y md:divide-y-0 md:divide-x divide-[#D6D3C9]"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
