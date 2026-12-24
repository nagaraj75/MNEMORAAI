"use client";

import { useState } from "react";
import { Network, Sparkles } from "lucide-react";
import {
  AGENT_GROUPS,
  AGENT_ROLES,
  CURATED_IMAGES,
  type AgentGroup,
  type CuratedImage,
} from "@/data/mnemoraData";
import { VisualFrame } from "./VisualFrame";

interface AgentTeamSectionProps {
  onZoom: (image: CuratedImage) => void;
}

export function AgentTeamSection({ onZoom }: AgentTeamSectionProps) {
  const [activeGroup, setActiveGroup] = useState<AgentGroup>("orchestration");
  const orchestrationImg = CURATED_IMAGES.find((i) => i.id === "orchestration-graph")!;
  const teamImg = CURATED_IMAGES.find((i) => i.id === "memory-intelligence-team")!;

  const currentGroup = AGENT_GROUPS.find((g) => g.id === activeGroup)!;
  const visibleRoles = AGENT_ROLES.filter((r) => r.group === activeGroup);

  return (
    <section id="agents" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
          <Network className="h-3.5 w-3.5" />
          Multi-Agent By Design
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          One orchestrator.{" "}
          <span className="text-gradient">A specialist memory team.</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          No single agent is trusted to run the entire memory lifecycle alone.
          MNEMORA AI splits capture, verification, conflict detection,
          governance, and retrieval across dedicated specialists—so the agent
          that proposes a memory is never its sole validator.
        </p>
      </div>

      {/* Interactive stage selector */}
      <div className="mt-8 flex flex-wrap gap-2">
        {AGENT_GROUPS.map((group) => {
          const active = group.id === activeGroup;
          const count = AGENT_ROLES.filter((r) => r.group === group.id).length;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroup(group.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_24px_-8px_rgba(34,211,238,0.5)]"
                  : "border-slate-700/80 bg-slate-900/50 text-slate-300 hover:border-slate-600 hover:text-white"
              }`}
            >
              <span>{group.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? "bg-cyan-400/20 text-cyan-100" : "bg-slate-800 text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-cyan-200/90">{currentGroup.tagline}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleRoles.map((role) => (
          <div
            key={role.name}
            className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5 ${
              role.highlight ? "border-cyan-400/35" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-white">
                  {role.name}
                </h3>
                {role.highlight && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                    <Sparkles className="h-3 w-3" />
                    Core Gate
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {role.summary}
              </p>
            </div>
            <div className="mt-4 border-t border-slate-800/80 pt-3">
              <span className="text-[11px] uppercase tracking-wider text-slate-500">
                Primary Output
              </span>
              <div className="mt-0.5 font-mono text-xs text-cyan-300">
                {role.output}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Blueprints */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <VisualFrame image={orchestrationImg} onZoom={onZoom} compact />
        <VisualFrame image={teamImg} onZoom={onZoom} compact />
      </div>
    </section>
  );
}
