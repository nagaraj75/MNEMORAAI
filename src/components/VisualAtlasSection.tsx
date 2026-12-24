"use client";

import { Images } from "lucide-react";
import { CURATED_IMAGES, type CuratedImage } from "@/data/mnemoraData";
import { VisualFrame } from "./VisualFrame";

interface VisualAtlasSectionProps {
  onZoom: (image: CuratedImage) => void;
}

export function VisualAtlasSection({ onZoom }: VisualAtlasSectionProps) {
  return (
    <section id="atlas" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
          <Images className="h-3.5 w-3.5" />
          Curated Visual Atlas · 7 PRD Diagrams
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Inspect every <span className="text-gradient">architecture blueprint</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Click any diagram below to open a full-resolution preview covering the
          complete MNEMORA AI vision, agent orchestration, pipeline, and memory
          continuity story.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CURATED_IMAGES.map((img) => (
          <VisualFrame key={img.id} image={img} onZoom={onZoom} compact />
        ))}
      </div>
    </section>
  );
}
