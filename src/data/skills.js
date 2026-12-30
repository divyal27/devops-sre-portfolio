/**
 * Domain-Grouped Skills Matrix (Proof over Claims — no fake percentage bars).
 * Every tool maps directly to the verified project IDs in src/data/projects.js.
 */
export const skillDomains = [
  {
    id: 'cicd-gitops',
    code: 'D-01',
    domain: 'CI/CD & GitOps',
    tools: [
      {
        name: 'GitHub Actions',
        projectIds: [
          'gitops-eks-platform',
          'ephemeral-pr-environments',
          'slops-sre-platform',
          'container-supply-chain-security',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'ArgoCD',
        projectIds: ['gitops-eks-platform'],
      },
      {
        name: 'Argo Rollouts',
        projectIds: ['gitops-eks-platform'],
      },
      {
        name: 'Helm',
        projectIds: ['gitops-eks-platform'],
      },
      {
        name: 'Playwright Smoke Gates',
        projectIds: ['ephemeral-pr-environments'],
      },
    ],
  },
  {
    id: 'cloud-iac',
    code: 'D-02',
    domain: 'Cloud & IaC',
    tools: [
      {
        name: 'Terraform',
        projectIds: [
          'gitops-eks-platform',
          'ephemeral-pr-environments',
          'autoremediate-slops',
          'container-supply-chain-security',
          'zero-trust-aws-network',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'AWS EKS',
        projectIds: [
          'gitops-eks-platform',
          'centralized-observability-platform',
          'sre-capacity-manager',
          'slops-sre-platform',
          'container-supply-chain-security',
          'zero-trust-aws-network',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'AWS ECS Fargate & RDS',
        projectIds: ['ephemeral-pr-environments'],
      },
      {
        name: 'AWS Lambda & EventBridge',
        projectIds: [
          'ephemeral-pr-environments',
          'autoremediate-slops',
          'zero-trust-aws-network',
        ],
      },
      {
        name: 'AWS SSM Automation',
        projectIds: ['autoremediate-slops'],
      },
      {
        name: 'Ansible',
        projectIds: [],
        internshipNote: 'Production staging/prod automation at Hisan Labs (~50% faster setup)',
      },
    ],
  },
  {
    id: 'containers-k8s',
    code: 'D-03',
    domain: 'Containers & Kubernetes',
    tools: [
      {
        name: 'Kubernetes',
        projectIds: [
          'gitops-eks-platform',
          'centralized-observability-platform',
          'sre-capacity-manager',
          'slops-sre-platform',
          'container-supply-chain-security',
          'zero-trust-aws-network',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'Docker',
        projectIds: [
          'gitops-eks-platform',
          'ephemeral-pr-environments',
          'centralized-observability-platform',
          'container-supply-chain-security',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'KEDA',
        projectIds: ['sre-capacity-manager'],
      },
      {
        name: 'HPA & VPA',
        projectIds: ['gitops-eks-platform', 'sre-capacity-manager'],
      },
      {
        name: 'Harbor & Amazon ECR',
        projectIds: [
          'gitops-eks-platform',
          'ephemeral-pr-environments',
          'container-supply-chain-security',
        ],
      },
    ],
  },
  {
    id: 'observability-reliability',
    code: 'D-04',
    domain: 'Observability & Reliability',
    tools: [
      {
        name: 'Prometheus & PromQL',
        projectIds: [
          'gitops-eks-platform',
          'centralized-observability-platform',
          'sre-capacity-manager',
          'slops-sre-platform',
          'autoremediate-slops',
        ],
      },
      {
        name: 'Grafana',
        projectIds: [
          'gitops-eks-platform',
          'centralized-observability-platform',
          'sre-capacity-manager',
          'slops-sre-platform',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'OpenTelemetry & Jaeger',
        projectIds: [
          'centralized-observability-platform',
          'ephemeral-pr-environments',
        ],
      },
      {
        name: 'Loki, Promtail & ELK',
        projectIds: ['centralized-observability-platform'],
        internshipNote: 'ELK alerting at Hisan Labs (-35% MTTR)',
      },
      {
        name: 'Chaos Mesh',
        projectIds: ['slops-sre-platform'],
      },
      {
        name: 'Kubecost & Prophet',
        projectIds: ['sre-capacity-manager'],
      },
    ],
  },
  {
    id: 'security-compliance',
    code: 'D-05',
    domain: 'Security & Compliance',
    tools: [
      {
        name: 'Kyverno & OPA Gatekeeper',
        projectIds: [
          'gitops-eks-platform',
          'container-supply-chain-security',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'Trivy & Syft (SBOM)',
        projectIds: [
          'container-supply-chain-security',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'Cosign & Sigstore',
        projectIds: ['container-supply-chain-security'],
      },
      {
        name: 'HashiCorp Vault PKI',
        projectIds: ['zero-trust-aws-network'],
      },
      {
        name: 'Semgrep, TruffleHog & Checkov',
        projectIds: ['shift-left-security-pipeline'],
      },
      {
        name: 'Falco & AWS Security Hub',
        projectIds: ['shift-left-security-pipeline', 'zero-trust-aws-network'],
      },
    ],
  },
  {
    id: 'linux-networking',
    code: 'D-06',
    domain: 'Linux & Networking',
    tools: [
      {
        name: 'Istio Service Mesh (mTLS)',
        projectIds: ['zero-trust-aws-network'],
      },
      {
        name: 'AWS VPC, ALB & Route53',
        projectIds: ['gitops-eks-platform', 'ephemeral-pr-environments'],
      },
      {
        name: 'Nginx Ingress / Proxy',
        projectIds: ['gitops-eks-platform', 'slops-sre-platform'],
      },
      {
        name: 'Linux & Bash Scripting',
        projectIds: [
          'gitops-eks-platform',
          'container-supply-chain-security',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'Python Automation',
        projectIds: [
          'sre-capacity-manager',
          'autoremediate-slops',
          'slops-sre-platform',
          'zero-trust-aws-network',
        ],
      },
    ],
  },
  {
    id: 'team-ops-workflow',
    code: 'D-07',
    domain: 'Team & Ops Workflow',
    tools: [
      {
        name: 'Jira',
        projectIds: ['ephemeral-pr-environments', 'autoremediate-slops'],
      },
      {
        name: 'Linear',
        projectIds: [],
        internshipNote: 'Scoped sprint/infra issue tracking with acceptance criteria & rollback steps',
      },
      {
        name: 'Slack',
        projectIds: [
          'gitops-eks-platform',
          'autoremediate-slops',
          'slops-sre-platform',
        ],
      },
      {
        name: 'GitHub Workflows',
        projectIds: [
          'gitops-eks-platform',
          'ephemeral-pr-environments',
          'slops-sre-platform',
          'container-supply-chain-security',
          'shift-left-security-pipeline',
        ],
      },
      {
        name: 'Runbook Documentation',
        projectIds: ['autoremediate-slops', 'slops-sre-platform'],
      },
      {
        name: 'Incident Postmortems',
        projectIds: ['autoremediate-slops', 'slops-sre-platform'],
      },
    ],
  },
];
