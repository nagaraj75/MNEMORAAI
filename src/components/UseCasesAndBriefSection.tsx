"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  FileCheck2,
  HelpCircle,
  Users,
} from "lucide-react";
import { MEMORY_BRIEF_SAMPLE, PERSONAS } from "@/data/mnemoraData";

type BriefTab = "brief" | "evidence" | "warnings";

const TONE_MAP: Record<string, string> = {
  cyan: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  blue: "border-blue-400/30 bg-blue-400/10 text-blue-200",
  purple: "border-purple-400/30 bg-purple-400/10 text-purple-200",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
};

export function UseCasesAndBriefSection() {
  const [tab, setTab] = useState<BriefTab>("brief");

  return (
    <section
      id="use-cases"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200">
          <Users className="h-3.5 w-3.5" />
          Where It Can Be Used
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Built for teams that{" "}
          <span className="text-gradient">cannot afford to forget</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          From multi-agent IDE coding fleets to SRE incident response and
          enterprise governance, MNEMORA AI keeps every role anchored to the
          same verified project truth.
        </p>
      </div>

      {/* 6 Personas */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PERSONAS.map((persona) => (
          <div
            key={persona.role}
            className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <h3 className="text-base font-semibold text-white">
                {persona.role}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-300">Need:</span>{" "}
                {persona.need}
              </p>
            </div>
            <div className="mt-4 rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs font-medium text-cyan-200">
              {persona.value}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Illustrative Memory Brief (PRD Appendix B) */}
      <div id="brief-demo" className="mt-14 scroll-mt-24">
        <div className="glass-panel overflow-hidden rounded-2xl border-cyan-400/30">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 bg-slate-900/70 px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                <BookOpen className="h-3.5 w-3.5" />
                Interactive Example · PRD Appendix B
              </div>
              <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                What a Fresh Agent Receives Before Writing Code
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-400">
                Task: &ldquo;{MEMORY_BRIEF_SAMPLE.task}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "brief", label: "Memory Brief" },
                  { id: "evidence", label: "Evidence Links" },
                  { id: "warnings", label: "Warnings & Open Qs" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    tab === item.id
                      ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                      : "border-slate-700 bg-slate-900 text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {tab === "brief" && (
              <div className="grid gap-4 md:grid-cols-2">
                {MEMORY_BRIEF_SAMPLE.items.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-xl border p-4 ${TONE_MAP[item.tone]}`}
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider opacity-90">
                      {item.label}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {tab === "evidence" && (
              <div className="grid gap-3 sm:grid-cols-2">
                {MEMORY_BRIEF_SAMPLE.evidence.map((ref) => (
                  <div
                    key={ref}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4"
                  >
                    <FileCheck2 className="h-5 w-5 shrink-0 text-cyan-400" />
                    <div>
                      <div className="text-sm font-medium text-white">{ref}</div>
                      <div className="text-xs text-slate-400">
                        Permission-verified provenance attached to this brief
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "warnings" && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                      Superseded Memory Guard
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-100">
                      {MEMORY_BRIEF_SAMPLE.warning}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-blue-400/35 bg-blue-400/10 p-4">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                      Open Question (Never Treated As Fact)
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-100">
                      {MEMORY_BRIEF_SAMPLE.openQuestion}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
