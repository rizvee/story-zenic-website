"use client";

import { m } from "framer-motion";
import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  CATEGORY_LABELS,
  type ProjectCategory,
  type ProjectSummary,
} from "@/sanity/lib/types";

interface HomeFormatShowcaseProps {
  projects: ProjectSummary[];
}

const FORMAT_TABS: Array<{ id: "all" | ProjectCategory; label: string }> = [
  { id: "all", label: "All cuts" },
  { id: "long-form", label: CATEGORY_LABELS["long-form"] },
  { id: "short-form", label: CATEGORY_LABELS["short-form"] },
  { id: "motion-graphics", label: CATEGORY_LABELS["motion-graphics"] },
];

export function HomeFormatShowcase({ projects }: HomeFormatShowcaseProps) {
  const [activeTab, setActiveTab] = useState<"all" | ProjectCategory>("all");

  const available = new Set(projects.map((p) => p.category));
  const tabs = FORMAT_TABS.filter((t) => t.id === "all" || available.has(t.id));
  const visible =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  if (projects.length === 0) return null;

  return (
    <div>
      {/* Tactile format tabs with Emil Kowalski sliding spring pill */}
      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter selected work by format"
          className="flex flex-wrap items-center gap-1.5"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex min-h-10 items-center rounded-full px-4 py-1.5 text-xs font-semibold transition-colors active:scale-[0.97] sm:text-sm ${
                  selected
                    ? "text-[#050608]"
                    : "border border-white/12 bg-white/[0.03] text-[var(--text-secondary)] hover:border-white/25 hover:text-[var(--text-primary)]"
                }`}
              >
                {selected && (
                  <m.span
                    layoutId="home-format-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--brand-yellow)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Asymmetric editorial spread */}
      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-12">
        {visible.map((project, idx) => (
          <div
            key={project._id}
            className={
              visible.length === 1
                ? "md:col-span-8"
                : idx === 0
                  ? "md:col-span-5"
                  : idx === 1
                    ? "md:col-span-7"
                    : "md:col-span-6"
            }
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
