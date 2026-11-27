"use client";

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
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
        <p className="text-base text-[var(--text-secondary)]">
          No published projects are currently listed.
        </p>
      </div>
    );
  }

  return (
    <div>
      {availableCategories.size > 1 && (
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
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
                className={`min-h-11 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </div>
  );
}
