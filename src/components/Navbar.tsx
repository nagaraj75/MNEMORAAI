"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#why", label: "Why MNEMORA" },
  { href: "#compare", label: "Comparison" },
  { href: "#agents", label: "Agent Team" },
  { href: "#memory", label: "Memory Loop" },
  { href: "#use-cases", label: "Use Cases" },
  { href: "#trust", label: "Trust & Roadmap" },
  { href: "#atlas", label: "Visual Atlas" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#040814]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          {/* Luminous layered memory core motif */}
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
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-300 transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#brief-demo"
            className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
          >
            See Live Brief
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-slate-700/80 p-2 text-slate-300 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800/80 bg-[#070e20]/95 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#brief-demo"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full border border-cyan-400/40 bg-cyan-400/15 px-4 py-1.5 text-xs font-semibold text-cyan-200"
            >
              See Live Brief
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
