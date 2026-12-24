"use client";

import { useEffect } from "react";
import { X, ZoomIn } from "lucide-react";
import type { CuratedImage } from "@/data/mnemoraData";

interface ImageModalProps {
  image: CuratedImage | null;
  onClose: () => void;
}

export function ImageModal({ image, onClose }: ImageModalProps) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#070e20] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4">
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
              <ZoomIn className="h-3 w-3" />
              {image.badge} · Full Resolution Preview
            </div>
            <h3 className="text-base font-semibold text-white sm:text-lg">
              {image.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
              {image.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-auto bg-slate-950/60 p-3 sm:p-5">
          <img
            src={image.src}
            alt={image.title}
            className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
