import type { Metadata } from "next";
import { LiveDemoWorkspace } from "@/components/demo/LiveDemoWorkspace";

export const metadata: Metadata = {
  title: "Live Interactive Demo — MNEMORA AI",
  description:
    "Explore all 13 MNEMORA AI specialist agents, lifecycle pipeline, knowledge graph, conflict adjudication gate, and hybrid retrieval inspector.",
};

export default function DemoPage() {
  return <LiveDemoWorkspace />;
}
