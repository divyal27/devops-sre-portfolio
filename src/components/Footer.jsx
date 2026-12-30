import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="bg-[#F4F3EE] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono text-xs text-[#57554E]">
        <div className="space-y-1">
          <div className="text-[#141413] font-semibold">
            {profile.name} — {profile.rolesDisplay}
          </div>
          <div>
            {profile.location} · {profile.email}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#141413] transition-colors"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#141413] transition-colors"
          >
            <span>LINKEDIN</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={profile.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#E84A1A] transition-colors"
          >
            <span>PORTFOLIO SOURCE</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
