"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  CATEGORY_LABELS,
  type ProjectCategory,
  type ProjectSummary,
} from "@/sanity/lib/types";
import { ProjectCard } from "./ProjectCard";

const FILTER_OPTIONS: Array<{ value: "all" | ProjectCategory; label: string }> = [
  { value: "all", label: "All" },
  { value: "long-form", label: CATEGORY_LABELS["long-form"] },
  { value: "short-form", label: CATEGORY_LABELS["short-form"] },
  { value: "motion-graphics", label: CATEGORY_LABELS["motion-graphics"] },
  { value: "thumbnails", label: CATEGORY_LABELS.thumbnails },
];

export function PortfolioGrid({ projects }: { projects: ProjectSummary[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProjectCategory>("all");

  const availableCategories = new Set(projects.map((p) => p.category));
  const filtered =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  if (projects.length === 0) {
    return (
      <div className="sz-panel rounded-xl p-7 sm:p-10">
        <p className="max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
          Cleared projects will appear here as they are published in Studio. In the meantime, explore our services or share your brief directly.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F5F6F8] px-5 py-2.5 text-sm font-semibold text-[#040507] transition-colors hover:bg-white"
          >
            Explore services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-secondary)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[var(--brand-yellow)] hover:decoration-[var(--brand-yellow)]"
          >
            Start a project
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {availableCategories.size > 1 && (
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-6"
        >
          {FILTER_OPTIONS.filter(
            (opt) => opt.value === "all" || availableCategories.has(opt.value)
          ).map((option) => {
            const active = selectedCategory === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(option.value)}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-[var(--brand-yellow)] bg-[var(--brand-yellow-soft)] text-[var(--brand-yellow)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12">
        {filtered.map((project, idx) => {
          const isLead = selectedCategory === "all" && idx === 0;
          const spanClass = isLead
            ? "md:col-span-12"
            : idx % 2 === 1
              ? "md:col-span-5"
              : "md:col-span-7";
          return (
            <div key={project._id} className={spanClass}>
              <ProjectCard project={project} priority={idx === 0} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
