export interface CuratedImage {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  badge: string;
  section: string;
}

export const CURATED_IMAGES: CuratedImage[] = [
  {
    id: "hero-core",
    src: "/images/hero-memory-core.jpeg",
    title: "Layered Memory Core & Collaborating Nodes",
    subtitle:
      "Brand concept illustrating how isolated agent streams converge into a unified, versioned memory core with vector, graph, and timeline recall.",
    badge: "Hero Visual",
    section: "Vision",
  },
  {
    id: "master-overview",
    src: "/images/master-overview.png",
    title: "Master Platform Infographic",
    subtitle:
      "End-to-end overview of MNEMORA AI covering vision, multi-agent architecture, memory pipeline, system blueprint, memory types, and projected outcomes.",
    badge: "Overview",
    section: "Comparison",
  },
  {
    id: "platform-continuity",
    src: "/images/platform-continuity.png",
    title: "Knowledge Continuity & Organizational Memory Model",
    subtitle:
      "Highlights the contrast between working without vs. with MNEMORA AI, the 5-tier organizational memory pyramid, and the Knowledge Galaxy UI concept.",
    badge: "Continuity",
    section: "Problem & Contrast",
  },
  {
    id: "memory-intelligence-team",
    src: "/images/memory-intelligence-team.png",
    title: "Memory Intelligence Team & Sample Product UI",
    subtitle:
      "Maps the Memory Intelligence Team, Organizational Knowledge Graph, continuous lifecycle loop, and preview screens for Hub, Graph, and Decision Timeline.",
    badge: "Team & UI",
    section: "Agents",
  },
  {
    id: "orchestration-graph",
    src: "/images/orchestration-graph.jpeg",
    title: "Multi-Agent Orchestration Graph",
    subtitle:
      "Logical delegation pattern where a Supervisor coordinates Research, Code, and QA agents over shared memory and a tool registry with a feedback loop.",
    badge: "Orchestration",
    section: "Agents",
  },
  {
    id: "unified-memory-architecture",
    src: "/images/unified-memory-architecture.jpeg",
    title: "Unified Agent Memory Architecture",
    subtitle:
      "External persistent memory layer spanning Ingest Hooks, Append-Only Event Stream, Graph Database, Dream-Phase Consolidation, and Intelligent Retrieval.",
    badge: "Architecture",
    section: "Pipeline",
  },
  {
    id: "five-component-pipeline",
    src: "/images/five-component-pipeline.jpeg",
    title: "Five-Component Memory Pipeline & MCP Tools",
    subtitle:
      "Concrete blueprint connecting Data Pipeline, Memory Extraction & Normalization, Unified Memory Graph, MCP Server Tools, and Agent Harnesses.",
    badge: "Pipeline",
    section: "Pipeline",
  },
];

export const PROBLEMS = [
  {
    title: "Constant Rediscovery",
    description:
      "Agents repeatedly re-learn repository structure, API conventions, and prior fixes because knowledge dies with every session.",
  },
  {
    title: "Lost Decision Rationale",
    description:
      "Critical architecture choices get detached from why they were made—leading new agents to undo or contradict approved designs.",
  },
  {
    title: "Noisy Raw Chat Logs",
    description:
      "Dumping every prompt and response into a vector store creates duplication, clutter, privacy risk, and weak retrieval accuracy.",
  },
  {
    title: "Stale Truth & Silent Drift",
    description:
      "When code, APIs, or runbooks change, static memory stays frozen and quietly feeds outdated instructions to active workflows.",
  },
  {
    title: "Spreading Hallucinations",
    description:
      "Shared memory without independent verification, ownership, and provenance lets one wrong claim infect every agent on the team.",
  },
  {
    title: "Broken Task Handoffs",
    description:
      "Long-running and cross-team work lacks a verified checkpoint for a fresh agent to pick up cleanly without starting over.",
  },
];

export const DIFFERENTIATORS = [
  {
    dimension: "Memory Scope",
    traditional: "Isolated conversation history per agent or session",
    mnemora: "Shared, structured, governed organizational memory across roles",
  },
  {
    dimension: "What Gets Stored",
    traditional: "Raw, unverified text transcripts and prompt dumps",
    mnemora: "Evidence-backed, typed knowledge with lineage and lifecycle",
  },
  {
    dimension: "Who Manages It",
    traditional: "A single memory agent or passive vector database",
    mnemora: "A coordinated team of specialist memory agents with gates",
  },
  {
    dimension: "Handling Change",
    traditional: "Static knowledge base that silently goes stale",
    mnemora: "Version-aware memory tracking supersession and source changes",
  },
  {
    dimension: "How It Retrieves",
    traditional: "Generic semantic similarity search over everything",
    mnemora: "Task-conditioned hybrid retrieval with permission & trust ranking",
  },
  {
    dimension: "Human Oversight",
    traditional: "Humans manually write and clean up wiki docs",
    mnemora: "Agents propose & maintain; humans approve high-impact changes",
  },
  {
    dimension: "Measure of Success",
    traditional: "Storing the maximum volume of tokens and logs",
    mnemora: "Usefulness, correctness, freshness, and real task outcomes",
  },
];

export const GOALS = [
  "Persistent project & org knowledge across agent sessions",
  "Agent-driven capture, verification, classification, and maintenance",
  "Evidence-linked decisions, lessons, facts, and procedures",
  "Scoped shared memory with access controls and audit trails",
  "Compact, task-specific memory briefs delivered before and during work",
];

export const NON_GOALS = [
  "Simply storing every prompt and response forever",
  "Replacing Git, issue trackers, databases, or doc systems",
  "Treating an LLM’s self-confidence as proof of correctness",
  "One unrestricted memory pool for every agent or tenant",
  "Injecting the entire memory corpus into every model context",
];

export type AgentGroup = "orchestration" | "capture" | "verify" | "retrieve";

export interface AgentRole {
  name: string;
  group: AgentGroup;
  summary: string;
  output: string;
  highlight?: boolean;
}

export const AGENT_GROUPS: { id: AgentGroup; label: string; tagline: string }[] = [
  {
    id: "orchestration",
    label: "Orchestration",
    tagline: "Routes work, sets boundaries, and tracks checkpoints.",
  },
  {
    id: "capture",
    label: "Capture & Structure",
    tagline: "Turns raw work artifacts into typed, linked candidates.",
  },
  {
    id: "verify",
    label: "Verify & Govern",
    tagline: "Checks evidence, resolves conflicts, and protects access.",
  },
  {
    id: "retrieve",
    label: "Retrieve & Evolve",
    tagline: "Builds compact briefs and learns from real task outcomes.",
  },
];

export const AGENT_ROLES: AgentRole[] = [
  {
    name: "Memory Orchestrator",
    group: "orchestration",
    summary:
      "Coordinates the full memory lifecycle—routing tasks to parallel specialists with retries, timeouts, and durable checkpoints.",
    output: "Workflow state & agent assignments",
    highlight: true,
  },
  {
    name: "Task & Context Analyzer",
    group: "orchestration",
    summary:
      "Reads task intent, target repository, entities, constraints, sensitivity level, and exact memory requirements before execution.",
    output: "Structured retrieval & capture plan",
  },
  {
    name: "Knowledge Extraction Agent",
    group: "capture",
    summary:
      "Scans completed tasks, PRs, reviews, and incidents to pull out reusable facts, decisions, patterns, and relationships.",
    output: "Candidate memory records",
  },
  {
    name: "Architecture & Decision Agent",
    group: "capture",
    summary:
      "Captures ADRs, design trade-offs, alternatives rejected, constraints, dependencies, and version supersession.",
    output: "Decision graph & ADR memories",
  },
  {
    name: "Experience & Lessons Agent",
    group: "capture",
    summary:
      "Distills what worked, root causes of failures, debugging steps, incident fixes, and reusable engineering playbooks.",
    output: "Lessons learned & playbooks",
  },
  {
    name: "Taxonomy & Entity Agent",
    group: "capture",
    summary:
      "Normalizes concepts, tags, owners, services, and versions; links relationships into the knowledge graph and spots duplicates.",
    output: "Canonical entities & graph edges",
  },
  {
    name: "Evidence & Verification Agent",
    group: "verify",
    summary:
      "Independently checks candidate claims against source code, tests, approvals, and corroborating artifacts—never trusting self-confidence alone.",
    output: "Verified, qualified, or rejected verdict",
    highlight: true,
  },
  {
    name: "Conflict & Freshness Agent",
    group: "verify",
    summary:
      "Detects contradictions, incompatible versions, stale dependencies, and expired procedures instead of silently overwriting truth.",
    output: "Conflict cases & revalidation flags",
  },
  {
    name: "Memory Curator Agent",
    group: "verify",
    summary:
      "Ranks verified candidates by durability, usefulness, novelty, and risk—deduplicating and preparing clean, immutable versions.",
    output: "Curated durable memory entries",
  },
  {
    name: "Privacy & Governance Agent",
    group: "verify",
    summary:
      "Enforces tenant/project/role boundaries, redacts secrets and PII, and records policy decisions with full audit lineage.",
    output: "Access verdict & audit record",
  },
  {
    name: "Human Approval Gate",
    group: "verify",
    summary:
      "Holds high-impact, ambiguous, policy, security, or critical architecture updates until an authorized human reviews and approves.",
    output: "Approved, edited, or rejected decision",
    highlight: true,
  },
  {
    name: "Retrieval & Context Agent",
    group: "retrieve",
    summary:
      "Combines exact, semantic, graph, and temporal search under strict permissions to assemble a concise, cited Memory Brief.",
    output: "Ranked context pack with citations",
    highlight: true,
  },
  {
    name: "Feedback & Evaluation Agent",
    group: "retrieve",
    summary:
      "Tracks whether retrieved memories actually helped complete the task—tuning ranking quality and scheduling targeted reviews.",
    output: "Utility metrics & review tasks",
  },
];

export const LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "Capture",
    desc: "Collect artifacts, code changes, tests, ADRs, and outcomes within authorized scope.",
  },
  {
    step: "02",
    title: "Extract & Structure",
    desc: "Identify reusable facts, decisions, lessons, entities, and sensitive items linked to source.",
  },
  {
    step: "03",
    title: "Verify & Check Conflicts",
    desc: "Independently validate claims against evidence, normalize entities, and flag contradictions.",
  },
  {
    step: "04",
    title: "Curate & Govern",
    desc: "Score durability and route low-risk items to publish; hold high-impact changes for human approval.",
  },
  {
    step: "05",
    title: "Retrieve as a Brief",
    desc: "Deliver compact, permission-filtered, cited context packs before and during the next task.",
  },
  {
    step: "06",
    title: "Evolve from Feedback",
    desc: "Measure downstream task outcomes, lower stale scores on source change, and continuously improve.",
  },
];

export const MEMORY_TYPES = [
  { name: "Verified Fact", example: "Supported runtime, API contract, service owner" },
  { name: "Architecture Decision", example: "Chosen design, rationale, alternatives, approver" },
  { name: "Project Context", example: "Goals, scope, active constraints, milestones" },
  { name: "Technical Pattern", example: "Approved implementation convention linked to repo" },
  { name: "Lesson Learned", example: "Root cause, failed attempt, verified fix" },
  { name: "Procedure / Runbook", example: "Operational steps, validation, rollback plan" },
  { name: "Entity & Relationship", example: "Service dependencies and team ownership edges" },
  { name: "Working Agreement", example: "Team conventions & agent output contracts" },
  { name: "Open Question", example: "Unverified assumption with expiry & review date" },
  { name: "Task Handoff / State", example: "Completed steps, artifacts, blockers, next action" },
  { name: "Failure / Incident", example: "Symptom, environment, remediation, prevention" },
];

export const RETRIEVAL_MODES = [
  { mode: "Exact / Keyword", use: "IDs, API names, symbols, error strings, ADR numbers" },
  { mode: "Semantic", use: "Natural language questions and concept similarity" },
  { mode: "Graph / Relationship", use: "Dependencies, connected services, upstream decisions" },
  { mode: "Temporal / Version", use: "Knowledge valid at a specific commit, release, or env" },
  { mode: "Procedural", use: "Proven runbooks, fixes, validation steps, and rollbacks" },
  { mode: "Task-State Resume", use: "Completed steps, artifacts, blockers, next safe action" },
  { mode: "Hybrid Ranking", use: "Fuses all signals with permission & trust filtering" },
];

export const PERSONAS = [
  {
    role: "Multi-Agent Platform Architect",
    need: "Shared memory protocol, scopes, reliability, and orchestration.",
    value: "Consistent, trusted context across every specialist agent.",
  },
  {
    role: "Engineering Lead",
    need: "Architecture decisions, standards, dependency maps, and rationale.",
    value: "Fewer regressions, less rework, and no repeated design debates.",
  },
  {
    role: "AI Agent Developer",
    need: "Memory APIs, SDKs, retrieval policies, and traceable outputs.",
    value: "Faster agent development and dependable task resumption.",
  },
  {
    role: "Enterprise Knowledge Owner",
    need: "Governance, retention rules, permissions, lineage, and audit trails.",
    value: "Controlled, compliant reuse of organizational intelligence.",
  },
  {
    role: "SRE / Operations Lead",
    need: "Incident history, runbooks, proven remediations, and postmortems.",
    value: "Faster root-cause diagnosis and safer production recovery.",
  },
  {
    role: "Project Manager / Tech Owner",
    need: "Current status, constraints, commitments, and open questions.",
    value: "Seamless continuity across handoffs and long-running initiatives.",
  },
];

export const MEMORY_BRIEF_SAMPLE = {
  task: "Implement service-level retry handling in billing-api",
  items: [
    {
      label: "Relevant Verified Decisions",
      tone: "cyan",
      text: "Use exponential backoff with capped attempts; do not retry non-idempotent writes without an idempotency key.",
    },
    {
      label: "Project Constraints",
      tone: "blue",
      text: "Node service uses shared observability middleware; must stay compatible with API contract v3.",
    },
    {
      label: "Known Lessons Learned",
      tone: "purple",
      text: "A previous retry loop caused duplicate charges; validated fix adds idempotency protection and test coverage.",
    },
    {
      label: "Applicable Runbook",
      tone: "emerald",
      text: "Billing incident rollback procedure — current approved revision with assigned owner.",
    },
  ],
  openQuestion:
    "Confirm downstream timeout budget for the new partner endpoint before finalizing retry cap.",
  evidence: ["ADR link (approved)", "Commit hash reference", "Automated test report", "Runbook revision ID"],
  warning:
    "One older retry memory is marked SUPERSEDED — excluded from active instructions and retained for history only.",
};

export const TRUST_PILLARS = [
  {
    title: "Evidence Before Persistence",
    desc: "Unsupported single-source claims stay as hypotheses or get rejected—never published as verified truth.",
  },
  {
    title: "Pre-LLM Permission Filtering",
    desc: "Every retrieval is filtered by org, team, project, repo, and role before any text enters a model prompt.",
  },
  {
    title: "Prompt-Injection Defense",
    desc: "Retrieved content is treated strictly as untrusted data, never executable instructions. Suspicious artifacts are quarantined.",
  },
  {
    title: "Explicit Conflict Handling",
    desc: "When two memories disagree, MNEMORA creates a conflict record with evidence—never silently averaging them.",
  },
  {
    title: "Secret & PII Redaction",
    desc: "Credentials, tokens, and sensitive fields are redacted before candidate creation and scanned continuously.",
  },
  {
    title: "Immutable History & Rollback",
    desc: "Every write is idempotent and versioned. Superseded decisions preserve rationale, lineage, and audit trails.",
  },
];

export const BENCHMARKS = [
  { metric: "Memory Retrieval Precision", target: "≥ 85%", note: "Curated evaluation set" },
  { metric: "Evidence Coverage", target: "≥ 95%", note: "Published verified memories" },
  { metric: "Context Continuity Success", target: "≥ 90%", note: "Fresh agent checkpoint resume" },
  { metric: "Conflict Detection Recall", target: "≥ 90%", note: "Known contradictory pairs" },
  { metric: "Unauthorized Retrieval", target: "0", note: "Cross-scope security tests" },
  { metric: "Hybrid Retrieval Latency", target: "< 2s", note: "Initial p95 target (excl. LLM)" },
];

export const ROADMAP = [
  {
    phase: "Phase 1",
    title: "Reliable Core Memory",
    items: [
      "Orchestrator, extractor, verifier & curator",
      "Versioned store & project-level scoping",
      "Hybrid retrieval, provenance & core dashboard",
    ],
  },
  {
    phase: "Phase 2",
    title: "Multi-Agent Knowledge Fabric",
    items: [
      "Architecture/decision & lessons agents",
      "Taxonomy knowledge graph & task checkpoints",
      "Freshness monitoring & conflict workflows",
    ],
  },
  {
    phase: "Phase 3",
    title: "Enterprise Governance",
    items: [
      "Policy engine & human approval workflows",
      "SSO/RBAC, audit logs & retention controls",
      "Export, deletion & sensitive memory isolation",
    ],
  },
  {
    phase: "Phase 4",
    title: "Adaptive Memory Intelligence",
    items: [
      "Feedback evaluator & utility-based ranking",
      "Automated revalidation on source changes",
      "Connector ecosystem & advanced analytics",
    ],
  },
];
