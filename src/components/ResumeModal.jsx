import React, { useEffect } from 'react';
import { X, Printer, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { certifications } from '../data/certifications';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const featuredProjects = [
    projects.find((p) => p.id === 'gitops-eks-platform'),
    projects.find((p) => p.id === 'slops-sre-platform'),
    projects.find((p) => p.id === 'shift-left-security-pipeline'),
  ].filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141413]/60 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-[#FAF9F5] border border-[#141413] max-h-[92vh] flex flex-col"
      >
        {/* Toolbar */}
        <div className="px-5 py-3 bg-[#F4F3EE] border-b border-[#D6D3C9] flex flex-wrap items-center justify-between gap-3">
          <span
            id="resume-modal-title"
            className="font-mono text-xs font-semibold text-[#141413]"
          >
            ATS RESUME // 1-PAGE PRINTABLE SPECIFICATION
          </span>
          <div className="flex items-center gap-2">
            <a
              href={profile.resumeTexUrl}
              download="Divyal_Padalkar_Resume.tex"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D6D3C9] bg-[#FAF9F5] hover:border-[#141413] font-mono text-xs text-[#141413] transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>.TEX SOURCE</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E84A1A] hover:bg-[#CF3D11] text-[#FAF9F5] font-mono text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="hit44 p-1.5 border border-[#D6D3C9] bg-[#FAF9F5] hover:border-[#141413] text-[#141413]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div className="overflow-y-auto p-6 sm:p-8 bg-white">
          <div id="printable-resume" className="text-[#141413] space-y-5 text-xs leading-relaxed">
            <div className="border-b border-[#141413] pb-3 text-center">
              <h1 className="font-display text-2xl font-bold tracking-tight uppercase">
                {profile.name}
              </h1>
              <p className="font-mono text-[11px] text-[#57554E] mt-1">
                {profile.phone} · {profile.email} · {profile.location}
              </p>
              <p className="font-mono text-[11px] text-[#57554E]">
                github.com/divyal27 · linkedin.com/in/divyal-padalkar2704
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider border-b border-[#D6D3C9] pb-1 mb-2">
                Summary
              </h2>
              <p>{profile.positioning}</p>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider border-b border-[#D6D3C9] pb-1 mb-2">
                Experience
              </h2>
              <div className="space-y-3">
                {profile.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between font-semibold">
                      <span>
                        {exp.role} ({exp.employmentType}) — {exp.company}
                      </span>
                      <span className="font-mono text-[11px] text-[#57554E]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[#141413]">
                      {exp.achievements.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider border-b border-[#D6D3C9] pb-1 mb-2">
                Selected Engineering Projects
              </h2>
              <div className="space-y-2">
                {featuredProjects.map((p) => (
                  <div key={p.id}>
                    <div className="font-semibold">
                      {p.title}{' '}
                      <span className="font-mono font-normal text-[11px] text-[#57554E]">
                        ({p.techStack.slice(0, 5).join(', ')})
                      </span>
                    </div>
                    <p className="text-[#57554E]">{p.outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider border-b border-[#D6D3C9] pb-1 mb-1.5">
                  Education
                </h2>
                <div className="font-semibold">{profile.education.institution}</div>
                <div className="text-[#57554E]">
                  {profile.education.status} · {profile.education.location}
                </div>
              </div>
              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider border-b border-[#D6D3C9] pb-1 mb-1.5">
                  Certifications
                </h2>
                <ul className="space-y-0.5">
                  {certifications.map((c) => (
                    <li key={c.id}>
                      <span className="font-semibold">{c.name}</span> ({c.issuer})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
