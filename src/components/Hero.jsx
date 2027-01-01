import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { profile } from '../data/profile';
import IsometricStack3D from './IsometricStack3D';
import MagneticButton from './MagneticButton';
import { HeroTelemetryTick } from './TelemetryTick';
import { EASE_OUT } from '../utils/motion';

export default function Hero({ onOpenResume, activeTrack, onSelectTrack }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let didCopy = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const ta = document.createElement('textarea');
        ta.value = profile.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        didCopy = false;
      }
    }

    setCopied(true);
    toast.success(didCopy ? `Copied ${profile.email}` : `Email: ${profile.email}`);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="top" className="hairline-b">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        {/* Quiet Editorial Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 hairline-b font-mono text-xs text-[#5A5852]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-[#111110] font-medium">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#1D6F42]" />
              DevOps Engineer · Hisan Labs Pvt Ltd
            </span>
            <span className="text-[#7B7870]">Pune, India</span>
          </div>
          <HeroTelemetryTick />
        </div>

        {/* Asymmetric 12-Column Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pt-12 lg:pt-16 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
                className="font-mono text-xs tracking-[0.08em] uppercase text-[#E84A1A] font-semibold"
              >
                DevOps · Site Reliability · DevSecOps
              </motion.p>
            </div>

            {/* Monumental Editorial Display Title */}
            <h1
              className="font-display font-bold text-[#111110] tracking-[-0.04em] leading-[0.94]"
              style={{ fontSize: 'clamp(3.2rem, 6.8vw, 6.2rem)' }}
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ opacity: 0, y: '105%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
                  className="block"
                >
                  Divyal
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ opacity: 0, y: '105%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
                  className="block"
                >
                  Padalkar
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT }}
              className="text-base sm:text-lg text-[#5A5852] max-w-xl leading-relaxed"
            >
              {profile.positioning}
            </motion.p>

            {/* Refined Single-Row Recruiter CTA Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26, ease: EASE_OUT }}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <MagneticButton strength={3.5}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="tactile-press inline-flex items-center gap-2 px-5 py-3 bg-[#E84A1A] hover:bg-[#CF3D11] text-[#FAF9F5] font-mono text-xs font-semibold tracking-tight"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </MagneticButton>

              <MagneticButton strength={3}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-1.5 px-4 py-3 bg-[#FAF9F5] hairline-border hover:border-[#111110] text-[#111110] font-mono text-xs font-medium"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5A5852]" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton strength={3}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-1.5 px-4 py-3 bg-[#FAF9F5] hairline-border hover:border-[#111110] text-[#111110] font-mono text-xs font-medium"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5A5852]" aria-hidden="true" />
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="tactile-press inline-flex items-center gap-2 px-4 py-3 bg-transparent hairline-border hover:border-[#111110] text-[#111110] font-mono text-xs font-medium"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.14, ease: EASE_OUT }}
                      className="inline-flex items-center gap-1.5 text-[#1D6F42]"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.14, ease: EASE_OUT }}
                      className="inline-flex items-center gap-1.5 text-[#5A5852] hover:text-[#111110]"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          </div>

          {/* Sculptural Isometric 3D Module Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <IsometricStack3D
              activeTrack={activeTrack}
              onSelectTrack={onSelectTrack}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
