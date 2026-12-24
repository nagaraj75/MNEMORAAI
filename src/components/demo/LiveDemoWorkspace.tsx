"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  SkipForward,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  ALL_DEMO_AGENTS,
  DEMO_SCENARIOS,
  type AgentRunStatus,
  type DemoMemoryStatus,
} from "@/data/demoData";
import { Navbar } from "@/components/Navbar";
import { KnowledgeGraphView } from "./KnowledgeGraphView";
import { RetrievalInspector } from "./RetrievalInspector";

type DemoTab = "pipeline" | "memory" | "conflict" | "retrieval";

const STATUS_BADGE: Record<AgentRunStatus, string> = {
  idle: "border-slate-700 bg-slate-900/60 text-slate-400",
  running: "border-cyan-400/70 bg-cyan-400/20 text-cyan-200 animate-pulse",
  passed: "border-emerald-400/40 bg-emerald-400/12 text-emerald-200",
  flagged: "border-amber-400/50 bg-amber-400/15 text-amber-200",
  awaiting_human: "border-purple-400/60 bg-purple-500/20 text-purple-200",
  approved: "border-emerald-400/60 bg-emerald-400/20 text-emerald-100",
  rejected: "border-rose-400/60 bg-rose-500/20 text-rose-200",
};

const MEM_STATUS_STYLE: Record<DemoMemoryStatus, string> = {
  verified: "border-cyan-400/40 bg-cyan-400/10 text-cyan-200",
  approved: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  candidate: "border-blue-400/40 bg-blue-400/10 text-blue-200",
  disputed: "border-amber-400/40 bg-amber-400/15 text-amber-200",
  superseded: "border-slate-600 bg-slate-800/80 text-slate-300",
  quarantined: "border-rose-400/50 bg-rose-500/15 text-rose-200",
};

export function LiveDemoWorkspace() {
  const [scenarioId, setScenarioId] = useState(DEMO_SCENARIOS[0].id);
  const [activeTab, setActiveTab] = useState<DemoTab>("pipeline");
  const [stepIndex, setStepIndex] = useState(-1); // -1 = ready to start
  const [isRunning, setIsRunning] = useState(false);
  const [fastMode, setFastMode] = useState(false);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("orchestrator");
  const [gateDecision, setGateDecision] = useState<"pending" | "A" | "B">(
    "pending"
  );

  const scenario =
    DEMO_SCENARIOS.find((s) => s.id === scenarioId) ?? DEMO_SCENARIOS[0];

  const resetDemo = (nextScenarioId?: string) => {
    setIsRunning(false);
    setStepIndex(-1);
    setGateDecision("pending");
    setSelectedAgentId("orchestrator");
    if (nextScenarioId) setScenarioId(nextScenarioId);
  };

  // Auto-advance simulation timer
  useEffect(() => {
    if (!isRunning) return;
    if (stepIndex >= scenario.steps.length - 1) {
      setIsRunning(false);
      return;
    }

    const delay = fastMode ? 320 : 750;
    const timer = window.setTimeout(() => {
      const next = stepIndex + 1;
      setStepIndex(next);
      setSelectedAgentId(scenario.steps[next].agentId);
      if (next >= scenario.steps.length - 1) {
        setIsRunning(false);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isRunning, stepIndex, fastMode, scenario.steps]);

  const handleStepNext = () => {
    setIsRunning(false);
    if (stepIndex < scenario.steps.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      setSelectedAgentId(scenario.steps[next].agentId);
    }
  };

  const getAgentStatus = (agentId: string): AgentRunStatus => {
    const idx = scenario.steps.findIndex((s) => s.agentId === agentId);
    if (idx === -1 || idx > stepIndex) {
      return isRunning && idx === stepIndex + 1 ? "running" : "idle";
    }
    const base = scenario.steps[idx].status;
    if (agentId === "human_gate" && gateDecision !== "pending") {
      return "approved";
    }
    return base;
  };

  const selectedStep =
    scenario.steps.find((s) => s.agentId === selectedAgentId) ??
    scenario.steps[0];
  const selectedStatus = getAgentStatus(selectedStep.agentId);

  const completedCount = Math.max(0, stepIndex + 1);
  const progressPct = Math.round(
    (completedCount / scenario.steps.length) * 100
  );

  const flaggedCount = scenario.steps
    .slice(0, completedCount)
    .filter((s) => s.status === "flagged").length;

  return (
    <div className="min-h-screen grid-backdrop">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* Header & Scenario Picker */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Simulation · Client-Side Sandbox
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              MNEMORA AI{" "}
              <span className="text-gradient">Live Interactive Demo</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Run all 13 agent roles through real PRD workflows—inspecting
              verification gates, knowledge graph edges, conflict adjudication,
              and permission-filtered hybrid retrieval.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {DEMO_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => resetDemo(s.id)}
                className={`rounded-xl border px-3.5 py-2 text-left transition ${
                  s.id === scenario.id
                    ? "border-cyan-400/60 bg-cyan-400/15 text-white shadow-[0_0_24px_-10px_rgba(34,211,238,0.6)]"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  {s.badge}
                </div>
                <div className="text-xs font-semibold">{s.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Task Banner + Controls */}
        <div className="glass-panel mt-6 rounded-2xl p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-cyan-300">
                  scope: {scenario.scope}
                </span>
                <span className="text-slate-400">{scenario.subtitle}</span>
              </div>
              <div className="mt-2 font-mono text-sm font-semibold text-white">
                Task: &ldquo;{scenario.taskPrompt}&rdquo;
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (stepIndex >= scenario.steps.length - 1) {
                    setStepIndex(-1);
                    setGateDecision("pending");
                  }
                  setIsRunning((prev) => !prev);
                }}
                className="glow-cyan inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:opacity-95"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    {stepIndex >= scenario.steps.length - 1
                      ? "Replay Run"
                      : stepIndex === -1
                      ? "Run Simulation"
                      : "Resume"}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleStepNext}
                disabled={stepIndex >= scenario.steps.length - 1}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 disabled:opacity-40"
              >
                <SkipForward className="h-3.5 w-3.5" />
                Step
              </button>

              <button
                type="button"
                onClick={() => setFastMode((f) => !f)}
                className={`rounded-full border px-3 py-2 text-xs font-medium transition ${
                  fastMode
                    ? "border-purple-400/50 bg-purple-500/15 text-purple-200"
                    : "border-slate-700 bg-slate-900/60 text-slate-400"
                }`}
              >
                {fastMode ? "Fast (2×)" : "Normal"}
              </button>

              <button
                type="button"
                onClick={() => resetDemo()}
                className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/60 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
                aria-label="Reset simulation"
                title="Reset"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Progress Bar + Live Stats */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>
                Pipeline progress: {completedCount} / {scenario.steps.length}{" "}
                agents completed
              </span>
              <span className="font-mono text-cyan-300">{progressPct}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-900">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  Active Agents
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {completedCount} / 13
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  Memory Records
                </div>
                <div className="mt-0.5 text-sm font-bold text-cyan-200">
                  {scenario.memories.length} scoped
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  Flags Raised
                </div>
                <div className="mt-0.5 text-sm font-bold text-amber-300">
                  {flaggedCount}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  Human Gate
                </div>
                <div className="mt-0.5 text-sm font-bold text-purple-200">
                  {gateDecision === "pending"
                    ? "Awaiting Review"
                    : `Approved Opt ${gateDecision}`}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Workspace Sub-Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: "pipeline", label: "Pipeline & All 13 Agents", icon: Activity },
              { id: "memory", label: "Memory Store & Graph", icon: Database },
              {
                id: "conflict",
                label: "Conflict & Human Gate",
                icon: ShieldAlert,
              },
              { id: "retrieval", label: "Hybrid Retrieval Inspector", icon: Search },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
                {tab.id === "conflict" && gateDecision === "pending" && (
                  <span className="ml-1 h-2 w-2 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === "pipeline" && (
            <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              {/* All 13 Agents Grid */}
              <div className="glass-panel rounded-2xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">
                    Multi-Agent Execution Flow (Click any node to inspect)
                  </h2>
                  <span className="text-[11px] text-slate-400">
                    13 roles
                  </span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {ALL_DEMO_AGENTS.map((agent) => {
                    const step = scenario.steps.find(
                      (s) => s.agentId === agent.id
                    );
                    const status = getAgentStatus(agent.id);
                    const isSelected = selectedAgentId === agent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => setSelectedAgentId(agent.id)}
                        className={`flex flex-col rounded-xl border p-3.5 text-left transition ${
                          isSelected
                            ? "border-cyan-400/70 bg-cyan-400/10"
                            : "border-slate-800/90 bg-slate-900/50 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            {step?.stage ?? agent.group}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${STATUS_BADGE[status]}`}
                          >
                            {status.replace("_", " ")}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-semibold text-white">
                          {agent.name}
                        </div>
                        {step && status !== "idle" && (
                          <div className="mt-1 flex items-center gap-1 font-mono text-[10px] text-slate-400">
                            <Clock className="h-3 w-3" />
                            {step.latencyMs > 0
                              ? `${step.latencyMs}ms`
                              : "Human review"}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Agent Inspector */}
              <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                      Agent Inspector · {selectedStep.stage}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold capitalize ${STATUS_BADGE[selectedStatus]}`}
                    >
                      {selectedStatus.replace("_", " ")}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-white">
                    {selectedStep.agentName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedStep.agentId === "human_gate" &&
                    gateDecision !== "pending"
                      ? `Decision recorded: Approved Option ${gateDecision} (${
                          gateDecision === "A"
                            ? scenario.conflict.optionA.id
                            : scenario.conflict.optionB.id
                        }). Audit event appended and downstream retrieval updated.`
                      : selectedStep.summary}
                  </p>

                  <div className="mt-5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Structured Contract Output (JSON)
                    </div>
                    <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-800 bg-[#050b1a] p-4 font-mono text-xs leading-relaxed text-cyan-200">
                      {JSON.stringify(
                        selectedStep.agentId === "human_gate" &&
                          gateDecision !== "pending"
                          ? {
                              ...selectedStep.outputJson,
                              state: "approved",
                              selected_option: gateDecision,
                            }
                          : selectedStep.outputJson,
                        null,
                        2
                      )}
                    </pre>
                  </div>
                </div>

                {selectedStep.agentId === "human_gate" && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("conflict")}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-400/50 bg-purple-500/15 px-4 py-2.5 text-xs font-semibold text-purple-100 transition hover:bg-purple-500/25"
                  >
                    <UserCheck className="h-4 w-4" />
                    Open Conflict &amp; Human Gate Controls
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === "memory" && (
            <div className="space-y-6">
              <KnowledgeGraphView
                nodes={scenario.graphNodes}
                edges={scenario.graphEdges}
              />

              <div className="glass-panel overflow-hidden rounded-2xl">
                <div className="border-b border-slate-800 px-5 py-4">
                  <h3 className="text-sm font-semibold text-white">
                    Versioned Memory Records ({scenario.memories.length})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Every record keeps immutable lineage, source evidence,
                    confidence rationale, and explicit lifecycle status.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-xs">
                    <thead className="border-b border-slate-800 bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3">ID &amp; Type</th>
                        <th className="px-4 py-3">Knowledge Claim</th>
                        <th className="px-4 py-3">Scope</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Evidence</th>
                        <th className="px-4 py-3">Confidence</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {scenario.memories.map((mem) => (
                        <tr
                          key={mem.id}
                          className="transition hover:bg-slate-800/25"
                        >
                          <td className="px-5 py-3.5 align-top">
                            <div className="font-mono font-semibold text-cyan-300">
                              {mem.id}
                            </div>
                            <div className="mt-0.5 text-[11px] text-slate-400">
                              {mem.type}
                            </div>
                          </td>
                          <td className="max-w-md px-4 py-3.5 align-top">
                            <div className="font-semibold text-white">
                              {mem.title}
                            </div>
                            <div className="mt-0.5 text-slate-400">
                              {mem.claim}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 align-top font-mono text-slate-300">
                            {mem.scope}
                          </td>
                          <td className="px-4 py-3.5 align-top">
                            <span
                              className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase ${MEM_STATUS_STYLE[mem.status]}`}
                            >
                              {mem.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 align-top text-slate-300">
                            <div>{mem.source}</div>
                            <div className="text-[10px] text-slate-500">
                              {mem.freshness}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 align-top font-mono text-cyan-200">
                            {Math.round(mem.confidence * 100)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "conflict" && (
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-0.5 text-[11px] font-semibold text-amber-200">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Explicit Dissent · No Silent Overwrite
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    {scenario.conflict.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    {scenario.conflict.reason}
                  </p>
                </div>

                {gateDecision !== "pending" && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-400/15 px-4 py-1.5 text-xs font-semibold text-emerald-200">
                    <CheckCircle2 className="h-4 w-4" />
                    Resolved: Option {gateDecision} Approved
                  </div>
                )}
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {(["A", "B"] as const).map((key) => {
                  const opt =
                    key === "A"
                      ? scenario.conflict.optionA
                      : scenario.conflict.optionB;
                  const isRec = scenario.conflict.recommended === key;
                  const isChosen = gateDecision === key;
                  return (
                    <div
                      key={key}
                      className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                        isChosen
                          ? "border-emerald-400/70 bg-emerald-400/10"
                          : isRec
                          ? "border-cyan-400/45 bg-cyan-400/5"
                          : "border-slate-800 bg-slate-900/60"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-cyan-300">
                            Option {key} · {opt.id}
                          </span>
                          {isRec && (
                            <span className="rounded-full bg-cyan-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-200">
                              Verifier Recommended
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-base font-bold text-white">
                          {opt.label}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          {opt.claim}
                        </p>
                        <div className="mt-3 text-xs text-slate-400">
                          Source: {opt.source} · {opt.timestamp}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setGateDecision(key)}
                        className={`mt-5 w-full rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                          isChosen
                            ? "border-emerald-400 bg-emerald-400 text-slate-950"
                            : "border-cyan-400/40 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20"
                        }`}
                      >
                        {isChosen
                          ? `Approved as Active Policy`
                          : `Approve Option ${key}`}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300">
                <span className="font-semibold text-cyan-300">
                  Verifier Rationale:
                </span>{" "}
                {scenario.conflict.rationale}
              </div>
            </div>
          )}

          {activeTab === "retrieval" && (
            <RetrievalInspector
              key={scenario.id}
              memories={scenario.memories}
              defaultScope={scenario.scope}
              defaultQuery={scenario.defaultQuery}
            />
          )}
        </div>
      </main>
    </div>
  );
}
