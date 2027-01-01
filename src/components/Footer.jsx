import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="bg-[#F4F3EE] py-12">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono text-xs text-[#5A5852]">
        <div className="space-y-1">
          <div className="text-[#111110] font-medium">
            {profile.name} — {profile.rolesDisplay}
          </div>
          <div className="text-[#7B7870]">
            {profile.location} · {profile.email}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#111110] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#111110] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={profile.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#E84A1A] transition-colors"
          >
            <span>Source</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
