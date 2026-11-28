"use client";

import { Menu, MessageSquare, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BRAND_LOGO_URL,
  BRAND_NAME,
  HEADER_CTA_HREF,
  HEADER_CTA_LABEL,
} from "@/lib/brand";

const NAV_ITEMS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Hide site chrome inside embedded Sanity Studio
  if (pathname?.startsWith("/studio")) {
    return null;
  }

  const isTel = HEADER_CTA_HREF.startsWith("tel:");
  const isHome = pathname === "/";

  return (
    <header
      className={
        isHome
          ? "fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#040507]/45 backdrop-blur-md transition-colors"
          : "sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[#040507]/92 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Left: Official Story Zenic logo */}
        <Link
          href="/"
          className="group inline-flex min-w-0 items-center gap-2 py-1.5 sm:gap-2.5 md:justify-self-start"
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/12 bg-[var(--bg-logo-plate)] sm:h-9 sm:w-9">
            <Image
              src={BRAND_LOGO_URL}
              alt={BRAND_NAME}
              width={36}
              height={36}
              priority
              className="h-8 w-8 object-contain sm:h-9 sm:w-9"
            />
          </span>
          <span className="font-display truncate text-[11px] font-semibold tracking-[0.11em] text-[var(--text-primary)] uppercase transition-colors group-hover:text-[var(--brand-yellow)] sm:text-sm sm:tracking-[0.14em] md:text-base">
            {BRAND_NAME}
          </span>
        </Link>

        {/* Center: Genuinely centered desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-1 md:flex md:justify-self-center"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--brand-yellow)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Compact pill-shaped action (320px-safe) + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:justify-self-end">
          {isTel ? (
            <a
              href={HEADER_CTA_HREF}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-2 text-[11px] font-semibold whitespace-nowrap text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] sm:px-4 sm:text-xs"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--brand-yellow)]" aria-hidden="true" />
              <span>{HEADER_CTA_LABEL}</span>
            </a>
          ) : (
            <Link
              href={HEADER_CTA_HREF}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-2 text-[11px] font-semibold whitespace-nowrap text-[var(--text-primary)] transition-colors hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] sm:px-4 sm:text-xs"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[var(--brand-yellow)]" aria-hidden="true" />
              <span>{HEADER_CTA_LABEL}</span>
            </Link>
          )}

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:h-11 sm:w-11 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-md px-3 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-[var(--bg-elevated)] text-[var(--brand-yellow)]"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
