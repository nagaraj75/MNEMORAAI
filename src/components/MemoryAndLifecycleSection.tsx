"use client";

import { Layers, RefreshCw, Search } from "lucide-react";
import {
  CURATED_IMAGES,
  LIFECYCLE_STEPS,
  MEMORY_TYPES,
  RETRIEVAL_MODES,
  type CuratedImage,
} from "@/data/mnemoraData";
import { VisualFrame } from "./VisualFrame";

interface MemoryAndLifecycleSectionProps {
  onZoom: (image: CuratedImage) => void;
}

export function MemoryAndLifecycleSection({
  onZoom,
}: MemoryAndLifecycleSectionProps) {
  const unifiedImg = CURATED_IMAGES.find((i) => i.id === "unified-memory-architecture")!;
  const fiveCompImg = CURATED_IMAGES.find((i) => i.id === "five-component-pipeline")!;

  return (
    <section id="memory" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
          <RefreshCw className="h-3.5 w-3.5" />
          End-to-End Memory Loop
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          How work becomes{" "}
          <span className="text-gradient">verified, living memory</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Every completed task feeds a disciplined six-stage lifecycle—turning
          fleeting execution outcomes into structured, versioned, searchable
          knowledge for the next agent team.
        </p>
      </div>

      {/* 6-Step Lifecycle */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LIFECYCLE_STEPS.map((item) => (
          <div
            key={item.step}
            className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-5"
          >
            <div className="font-mono text-xs font-bold tracking-widest text-cyan-400">
              STEP {item.step}
            </div>
            <h3 className="mt-1.5 text-lg font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Pipeline Visuals */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <VisualFrame image={unifiedImg} onZoom={onZoom} compact />
        <VisualFrame image={fiveCompImg} onZoom={onZoom} compact />
      </div>

      {/* 11 Memory Types + 7 Retrieval Modes */}
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Layers className="h-4 w-4 text-cyan-400" />
            11 Typed Memory Classes (Not One Flat Blob)
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            Every record carries stable identity, version history, source
            evidence, scope, freshness window, and conflict links.
          </p>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {MEMORY_TYPES.map((type) => (
              <div
                key={type.name}
                className="rounded-xl border border-slate-800/90 bg-slate-900/50 px-3.5 py-2.5"
              >
                <div className="text-xs font-semibold text-cyan-200">
                  {type.name}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-slate-400">
                  {type.example}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Search className="h-4 w-4 text-purple-400" />
            7 Hybrid Retrieval Modes
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            Before entering any prompt, matches are permission-filtered, ranked
            for freshness &amp; trust, and checked for contradictions.
          </p>
          <div className="mt-5 space-y-2.5">
            {RETRIEVAL_MODES.map((m) => (
              <div
                key={m.mode}
                className="flex flex-col rounded-xl border border-slate-800/90 bg-slate-900/50 px-3.5 py-2.5"
              >
                <span className="text-xs font-semibold text-purple-200">
                  {m.mode}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-400">{m.use}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
