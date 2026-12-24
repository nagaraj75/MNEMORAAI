import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MNEMORA AI — Collective Intelligence. Continuous Memory.",
  description:
    "A multi-agent memory and knowledge continuity platform that turns agent work into verified, versioned, governed organizational memory.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-cyan-400/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
