import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EASE_OUT, SPRING_ACCORDION } from '../utils/motion';

const WORKFLOW_TOOLS = [
  {
    name: 'Jira',
    role: 'Sprint & Incident Tracking',
    detail: 'Scoped infrastructure tickets, automated PR-to-In-Review transitions, and severity-mapped incident tracking.',
  },
  {
    name: 'Linear',
    role: 'Engineering Issue Cycles',
    detail: 'Lightweight issue breakdown with explicit acceptance criteria, dependencies, and rollback checklists.',
  },
  {
    name: 'Slack',
    role: 'Incident & Deploy Comms',
    detail: 'Structured Block Kit incident timelines, CI/CD deploy status webhooks, and human-in-the-loop approval threads.',
  },
  {
    name: 'GitHub Workflows',
    role: 'PR Reviews & Protection',
    detail: 'Branch protection rules, required CI/security checks, SARIF PR annotations, and auditable GitOps history.',
  },
  {
    name: 'Runbooks',
    role: 'Executable Ops Playbooks',
    detail: 'Versioned Diagnose → Route → Approve → Remediate → Verify procedures codified in Markdown and AWS SSM YAML.',
  },
  {
    name: 'Blameless Postmortems',
    role: 'Root Cause Analysis',
    detail: 'Timeline-backed incident reviews focused on systemic fixes, error-budget impact, and follow-up tickets.',
  },
];

const COMMUNICATION_PRACTICES = [
  {
    id: 'ticket-execution',
    code: '01',
    title: 'Structured Ticket Execution',
    summary:
      'Breaking infrastructure work into scoped Jira and Linear tickets with explicit acceptance criteria and rollback steps.',
    proof:
      'Automated Jira ticket transitions on PR preview creation in Multi-Environment CI/CD, and severity-mapped incident ticket creation in AutoRemediate.',
  },
  {
    id: 'incident-comms',
    code: '02',
    title: 'Clear Incident & Deploy Comms',
    summary:
      'Posting concise Slack status updates during incidents/deployments and writing blameless Root Cause Analysis (RCA) & runbooks.',
    proof:
      'Implemented Slack Block Kit incident timelines, weekly Grafana-to-Slack SLO reliability digests, and automated S3/JIRA blameless postmortem templates.',
  },
  {
    id: 'dev-first-delivery',
    code: '03',
    title: 'Developer-First Delivery',
    summary:
      'Building self-service CI/CD pipelines and isolated feature environments that unblock application engineering teams.',
    proof:
      'Provisioned per-PR AWS ECS Fargate + RDS preview URLs with Playwright smoke test comments directly on pull requests.',
  },
  {
    id: 'actionable-security',
    code: '04',
    title: 'Actionable Security Reviews',
    summary:
      'Surfacing clear remediation guidance directly in pull requests rather than silently blocking merges.',
    proof:
      'Uploaded Semgrep SAST, Trivy CVE, and Checkov CIS findings as GitHub Security SARIF annotations with OpenVEX false-positive suppression.',
  },
];

export default function TeamOpsSection() {
  const [openPracticeId, setOpenPracticeId] = useState(COMMUNICATION_PRACTICES[0].id);

  return (
    <section id="team-ops" className="hairline-b py-24 lg:py-32 bg-[#FAF9F5]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs text-[#5A5852] mb-2.5">
              04 — Team Operations
            </div>
            <div className="overflow-hidden">
              <h2
                data-bp-mask
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111110] tracking-[-0.03em] leading-[1.05]"
              >
                Collaboration &amp; Engineering Comms
              </h2>
            </div>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#5A5852] leading-relaxed lg:text-right">
            Built for production engineering squads operating with Jira, Linear, Slack, GitHub PR workflows, runbooks, and blameless postmortems.
          </p>
        </div>

        <div data-bp-line className="h-px bg-[#111110]/15 w-full mb-10" />

        {/* Quiet 6-Tool Spec Grid */}
        <div
          data-bp-stagger-group
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 mb-14"
        >
          {WORKFLOW_TOOLS.map((tool) => (
            <div
              key={tool.name}
              data-bp-stagger-item
              className="pt-4 hairline-t space-y-1.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#111110]">
                  {tool.name}
                </h3>
                <span className="font-mono text-[11px] text-[#7B7870]">
                  {tool.role}
                </span>
              </div>
              <p className="text-sm text-[#5A5852] leading-relaxed">
                {tool.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Communication Practices — Hairline Slide-Down Ledger */}
        <div className="hairline-t divide-y divide-[#111110]/12">
          {COMMUNICATION_PRACTICES.map((item) => {
            const isOpen = openPracticeId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenPracticeId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 text-left grid grid-cols-12 gap-4 items-center hover:bg-[#F4F3EE]/60 transition-colors px-2 -mx-2"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#E84A1A] font-semibold">
                    {item.code}
                  </span>
                  <div className="col-span-9 sm:col-span-10 grid grid-cols-1 lg:grid-cols-12 gap-1.5 lg:gap-6 items-baseline">
                    <h3 className="lg:col-span-4 font-display text-base font-semibold text-[#111110]">
                      {item.title}
                    </h3>
                    <p className="lg:col-span-8 text-sm text-[#5A5852] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="col-span-1 flex justify-end text-[#5A5852]"
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`${item.id}-proof`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={SPRING_ACCORDION}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pl-0 sm:pl-[8.333%] pr-4 text-sm text-[#111110] leading-relaxed">
                        <span className="font-mono text-[11px] font-semibold text-[#5A5852] mr-2">
                          Evidence:
                        </span>
                        {item.proof}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
