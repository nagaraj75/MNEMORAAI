import { ShieldCheck, Gauge, Map } from "lucide-react";
import { BENCHMARKS, ROADMAP, TRUST_PILLARS } from "@/data/mnemoraData";

export function TrustAndRoadmapSection() {
  return (
    <section id="trust" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          Trust, Security &amp; Governance
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Collective intelligence only works when{" "}
          <span className="text-gradient">teams can trust it</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Shared memory without guardrails multiplies risk. MNEMORA AI enforces
          least-privilege scopes, independent verification, and explicit
          conflict resolution at the storage and retrieval layer—not just the
          UI.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TRUST_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="glass-panel glass-panel-hover rounded-2xl p-5"
          >
            <h3 className="text-base font-semibold text-white">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Proposed Launch Benchmarks */}
      <div className="glass-panel mt-12 rounded-2xl p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Gauge className="h-4 w-4 text-cyan-400" />
              Proposed Launch Benchmarks (PRD §22)
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Target thresholds to validate before setting production SLAs—not
              guaranteed performance claims.
            </p>
          </div>
          <span className="w-fit rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-[11px] font-medium text-slate-300">
            Proposed Targets
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BENCHMARKS.map((b) => (
            <div
              key={b.metric}
              className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-4"
            >
              <div className="text-2xl font-bold text-gradient">{b.target}</div>
              <div className="mt-1 text-sm font-medium text-white">
                {b.metric}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{b.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Phase Roadmap */}
      <div className="mt-14">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Map className="h-4 w-4 text-purple-400" />
          Four-Phase Product Roadmap
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ROADMAP.map((stage, idx) => (
            <div
              key={stage.phase}
              className="glass-panel glass-panel-hover relative rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-300">
                  {stage.phase}
                </span>
                <span className="text-[11px] text-slate-500">
                  0{idx + 1} / 04
                </span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-white">
                {stage.title}
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-400">
                {stage.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
