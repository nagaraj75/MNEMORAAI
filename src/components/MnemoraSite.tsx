"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { CURATED_IMAGES, type CuratedImage } from "@/data/mnemoraData";
import { Navbar } from "./Navbar";
import { VisualFrame } from "./VisualFrame";
import { ImageModal } from "./ImageModal";
import { ComparisonSection } from "./ComparisonSection";
import { AgentTeamSection } from "./AgentTeamSection";
import { MemoryAndLifecycleSection } from "./MemoryAndLifecycleSection";
import { UseCasesAndBriefSection } from "./UseCasesAndBriefSection";
import { TrustAndRoadmapSection } from "./TrustAndRoadmapSection";
import { VisualAtlasSection } from "./VisualAtlasSection";

const HERO_STATS = [
  { value: "12 + 1", label: "Specialist Agents & Human Gate" },
  { value: "11", label: "Typed Memory Classes" },
  { value: "7", label: "Hybrid Retrieval Modes" },
  { value: "0", label: "Unverified Truth Shortcuts" },
];

export function MnemoraSite() {
  const [activeImage, setActiveImage] = useState<CuratedImage | null>(null);
  const heroImg = CURATED_IMAGES.find((i) => i.id === "hero-core")!;

  return (
    <div className="relative min-h-screen grid-backdrop">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Multi-Agent Memory &amp; Knowledge Continuity
              </div>

              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Collective Intelligence.{" "}
                <span className="text-gradient">Continuous Memory.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Traditional AI agents forget everything the moment a session
                ends.{" "}
                <strong className="font-semibold text-white">MNEMORA AI</strong>{" "}
                gives your agent teams a governed, verified, continuously
                improving organizational memory—so every new task starts smarter
                than the last.
              </p>

              <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-900/55 px-4 py-3 text-sm text-slate-300">
                <span className="font-semibold text-cyan-300">North Star:</span>{" "}
                Every new task begins with the best verified knowledge
                available; every completed task leaves the organization smarter,
                without letting unverified claims silently become truth.
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#why"
                  className="glow-cyan inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                >
                  Explore the Concept
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#brief-demo"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  View Sample Memory Brief
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-800/80 bg-slate-900/40 px-3.5 py-3"
                  >
                    <div className="text-xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-tight text-slate-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-purple-500/20 blur-2xl" />
              <VisualFrame image={heroImg} onZoom={setActiveImage} />
            </div>
          </div>
        </section>

        <ComparisonSection onZoom={setActiveImage} />
        <AgentTeamSection onZoom={setActiveImage} />
        <MemoryAndLifecycleSection onZoom={setActiveImage} />
        <UseCasesAndBriefSection />
        <TrustAndRoadmapSection />
        <VisualAtlasSection onZoom={setActiveImage} />
      </main>

      <footer className="border-t border-slate-800/80 bg-[#040814]/90">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="text-sm font-bold tracking-wide text-white">
              MNEMORA <span className="text-cyan-300">AI</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Collective Intelligence. Continuous Memory. · Theoretical Product
              Overview (PRD v1.0)
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-slate-400">
            <a href="#why" className="hover:text-cyan-300">
              Why
            </a>
            <a href="#compare" className="hover:text-cyan-300">
              Compare
            </a>
            <a href="#agents" className="hover:text-cyan-300">
              Agents
            </a>
            <a href="#memory" className="hover:text-cyan-300">
              Lifecycle
            </a>
            <a href="#use-cases" className="hover:text-cyan-300">
              Use Cases
            </a>
            <a href="#atlas" className="hover:text-cyan-300">
              Visual Atlas
            </a>
          </div>
        </div>
      </footer>

      <ImageModal image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}
