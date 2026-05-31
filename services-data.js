/**
 * Shared service content used on the homepage and detail pages.
 * Each service has a unique slug used in the URL: service-detail.html?service=SLUG
 */
var SERVICES = {
  "custom-platforms": {
    slug: "custom-platforms",
    title: "Custom Platforms",
    tagline: "Scalable web and mobile applications built to last",
    summary:
      "We architect and ship production-grade platforms — from greenfield MVPs to legacy rewrites — with clean code, automated testing, and deployment pipelines from sprint one.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
    tags: ["React / Next.js", "Node & Python", "PostgreSQL"],
    image: "images/services/custom-platforms.jpg",
    imageAlt: "Developers building a custom software platform",
    overview: [
      "Your product deserves more than a prototype that barely scales. Our platform engineers partner with your product team to define domain models, API contracts, and frontend architecture that grow with your user base — without costly rewrites every eighteen months.",
      "Every engagement includes automated test coverage targets, observability hooks, and documentation your internal team can maintain after handoff. We ship in two-week sprints with staging environments you can share with investors and customers at any time."
    ],
    features: [
      "Full-stack application development (web & mobile)",
      "API design with OpenAPI specs and versioning strategy",
      "Database modeling, migrations, and performance tuning",
      "Component libraries and design-system implementation",
      "End-to-end and integration test suites",
      "CI/CD pipelines with preview deployments"
    ],
    deliverables: [
      { title: "Technical blueprint", desc: "Architecture diagrams, ADRs, and phased roadmap" },
      { title: "Production codebase", desc: "Documented repos with README and runbooks" },
      { title: "Staging & production", desc: "Deployed environments with monitoring dashboards" },
      { title: "Knowledge transfer", desc: "Recorded walkthroughs and pairing sessions" }
    ],
    process: [
      { step: "Discovery", desc: "Map user journeys, integrations, and non-functional requirements." },
      { step: "Foundation", desc: "Scaffold repos, CI/CD, auth, and core data models." },
      { step: "Iterate", desc: "Ship features in sprints with demos and stakeholder feedback." },
      { step: "Harden", desc: "Load testing, security review, and launch support." }
    ],
    startingAt: "$12,000 / month",
    related: ["cloud-devops", "product-design", "dedicated-teams"]
  },

  "cloud-devops": {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    tagline: "Infrastructure that scales reliably and costs less over time",
    summary:
      "Infrastructure as code, observability stacks, and cost-optimized deployments on AWS, GCP, and Azure — managed by engineers who have run production at scale.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>`,
    tags: ["Kubernetes", "Terraform", "Datadog"],
    image: "images/services/cloud-devops.jpg",
    imageAlt: "Cloud infrastructure and global network visualization",
    overview: [
      "Modern software lives or dies on infrastructure reliability. We design cloud-native systems with redundancy, auto-scaling, and disaster recovery baked in — not bolted on after an outage.",
      "Our DevOps practice emphasizes infrastructure as code, immutable deployments, and FinOps discipline so your cloud bill stays predictable as traffic grows."
    ],
    features: [
      "Multi-cloud and hybrid architecture design",
      "Kubernetes cluster setup and GitOps workflows",
      "Terraform / Pulumi modules with environment parity",
      "Observability: metrics, logs, traces, and alerting",
      "Incident response runbooks and on-call setup",
      "Cost analysis and rightsizing recommendations"
    ],
    deliverables: [
      { title: "IaC repository", desc: "Version-controlled infrastructure with CI validation" },
      { title: "Runbooks", desc: "Incident playbooks and escalation procedures" },
      { title: "Dashboards", desc: "SLO tracking and capacity planning views" },
      { title: "Security baseline", desc: "Network policies, secrets management, IAM least-privilege" }
    ],
    process: [
      { step: "Audit", desc: "Review current infra, costs, and reliability gaps." },
      { step: "Design", desc: "Target architecture with migration path and risk register." },
      { step: "Implement", desc: "Roll out IaC, pipelines, and observability incrementally." },
      { step: "Operate", desc: "24/7 monitoring with defined SLAs and monthly reviews." }
    ],
    startingAt: "$12,000 / month",
    related: ["custom-platforms", "security-compliance", "dedicated-teams"]
  },

  "security-compliance": {
    slug: "security-compliance",
    title: "Security & Compliance",
    tagline: "Enterprise-grade security woven into how you build software",
    summary:
      "SOC 2 readiness, penetration testing, and secure SDLC practices integrated into your delivery pipeline — so compliance accelerates shipping instead of blocking it.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    tags: ["SOC 2", "HIPAA", "Zero-trust"],
    image: "images/services/security-compliance.jpg",
    imageAlt: "Cybersecurity and compliance systems",
    overview: [
      "Regulated industries and enterprise buyers expect proof that your software protects customer data. We help you achieve and maintain SOC 2, HIPAA, and ISO-aligned controls without slowing your engineering velocity.",
      "Security is embedded in every sprint: threat modeling, dependency scanning, secrets rotation, and penetration testing schedules that match your release cadence."
    ],
    features: [
      "SOC 2 Type I & II readiness programs",
      "HIPAA and GDPR technical safeguards",
      "Penetration testing coordination and remediation",
      "Secure SDLC: SAST, DAST, and dependency scanning",
      "Identity & access management architecture",
      "Vendor risk assessments and security questionnaires"
    ],
    deliverables: [
      { title: "Control matrix", desc: "Mapped policies to technical implementations" },
      { title: "Evidence package", desc: "Audit-ready documentation and screenshots" },
      { title: "Remediation plan", desc: "Prioritized findings with owner assignments" },
      { title: "Training", desc: "Developer security workshops and secure coding guides" }
    ],
    process: [
      { step: "Gap analysis", desc: "Compare current state against target framework." },
      { step: "Remediate", desc: "Fix critical findings and implement controls in CI/CD." },
      { step: "Validate", desc: "Internal audits and third-party pen tests." },
      { step: "Maintain", desc: "Continuous monitoring and annual recertification support." }
    ],
    startingAt: "Custom engagement",
    related: ["cloud-devops", "custom-platforms", "dedicated-teams"]
  },

  "ai-integration": {
    slug: "ai-integration",
    title: "AI Integration",
    tagline: "Production-grade AI that respects your data and your users",
    summary:
      "LLM workflows, RAG pipelines, and intelligent automation designed for accuracy, latency, and cost — with guardrails that keep your brand and compliance team confident.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    tags: ["RAG", "Fine-tuning", "MLOps"],
    image: "images/services/ai-integration.jpg",
    imageAlt: "Artificial intelligence and machine learning technology",
    overview: [
      "AI demos are easy; production AI is hard. We build retrieval-augmented systems, agent workflows, and fine-tuned models that integrate with your existing product — with evaluation harnesses, fallback logic, and human-in-the-loop review where it matters.",
      "Your data stays in your VPC. We design pipelines for PII redaction, prompt injection defense, and cost caps so token spend never surprises your finance team."
    ],
    features: [
      "RAG architecture with vector stores and chunking strategies",
      "Multi-model routing for cost vs. quality tradeoffs",
      "Evaluation suites with golden datasets and regression tests",
      "Agent orchestration with tool use and approval gates",
      "Fine-tuning pipelines for domain-specific accuracy",
      "MLOps: versioning, A/B tests, and drift monitoring"
    ],
    deliverables: [
      { title: "AI architecture doc", desc: "Data flow, model selection, and latency budgets" },
      { title: "Production API", desc: "Rate-limited endpoints with auth and logging" },
      { title: "Eval dashboard", desc: "Accuracy, hallucination rate, and cost per query" },
      { title: "Playbook", desc: "Prompt library and iteration guidelines for your team" }
    ],
    process: [
      { step: "Use-case design", desc: "Define success metrics, guardrails, and failure modes." },
      { step: "Prototype", desc: "Rapid POC with real data in a secure sandbox." },
      { step: "Productionize", desc: "Harden APIs, add monitoring, and ship behind feature flags." },
      { step: "Optimize", desc: "Iterate on prompts, models, and retrieval for ROI." }
    ],
    startingAt: "$28,000 / month",
    related: ["custom-platforms", "cloud-devops", "security-compliance"]
  },

  "product-design": {
    slug: "product-design",
    title: "Product Design",
    tagline: "Research-driven UX that aligns teams before code is written",
    summary:
      "Design systems, high-fidelity prototypes, and usability testing that reduce rework, accelerate stakeholder buy-in, and deliver interfaces users actually love.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>`,
    tags: ["Figma", "Design tokens", "Usability testing"],
    image: "images/services/product-design.jpg",
    imageAlt: "Product designer working on UX wireframes",
    overview: [
      "Great engineering starts with clarity on what to build. Our product designers run discovery workshops, map user flows, and deliver interactive prototypes that engineering can estimate against — cutting scope creep before it starts.",
      "We build scalable design systems with tokens, components, and documentation so your brand stays consistent across web, mobile, and marketing surfaces."
    ],
    features: [
      "User research and journey mapping",
      "Wireframes and high-fidelity Figma prototypes",
      "Design systems with tokens and component libraries",
      "Accessibility audits (WCAG 2.1 AA alignment)",
      "Usability testing with recorded sessions and reports",
      "Developer handoff with specs and interaction notes"
    ],
    deliverables: [
      { title: "Research report", desc: "Personas, pain points, and opportunity areas" },
      { title: "Figma library", desc: "Components, variants, and design tokens" },
      { title: "Clickable prototype", desc: "Stakeholder-ready flows for validation" },
      { title: "Handoff package", desc: "Redlines, spacing, and motion guidelines" }
    ],
    process: [
      { step: "Discover", desc: "Interviews, analytics review, and competitive audit." },
      { step: "Define", desc: "Information architecture and core user flows." },
      { step: "Design", desc: "Visual exploration, system build, and prototyping." },
      { step: "Validate", desc: "Usability tests and iteration before dev kickoff." }
    ],
    startingAt: "$12,000 / month",
    related: ["custom-platforms", "dedicated-teams", "ai-integration"]
  },

  "dedicated-teams": {
    slug: "dedicated-teams",
    title: "Dedicated Teams",
    tagline: "Senior engineers embedded as an extension of your org",
    summary:
      "Fully integrated squads with tech leads, designers, and engineers who attend your standups, use your tools, and deliver with transparent velocity — backed by SLAs.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
    tags: ["Staff aug", "Tech lead", "SLA-backed"],
    image: "images/services/dedicated-teams.jpg",
    imageAlt: "Collaborative engineering team in a modern office",
    overview: [
      "When you need capacity without the overhead of hiring, our dedicated teams plug into your rituals — sprint planning, code review, and incident response — while bringing senior leadership you can trust to push back on bad ideas.",
      "Every squad includes a tech lead accountable for architecture decisions, a delivery manager for timeline transparency, and engineers vetted through our technical bar (top 3% of applicants)."
    ],
    features: [
      "Cross-functional squads (5–7 specialists)",
      "Embedded in Slack, Jira, and your Git workflow",
      "Weekly velocity reports and burndown visibility",
      "Tech lead ownership of architecture and PR quality",
      "Flexible scaling up or down with 30-day notice",
      "SLA-backed response times for critical issues"
    ],
    deliverables: [
      { title: "Team charter", desc: "Roles, rituals, and communication norms" },
      { title: "Velocity dashboard", desc: "Sprint metrics shared with your leadership" },
      { title: "Quarterly review", desc: "Outcomes, roadmap alignment, and team health" },
      { title: "Smooth offboarding", desc: "Documentation and transition if you bring roles in-house" }
    ],
    process: [
      { step: "Match", desc: "Skills assessment and culture-fit interviews with your leads." },
      { step: "Onboard", desc: "Two-week immersion in codebase, domain, and stakeholders." },
      { step: "Deliver", desc: "Ongoing sprint execution with demos every two weeks." },
      { step: "Scale", desc: "Adjust team size and composition as priorities shift." }
    ],
    startingAt: "$28,000 / month",
    related: ["custom-platforms", "cloud-devops", "product-design"]
  }
}

/**
 * Normalize and resolve a service slug from the URL.
 * Supports direct keys, slug property lookup, and common aliases.
 */
var getServiceBySlug = function (rawSlug) {
  if (!rawSlug) return null

  const catalog = typeof window !== "undefined" && window.SERVICES ? window.SERVICES : SERVICES
  if (!catalog) return null

  const slug = decodeURIComponent(String(rawSlug)).trim().toLowerCase()

  const aliases = {
    security: "security-compliance",
    "security-and-compliance": "security-compliance",
    devops: "cloud-devops",
    "cloud-and-devops": "cloud-devops",
    ai: "ai-integration",
    design: "product-design",
    teams: "dedicated-teams",
    platforms: "custom-platforms"
  }

  const key = aliases[slug] || slug
  if (catalog[key]) return catalog[key]

  return Object.values(catalog).find((entry) => entry.slug === key) || null
}

// Ensure detail scripts can always read the catalog (file://, subpaths, strict mode)
if (typeof window !== "undefined") {
  window.SERVICES = SERVICES
  window.getServiceBySlug = getServiceBySlug
}
