"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  GitCompareArrows,
  Images,
  Layers,
  Network,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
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

type IntroTabId =
  | "overview"
  | "compare"
  | "agents"
  | "memory"
  | "use-cases"
  | "trust"
  | "atlas";

const INTRO_TABS: {
  id: IntroTabId;
  label: string;
  shortLabel: string;
  icon: typeof Compass;
}[] = [
  { id: "overview", label: "Overview", shortLabel: "Overview", icon: Compass },
  {
    id: "compare",
    label: "Why & Compare",
    shortLabel: "Compare",
    icon: GitCompareArrows,
  },
  { id: "agents", label: "Agent Team", shortLabel: "Agents", icon: Network },
  {
    id: "memory",
    label: "Memory & Pipeline",
    shortLabel: "Pipeline",
    icon: Layers,
  },
  {
    id: "use-cases",
    label: "Use Cases & Brief",
    shortLabel: "Use Cases",
    icon: Users,
  },
  {
    id: "trust",
    label: "Trust & Roadmap",
    shortLabel: "Trust",
    icon: ShieldCheck,
  },
  { id: "atlas", label: "Visual Atlas", shortLabel: "Atlas", icon: Images },
];

const HERO_STATS = [
  { value: "12 + 1", label: "Specialist Agents & Human Gate" },
  { value: "11", label: "Typed Memory Classes" },
  { value: "7", label: "Hybrid Retrieval Modes" },
  { value: "0", label: "Unverified Truth Shortcuts" },
];

const QUICK_CARDS: { tab: IntroTabId; title: string; desc: string }[] = [
  {
    tab: "compare",
    title: "Traditional vs. MNEMORA",
    desc: "See why isolated chat history & raw RAG fail—and how governed memory changes the game.",
  },
  {
    tab: "agents",
    title: "12+1 Specialist Agents",
    desc: "Explore the Orchestrator, independent Verifier, Conflict Agent, Curator, and Human Gate.",
  },
  {
    tab: "memory",
    title: "Lifecycle & Pipeline",
    desc: "Follow how raw work turns into typed, versioned, hybrid-searchable organizational knowledge.",
  },
  {
    tab: "use-cases",
    title: "Use Cases & Sample Brief",
    desc: "Inspect how 6 personas benefit and preview a live billing-api Memory Brief.",
  },
];

export function MnemoraSite() {
  const [activeTab, setActiveTab] = useState<IntroTabId>("overview");
  const [activeImage, setActiveImage] = useState<CuratedImage | null>(null);
  const heroImg = CURATED_IMAGES.find((i) => i.id === "hero-core")!;

  const selectTab = (tab: IntroTabId) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen grid-backdrop">
      <Navbar />

      {/* Introduction Sub-Tab Navigation */}
      <div className="sticky top-16 z-30 border-b border-slate-800/70 bg-[#050b1a]/88 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Introduction chapters"
            className="flex items-center gap-1.5 overflow-x-auto py-2.5 no-scrollbar"
          >
            {INTRO_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]"
                      : "border-transparent text-slate-400 hover:border-slate-700/80 hover:bg-slate-800/50 hover:text-slate-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="min-h-[70vh]">
        {activeTab === "overview" && (
          <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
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
                  <strong className="font-semibold text-white">
                    MNEMORA AI
                  </strong>{" "}
                  gives your agent teams a governed, verified, continuously
                  improving organizational memory—so every new task starts
                  smarter than the last.
                </p>

                <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-900/55 px-4 py-3 text-sm text-slate-300">
                  <span className="font-semibold text-cyan-300">
                    North Star:
                  </span>{" "}
                  Every new task begins with the best verified knowledge
                  available; every completed task leaves the organization
                  smarter, without letting unverified claims silently become
                  truth.
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/demo"
                    className="glow-cyan inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Try Live Interactive Demo
                  </Link>
                  <button
                    type="button"
                    onClick={() => selectTab("compare")}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    Compare vs. Traditional Agents
                    <ArrowRight className="h-4 w-4" />
                  </button>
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

            {/* Chapter Shortcut Cards */}
            <div className="mt-14">
              <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Explore the Introduction by Chapter
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {QUICK_CARDS.map((card) => (
                  <button
                    key={card.tab}
                    type="button"
                    onClick={() => selectTab(card.tab)}
                    className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5 text-left"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-white group-hover:text-cyan-200 transition">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                      Open tab
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "compare" && (
          <ComparisonSection onZoom={setActiveImage} />
        )}
        {activeTab === "agents" && (
          <AgentTeamSection onZoom={setActiveImage} />
        )}
        {activeTab === "memory" && (
          <MemoryAndLifecycleSection onZoom={setActiveImage} />
        )}
        {activeTab === "use-cases" && <UseCasesAndBriefSection />}
        {activeTab === "trust" && <TrustAndRoadmapSection />}
        {activeTab === "atlas" && (
          <VisualAtlasSection onZoom={setActiveImage} />
        )}
      </main>

      {/* Bottom Chapter Pager */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-4 sm:flex-row">
          <div className="text-xs text-slate-400">
            Viewing chapter:{" "}
            <span className="font-semibold text-white">
              {INTRO_TABS.find((t) => t.id === activeTab)?.label}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {activeTab !== "atlas" ? (
              <button
                type="button"
                onClick={() => {
                  const idx = INTRO_TABS.findIndex((t) => t.id === activeTab);
                  selectTab(INTRO_TABS[idx + 1].id);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Next:{" "}
                {
                  INTRO_TABS[
                    INTRO_TABS.findIndex((t) => t.id === activeTab) + 1
                  ].label
                }
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : null}
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-4 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              Open Live Interactive Demo
            </Link>
          </div>
        </div>
      </div>

      <footer className="border-t border-slate-800/80 bg-[#040814]/90">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="text-sm font-bold tracking-wide text-white">
              MNEMORA <span className="text-cyan-300">AI</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Collective Intelligence. Continuous Memory. · Theoretical Product
              Overview (PRD v1.0)
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            {INTRO_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTab(t.id)}
                className={`transition hover:text-cyan-300 ${
                  activeTab === t.id ? "text-cyan-300" : ""
                }`}
              >
                {t.shortLabel}
              </button>
            ))}
            <Link href="/demo" className="font-semibold text-cyan-300">
              Live Demo
            </Link>
          </div>
        </div>
      </footer>

      <ImageModal image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}
