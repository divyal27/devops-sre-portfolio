export const profile = {
  name: 'Divyal Padalkar',
  specCode: 'ENG-SPEC // 2027',
  roles: ['DevOps', 'SRE', 'DevSecOps'],
  rolesDisplay: 'DevOps · SRE · DevSecOps',
  location: 'Pune, India',
  availability: 'OPEN FOR ENTRY-LEVEL ROLES',
  email: 'divyal0612@gmail.com',
  phone: '+91 7498841528',
  github: 'https://github.com/divyal27',
  linkedin: 'https://www.linkedin.com/in/divyal-padalkar2704',
  portfolioRepo: 'https://github.com/divyal27/devops-sre-portfolio',
  resumeTexUrl: '/resume.tex',
  positioning:
    'Entry-level platform and reliability engineer with production DevOps internship experience automating AWS infrastructure, Kubernetes GitOps delivery, OpenTelemetry observability, and shift-left security gates.',

  verifiedImpact: [
    {
      code: 'M-01',
      label: 'MTTR Reduction',
      value: '-35%',
      detail: '40m → 26m avg resolution across 3 services (ELK + Prometheus)',
      source: 'Hisan Labs Internship',
    },
    {
      code: 'M-02',
      label: 'Env Provisioning',
      value: '~50%',
      detail: 'Faster staging & prod configuration via Ansible playbooks',
      source: 'Hisan Labs Internship',
    },
    {
      code: 'M-03',
      label: 'Deploy Failures',
      value: '-30%',
      detail: 'Pre-production quality gates enforced in GitHub Actions',
      source: 'Hisan Labs Internship',
    },
  ],

  experience: [
    {
      id: 'hisan-labs',
      code: 'EXP-01',
      company: 'Hisan Labs Pvt. Ltd.',
      role: 'DevOps Intern',
      period: 'Feb 2026 — Present',
      location: 'Pune, India',
      achievements: [
        'Automated staging and production configuration management with Ansible playbooks, ensuring environment parity and cutting manual setup time by ~50%.',
        'Reduced MTTR by ~35% across 3 critical services (40 min down to 26 min average) by configuring ELK Stack alerting and Prometheus recording/alerting rules.',
        'Built GitHub Actions CI/CD workflows for pre-production acceptance testing, enforcing automated quality gates and reducing failed deployments by ~30%.',
      ],
      tools: ['Ansible', 'ELK Stack', 'Prometheus', 'GitHub Actions', 'Docker', 'Linux'],
    },
    {
      id: 'widesoftech',
      code: 'EXP-02',
      company: 'Widesoftech Pvt. Ltd.',
      role: 'Full Stack Web Development Intern',
      period: 'Jan 2026 — Feb 2026',
      location: 'Pune, India',
      achievements: [
        'Built and deployed InternMeets, a live student internship platform, owning deployment, debugging, and production incident resolution in under 4 weeks.',
        'Containerized the application stack with Docker to standardize local and staging developer environments.',
      ],
      tools: ['Docker', 'React', 'Node.js', 'REST APIs', 'Git'],
    },
  ],

  education: {
    code: 'EDU-01',
    institution: 'Genba Sopanrao Moze College of Engineering, SPPU',
    degree: 'B.E. in Computer Engineering',
    period: '2023 — 2027',
    location: 'Pune, India',
  },
};
