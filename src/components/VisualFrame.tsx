"use client";

import { Maximize2 } from "lucide-react";
import type { CuratedImage } from "@/data/mnemoraData";

interface VisualFrameProps {
  image: CuratedImage;
  onZoom: (image: CuratedImage) => void;
  compact?: boolean;
  priority?: boolean;
}

export function VisualFrame({
  image,
  onZoom,
  compact = false,
}: VisualFrameProps) {
  return (
    <button
      type="button"
      onClick={() => onZoom(image)}
      className="group glass-panel relative block w-full overflow-hidden rounded-2xl text-left transition duration-300 hover:border-cyan-400/45 hover:shadow-[0_18px_50px_-20px_rgba(34,211,238,0.3)] focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
    >
      <div className="relative overflow-hidden bg-[#060c1b]">
        <img
          src={image.src}
          alt={image.title}
          className={`w-full object-cover transition duration-500 group-hover:scale-[1.015] ${
            compact ? "aspect-[16/10]" : "max-h-[540px] object-contain"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814]/80 via-transparent to-transparent opacity-80" />
        <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-xs font-medium text-cyan-200 backdrop-blur-md transition group-hover:border-cyan-400/50 group-hover:bg-cyan-500/20">
          <Maximize2 className="h-3.5 w-3.5" />
          Inspect
        </div>
      </div>

      <div className="border-t border-slate-800/80 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-slate-100 group-hover:text-cyan-200 transition">
            {image.title}
          </h4>
          <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            {image.badge}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          {image.subtitle}
        </p>
      </div>
    </button>
  );
}
