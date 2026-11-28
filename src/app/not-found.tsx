import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60svh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-yellow)] uppercase">
        404
      </p>
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-base text-[var(--text-secondary)]">
        The page or project you requested is not available.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/portfolio"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--brand-yellow)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-yellow-hover)]"
        >
          View selected work
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)]"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
