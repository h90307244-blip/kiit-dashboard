import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-md text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          404 / route not found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-fg">
          This page never compiled.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          The link is broken, moved, or simply not part of the system. Head back to
          the portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-[#04130d] transition-colors hover:bg-accent-bright"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
