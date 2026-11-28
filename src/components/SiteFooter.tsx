"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import {
  getBackgroundPaused,
  getInitialBackgroundPaused,
  subscribeToBackgroundMotion,
  toggleBackgroundMotion,
} from "@/lib/background-motion-preference";
import { BRAND_LOGO_URL, BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";

export function SiteFooter() {
  const pathname = usePathname();
  const reducedBackgroundMotion = useSyncExternalStore(
    subscribeToBackgroundMotion,
    getBackgroundPaused,
    getInitialBackgroundPaused
  );
  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-[var(--bg-logo-plate)]">
              <Image
                src={BRAND_LOGO_URL}
                alt={BRAND_NAME}
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
            </span>
            <span className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors group-hover:text-[var(--brand-yellow)]">
              {BRAND_NAME}
            </span>
          </Link>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {BRAND_TAGLINE}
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
          <a
            href="https://www.facebook.com/storyzenic/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-yellow)]"
          >
            Facebook
          </a>
          {pathname === "/" && (
            <button
              type="button"
              aria-pressed={reducedBackgroundMotion}
              onClick={toggleBackgroundMotion}
              className="text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]"
            >
              Reduce background motion
            </button>
          )}
        </nav>
      </div>
    </footer>
  );
}
