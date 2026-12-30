import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, GitPullRequest, MessageSquare, ClipboardList, BookOpenCheck } from 'lucide-react';
import {
  VIEWPORT_ONCE,
  blueprintLineVariants,
  EASE_OUT,
  SPRING_ACCORDION,
  cardStaggerContainer,
  cardStaggerItem,
} from '../utils/motion';

const WORKFLOW_TOOLS = [
  {
    name: 'Jira',
    role: 'Sprint & Incident Tracking',
    detail: 'Scoped infrastructure tickets, automated PR-to-In-Review transitions, and severity-mapped incident creation.',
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
    name: 'GitHub',
    role: 'PR Reviews & Protection',
    detail: 'Branch protection rules, required CI/security checks, SARIF PR annotations, and auditable GitOps history.',
  },
  {
    name: 'Runbooks',
    role: 'Executable Ops Playbooks',
    detail: 'Versioned Diagnose -> Route -> Approve -> Remediate -> Verify procedures codified in Markdown and AWS SSM YAML.',
  },
  {
    name: 'Blameless Postmortems',
    role: 'Root Cause Analysis (RCA)',
    detail: 'Timeline-backed incident reviews focused on systemic fixes, error-budget impact, and follow-up tickets.',
  },
];

const COMMUNICATION_PRACTICES = [
  {
    id: 'ticket-execution',
    code: 'OPS-01',
    icon: ClipboardList,
    title: 'Structured Ticket Execution',
    summary:
      'Breaking infrastructure work into scoped Jira and Linear tickets with explicit acceptance criteria and rollback steps.',
    proof:
      'Automated Jira ticket status transitions on PR preview creation in Multi-Environment CI/CD, and auto-linked severity-mapped incident tickets in AutoRemediate.',
  },
  {
    id: 'incident-comms',
    code: 'OPS-02',
    icon: MessageSquare,
    title: 'Clear Incident & Deploy Comms',
    summary:
      'Posting concise Slack status updates during incidents/deployments and writing blameless Root Cause Analysis (RCA) & runbooks.',
    proof:
      'Implemented Slack Block Kit incident timelines, weekly Grafana-to-Slack SLO reliability digests, and automated S3/JIRA blameless postmortem generation.',
  },
  {
    id: 'dev-first-delivery',
    code: 'OPS-03',
    icon: GitPullRequest,
    title: 'Developer-First Delivery',
    summary:
      'Building self-service CI/CD pipelines and isolated feature environments that unblock application engineering teams.',
    proof:
      'Provisioned per-PR AWS ECS Fargate + RDS preview URLs with Playwright smoke test comments directly on PRs, cutting review cycles from ~2 days to ~4 hours.',
  },
  {
    id: 'actionable-security',
    code: 'OPS-04',
    icon: BookOpenCheck,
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
    <section id="team-ops" className="border-b border-[#D6D3C9] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.36, ease: EASE_OUT }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5"
        >
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E84A1A] mb-1.5">
              SECTION 03 // TEAM OPERATIONS & COLLABORATION
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] tracking-tight">
              Production Team Workflow & Engineering Communication
            </h2>
          </div>
          <p className="text-sm text-[#57554E] max-w-md">
            Built for cross-functional engineering squads using Jira, Linear, Slack, GitHub PR workflows, runbooks, and blameless postmortems.
          </p>
        </motion.div>

        <motion.div
          variants={blueprintLineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          style={{ transformOrigin: 'left' }}
          className="h-px bg-[#D6D3C9] w-full mb-8"
        />

        {/* Workflow & Collaboration Tool Grid */}
        <motion.div
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-[#D6D3C9] bg-[#FAF9F5] mb-8"
        >
          {WORKFLOW_TOOLS.map((tool) => (
            <motion.div
              key={tool.name}
              variants={cardStaggerItem}
              className="p-5 border-b border-r border-[#D6D3C9] flex flex-col gap-1.5 hover:bg-[#F4F3EE]/60 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-[#141413]">
                  {tool.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[#ECEAE2] text-[#57554E]">
                  {tool.role}
                </span>
              </div>
              <p className="text-xs text-[#57554E] leading-relaxed">
                {tool.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Engineering Communication — Slide-Down Expanders */}
        <div className="border border-[#D6D3C9] bg-[#FAF9F5] divide-y divide-[#D6D3C9]">
          <div className="px-5 py-3 bg-[#ECEAE2]/70 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#57554E]">
            <span className="font-semibold text-[#141413]">
              ENGINEERING COMMUNICATION STANDARDS
            </span>
            <span>SELECT ROW TO INSPECT EVIDENCE</span>
          </div>

          {COMMUNICATION_PRACTICES.map((item) => {
            const Icon = item.icon;
            const isOpen = openPracticeId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenPracticeId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-start sm:items-center justify-between gap-4 hover:bg-[#F4F3EE]/70 transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-[#E84A1A] pt-0.5 shrink-0">
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#141413] shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-base font-bold text-[#141413]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#57554E] mt-0.5 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="text-[#57554E] pt-1 sm:pt-0 shrink-0"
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
                      className="overflow-hidden bg-[#F4F3EE]/80 border-t border-[#D6D3C9]"
                    >
                      <div className="px-5 py-3.5 pl-14 text-xs sm:text-sm text-[#141413] leading-relaxed">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 bg-[#141413] text-[#FAF9F5] mr-2">
                          IMPLEMENTATION PROOF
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
