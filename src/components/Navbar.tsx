"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, PlayCircle, Sparkles } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const isDemo = pathname?.startsWith("/demo");

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#040814]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <linearGradient id="mnemoraGrad" x1="0" y1="0" x2="36" y2="36">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <rect
              x="2"
              y="2"
              width="32"
              height="32"
              rx="10"
              fill="rgba(15,23,42,0.9)"
              stroke="url(#mnemoraGrad)"
              strokeWidth="1.5"
            />
            <path
              d="M11 18c0-2.5 2-4.5 4.2-4.5 2.4 0 3.3 2.5 2.8 4.5-.5 2 0.4 4.5 2.8 4.5 2.2 0 4.2-2 4.2-4.5s-2-4.5-4.2-4.5c-2.4 0-3.3 2.5-2.8 4.5.5 2-.4 4.5-2.8 4.5-2.2 0-4.2-2-4.2-4.5Z"
              stroke="url(#mnemoraGrad)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18" r="1.8" fill="#67e8f9" />
          </svg>
          <div className="leading-none">
            <div className="text-sm font-bold tracking-wide text-white">
              MNEMORA <span className="text-cyan-300">AI</span>
            </div>
            <div className="mt-0.5 text-[10px] tracking-wider text-slate-400">
              CONTINUOUS MEMORY
            </div>
          </div>
        </Link>

        {/* Primary two-route segmented switcher */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center rounded-full border border-slate-800 bg-slate-900/70 p-1"
        >
          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 ${
              !isDemo
                ? "bg-slate-800 text-white shadow-sm ring-1 ring-white/10"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Introduction</span>
          </Link>
          <Link
            href="/demo"
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 ${
              isDemo
                ? "bg-gradient-to-r from-cyan-400/25 via-blue-500/25 to-purple-500/25 text-cyan-200 ring-1 ring-cyan-400/40"
                : "text-slate-400 hover:text-cyan-200"
            }`}
          >
            <PlayCircle className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </Link>
        </nav>

        <div className="hidden items-center sm:flex">
          <Link
            href={isDemo ? "/" : "/demo"}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {isDemo ? "Back to Guide" : "Launch Demo"}
          </Link>
        </div>
      </div>
    </header>
  );
}
