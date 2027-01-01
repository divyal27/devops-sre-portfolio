import React from 'react';
import { profile } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export default function TopSpecBar({ onOpenResume }) {
  const { scrollTo } = useSmoothScroll();

  const navItems = [
    { href: '#projects', label: 'Systems' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Capabilities' },
    { href: '#team-ops', label: 'Team Ops' },
    { href: '#credentials', label: 'Credentials' },
  ];

  const handleAnchor = (e, href) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F3EE]/90 backdrop-blur-md hairline-b">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, '#top')}
          className="flex items-center gap-2.5 text-[#111110] hover:text-[#E84A1A] transition-colors shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#E84A1A] shrink-0"
          />
          <span className="font-display text-sm font-semibold tracking-[-0.02em]">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="text-[13px] font-medium text-[#5A5852] hover:text-[#111110] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block text-[13px] font-medium text-[#5A5852] hover:text-[#111110] transition-colors"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="tactile-press hit44 px-3.5 py-2 bg-[#111110] text-[#FAF9F5] font-mono text-xs font-medium tracking-tight hover:bg-[#E84A1A]"
          >
            Resume
          </button>
        </div>
      </div>
    </header>
  );
}
