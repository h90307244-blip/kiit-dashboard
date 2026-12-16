import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Calculator } from "@/components/calculator/calculator";

export const metadata: Metadata = {
  title: "Calculator",
  description: "A fast, keyboard-friendly calculator.",
};

export default function CalculatorPage() {
  return (
    <main className="min-h-dvh bg-obsidian">
      <div className="container-shell flex min-h-dvh flex-col py-6 sm:py-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Link>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
            Fast &amp; keyboard-ready
          </p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center pb-10">
          <div className="mb-8 text-center">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
              Utility
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-fg sm:text-4xl">
              Calculator
            </h1>
            <p className="mt-3 text-[14px] leading-7 text-muted">
              Quick math, no fuss. Type on your keyboard or tap the keys.
            </p>
          </div>

          <Calculator />
        </div>
      </div>
    </main>
  );
}
