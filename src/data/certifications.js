/**
 * Verified Certifications & Credentials
 *
 * Pre-populated strictly with credentials verified from the workspace resume (resume.tex).
 * LinkedIn (https://www.linkedin.com/in/divyal-padalkar2704) requires authentication for
 * automated retrieval — add any additional credentials, issued dates, credential IDs, or
 * verification URLs from LinkedIn below without fabricating values.
 *
 * @typedef {Object} Certification
 * @property {string} id
 * @property {string} code
 * @property {string} name
 * @property {string} issuer
 * @property {string} domain
 * @property {string} summary
 * @property {string} status - e.g. 'Verified (Resume)' | 'Active' | 'In Progress'
 * @property {string | null} issuedDate - Paste month/year from LinkedIn when available
 * @property {string | null} credentialId - Paste credential ID from LinkedIn when available
 * @property {string | null} verificationUrl - Paste public credential URL from LinkedIn when available
 */

/** @type {Certification[]} */
export const certifications = [
  {
    id: 'aws-advanced-testing-devops',
    code: 'CERT-01',
    name: 'Advanced Testing Practices Using AWS DevOps Tools',
    issuer: 'Amazon Web Services (AWS)',
    domain: 'Cloud CI/CD & Automated Verification',
    summary:
      'Automated quality gates, CodeBuild, CodePipeline, synthetic canary verification, and continuous delivery workflows on AWS.',
    status: 'Verified (Resume)',
    issuedDate: null,
    credentialId: null,
    verificationUrl: null,
  },
  {
    id: 'anthropic-claude-api',
    code: 'CERT-02',
    name: 'Building with the Claude API',
    issuer: 'Anthropic',
    domain: 'AI & Platform Automation',
    summary:
      'Architecting structured LLM workflows, tool execution pipelines, and reliable automation integrations.',
    status: 'Verified (Resume)',
    issuedDate: null,
    credentialId: null,
    verificationUrl: null,
  },
  {
    id: 'anthropic-claude-code',
    code: 'CERT-03',
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    domain: 'Developer Automation & CLI Workflows',
    summary:
      'CLI-driven engineering workflows, multi-file refactoring, and automated verification pipelines.',
    status: 'Verified (Resume)',
    issuedDate: null,
    credentialId: null,
    verificationUrl: null,
  },
];
