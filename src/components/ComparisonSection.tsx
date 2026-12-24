"use client";

import { AlertTriangle, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import {
  CURATED_IMAGES,
  DIFFERENTIATORS,
  GOALS,
  NON_GOALS,
  PROBLEMS,
} from "@/data/mnemoraData";
import type { CuratedImage } from "@/data/mnemoraData";
import { VisualFrame } from "./VisualFrame";

interface ComparisonSectionProps {
  onZoom: (image: CuratedImage) => void;
}

export function ComparisonSection({ onZoom }: ComparisonSectionProps) {
  const continuityImg = CURATED_IMAGES.find((i) => i.id === "platform-continuity")!;
  const masterOverviewImg = CURATED_IMAGES.find((i) => i.id === "master-overview")!;

  return (
    <>
      {/* Why MNEMORA / The Problem */}
      <section id="why" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200">
            <AlertTriangle className="h-3.5 w-3.5" />
            The Problem With Stateless Agents
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why today&apos;s AI agents keep starting from{" "}
            <span className="text-gradient">zero</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Even strong agent teams fail to compound intelligence when memory is
            trapped inside isolated chat windows or dumped unverified into a
            generic vector database.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((problem) => (
            <div
              key={problem.title}
              className="glass-panel glass-panel-hover rounded-2xl p-5"
            >
              <div className="mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
              <h3 className="text-base font-semibold text-white">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <VisualFrame image={continuityImg} onZoom={onZoom} />
        </div>
      </section>

      {/* Traditional Agents vs MNEMORA AI */}
      <section id="compare" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
              Traditional vs. MNEMORA AI
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Not a chat archive. A{" "}
              <span className="text-gradient">memory intelligence layer</span>.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Here is how MNEMORA AI fundamentally shifts the architecture from
              conventional single-agent or raw-RAG setups to governed collective
              intelligence.
            </p>
          </div>
          <a
            href="#agents"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            Meet the specialist agents
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="glass-panel mt-10 overflow-hidden rounded-2xl">
          <div className="hidden grid-cols-[1.1fr_1.45fr_1.6fr] border-b border-slate-800 bg-slate-900/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-400 md:grid">
            <div>Dimension</div>
            <div>Conventional Approach</div>
            <div className="text-cyan-300">MNEMORA AI Direction</div>
          </div>
          <div className="divide-y divide-slate-800/80">
            {DIFFERENTIATORS.map((row) => (
              <div
                key={row.dimension}
                className="grid gap-2 px-5 py-4 transition hover:bg-slate-800/25 md:grid-cols-[1.1fr_1.45fr_1.6fr] md:items-center md:gap-4 md:px-6"
              >
                <div className="text-sm font-semibold text-white">
                  {row.dimension}
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" />
                  <span>{row.traditional}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-cyan-100">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{row.mnemora}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals vs Non-Goals */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
              What MNEMORA AI Is Built To Do
            </h3>
            <ul className="mt-4 space-y-2.5">
              {GOALS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
              Explicit Non-Goals (What It Is Not)
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NON_GOALS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-400"
                >
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-purple-400/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <VisualFrame image={masterOverviewImg} onZoom={onZoom} />
        </div>
      </section>
    </>
  );
}
