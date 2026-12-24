"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Filter, Search, ShieldBan, AlertTriangle } from "lucide-react";
import type { DemoMemoryRecord } from "@/data/demoData";

interface RetrievalInspectorProps {
  memories: DemoMemoryRecord[];
  defaultScope: DemoMemoryRecord["scope"];
  defaultQuery: string;
}

const ALL_MODES: DemoMemoryRecord["modes"][number][] = [
  "Exact",
  "Semantic",
  "Graph",
  "Temporal",
  "Procedural",
];

const SCOPES: DemoMemoryRecord["scope"][] = [
  "billing-api",
  "auth-service",
  "platform-shared",
];

export function RetrievalInspector({
  memories,
  defaultScope,
  defaultQuery,
}: RetrievalInspectorProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [activeScope, setActiveScope] =
    useState<DemoMemoryRecord["scope"]>(defaultScope);
  const [enabledModes, setEnabledModes] = useState<
    DemoMemoryRecord["modes"][number][]
  >(["Exact", "Semantic", "Graph", "Temporal", "Procedural"]);

  const toggleMode = (mode: DemoMemoryRecord["modes"][number]) => {
    setEnabledModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const results = useMemo(() => {
    const tokens = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 1);

    return memories
      .map((mem) => {
        const scopeAllowed =
          mem.scope === activeScope || mem.scope === "platform-shared";
        const isQuarantined = mem.status === "quarantined";
        const isSuperseded = mem.status === "superseded";
        const modeOverlap = mem.modes.filter((m) => enabledModes.includes(m));
        const haystack =
          `${mem.title} ${mem.claim} ${mem.tags.join(" ")} ${mem.id}`.toLowerCase();
        const hits = tokens.filter((t) => haystack.includes(t)).length;
        const relevance = tokens.length ? hits / tokens.length : 0.6;
        const score = Math.round(
          Math.min(
            99,
            (relevance * 55 + mem.confidence * 35 + modeOverlap.length * 4) *
              (isSuperseded ? 0.55 : 1)
          )
        );

        let disposition: "included" | "blocked_scope" | "quarantined" | "superseded" | "omitted_mode" =
          "included";
        if (!scopeAllowed) disposition = "blocked_scope";
        else if (isQuarantined) disposition = "quarantined";
        else if (modeOverlap.length === 0) disposition = "omitted_mode";
        else if (isSuperseded) disposition = "superseded";

        return { mem, score, modeOverlap, disposition };
      })
      .sort((a, b) => b.score - a.score);
  }, [memories, activeScope, query, enabledModes]);

  const includedCount = results.filter((r) => r.disposition === "included").length;
  const blockedCount = results.filter(
    (r) => r.disposition === "blocked_scope" || r.disposition === "quarantined"
  ).length;

  return (
    <div className="space-y-5">
      <div className="glass-panel rounded-2xl p-5">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <label
              htmlFor="retrieval-query"
              className="text-xs font-semibold uppercase tracking-wider text-slate-400"
            >
              Simulated Agent Query
            </label>
            <div className="relative mt-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="retrieval-query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search decisions, incidents, runbooks..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 py-2.5 pl-9 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Requesting Agent Scope (Pre-LLM Filter)
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SCOPES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setActiveScope(s)}
                  className={`rounded-full border px-3 py-1.5 font-mono text-xs transition ${
                    activeScope === s
                      ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                      : "border-slate-700 bg-slate-900/60 text-slate-400 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-xs text-slate-400">
              <Filter className="h-3.5 w-3.5" />
              Modes:
            </span>
            {ALL_MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => toggleMode(m)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                  enabledModes.includes(m)
                    ? "border-purple-400/50 bg-purple-500/15 text-purple-200"
                    : "border-slate-700 bg-slate-900 text-slate-500"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex gap-3 text-xs">
            <span className="text-emerald-300">
              <strong>{includedCount}</strong> included in brief
            </span>
            <span className="text-rose-300">
              <strong>{blockedCount}</strong> blocked / quarantined
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {results.map(({ mem, score, modeOverlap, disposition }) => (
          <div
            key={mem.id}
            className={`glass-panel rounded-2xl p-4 transition ${
              disposition === "included"
                ? "border-cyan-400/30"
                : disposition === "blocked_scope" || disposition === "quarantined"
                ? "border-rose-500/30 opacity-75"
                : "border-amber-400/25 opacity-85"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-cyan-300">
                    {mem.id}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] text-slate-300">
                    {mem.type}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    scope: {mem.scope}
                  </span>
                </div>
                <h4 className="mt-1.5 text-sm font-semibold text-white">
                  {mem.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {mem.claim}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                {disposition === "included" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Included · {score}%
                  </span>
                )}
                {disposition === "blocked_scope" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200">
                    <ShieldBan className="h-3.5 w-3.5" />
                    Blocked (Cross-Scope)
                  </span>
                )}
                {disposition === "quarantined" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200">
                    <ShieldBan className="h-3.5 w-3.5" />
                    Quarantined (Untrusted)
                  </span>
                )}
                {disposition === "superseded" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Superseded Warning
                  </span>
                )}
                {disposition === "omitted_mode" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                    Omitted (Mode Off)
                  </span>
                )}
                <span className="text-[10px] text-slate-500">
                  Matched modes:{" "}
                  {modeOverlap.length ? modeOverlap.join(", ") : "None"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
