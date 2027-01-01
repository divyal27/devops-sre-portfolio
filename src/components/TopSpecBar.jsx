import React from 'react';
import { FileText, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export default function TopSpecBar({ onOpenResume }) {
  const { scrollTo } = useSmoothScroll();

  const navItems = [
    { href: '#projects', label: '01 / SYSTEMS' },
    { href: '#skills', label: '02 / SKILLS' },
    { href: '#team-ops', label: '03 / TEAM OPS' },
    { href: '#experience', label: '04 / EXPERIENCE' },
    { href: '#credentials', label: '05 / CREDENTIALS' },
  ];

  const handleAnchor = (e, href) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F3EE]/95 backdrop-blur-sm border-b border-[#D6D3C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, '#top')}
          className="flex items-center gap-2.5 text-[#141413] hover:text-[#E84A1A] transition-colors shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 bg-[#E84A1A] inline-block shrink-0"
          />
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-tight uppercase">
            {profile.name}
          </span>
          <span className="hidden lg:inline font-mono text-[11px] text-[#7A776E] border-l border-[#D6D3C9] pl-2.5">
            {profile.specCode}
          </span>
        </a>

        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="px-2 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#57554E] hover:text-[#141413] hover:bg-[#ECEAE2] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="tactile-press hit44 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141413] text-[#FAF9F5] font-mono text-xs font-medium tracking-wide hover:bg-[#E84A1A]"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>RESUME</span>
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press hit44 hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D6D3C9] bg-[#FAF9F5] text-[#141413] font-mono text-xs font-medium hover:border-[#141413]"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
