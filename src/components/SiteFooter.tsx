"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Link
            href="/"
            className="font-display text-sm font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase"
          >
            Storygenic
          </Link>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Video editing and motion design for creators and brands.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link
            href="/portfolio"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Portfolio
          </Link>
          <Link
            href="/services"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Services
          </Link>
          <Link
            href="/process"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Process
          </Link>
          <Link
            href="/contact"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
