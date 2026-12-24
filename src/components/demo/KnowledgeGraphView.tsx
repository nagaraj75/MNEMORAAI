"use client";

import type { GraphEdge, GraphNode } from "@/data/demoData";

interface KnowledgeGraphViewProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

const NODE_STYLE: Record<GraphNode["kind"], { fill: string; stroke: string; text: string }> = {
  project: { fill: "rgba(34,211,238,0.16)", stroke: "#22d3ee", text: "#cffafe" },
  decision: { fill: "rgba(59,130,246,0.18)", stroke: "#60a5fa", text: "#dbeafe" },
  lesson: { fill: "rgba(168,85,247,0.18)", stroke: "#c084fc", text: "#f3e8ff" },
  runbook: { fill: "rgba(16,185,129,0.16)", stroke: "#34d399", text: "#d1fae5" },
  entity: { fill: "rgba(148,163,184,0.16)", stroke: "#94a3b8", text: "#f1f5f9" },
  warning: { fill: "rgba(245,158,11,0.18)", stroke: "#fbbf24", text: "#fef3c7" },
};

export function KnowledgeGraphView({ nodes, edges }: KnowledgeGraphViewProps) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-white">
            Scenario Knowledge Graph
          </h4>
          <p className="text-xs text-slate-400">
            Canonical entities, decisions, lessons, and supersession edges
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-[10px] text-slate-300">
          {(
            [
              ["project", "Project"],
              ["decision", "Decision"],
              ["lesson", "Lesson"],
              ["runbook", "Runbook"],
              ["warning", "Warning/Old"],
            ] as const
          ).map(([kind, label]) => (
            <span
              key={kind}
              className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/70 px-2 py-0.5"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: NODE_STYLE[kind].stroke }}
              />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800/80 bg-[#050b1a]">
        <svg
          viewBox="0 0 600 320"
          className="h-64 w-full min-w-[480px] sm:h-72"
          role="img"
          aria-label="Knowledge graph visualization"
        >
          <defs>
            <marker
              id="arrowHead"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(148,163,184,0.65)" />
            </marker>
          </defs>

          {edges.map((edge) => {
            const from = byId[edge.from];
            const to = byId[edge.to];
            if (!from || !to) return null;
            const mx = (from.x + to.x) / 2;
            const my = (from.y + to.y) / 2 - 6;
            return (
              <g key={`${edge.from}-${edge.to}-${edge.label}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="rgba(148,163,184,0.4)"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowHead)"
                />
                <rect
                  x={mx - 30}
                  y={my - 9}
                  width="60"
                  height="16"
                  rx="8"
                  fill="#070e20"
                  stroke="rgba(51,65,85,0.8)"
                />
                <text
                  x={mx}
                  y={my + 2}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="9"
                  fontFamily="ui-monospace, monospace"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {nodes.map((node) => {
            const s = NODE_STYLE[node.kind];
            return (
              <g key={node.id}>
                <rect
                  x={node.x - 62}
                  y={node.y - 19}
                  width="124"
                  height="38"
                  rx="12"
                  fill={s.fill}
                  stroke={s.stroke}
                  strokeWidth="1.6"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill={s.text}
                  fontSize="11"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
