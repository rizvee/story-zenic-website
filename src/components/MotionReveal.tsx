"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.62, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.54, ease: STUDIO_EASE },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

const MARQUEE_ITEMS = [
  { name: "Premiere Pro", file: "premiere" },
  { name: "After Effects", file: "aftereffects" },
  { name: "DaVinci Resolve", file: "davinci" },
  { name: "Final Cut Pro", file: "finalcut" },
  { name: "Blender", file: "blender" },
  { name: "Claude", file: "claude" },
  { name: "ChatGPT", file: "chatgpt" },
  { name: "Gemini", file: "gemini" },
  { name: "Grok", file: "grok" },
  { name: "YouTube", file: "youtube" },
  { name: "Instagram", file: "instagram" },
  { name: "TikTok", file: "tiktok" },
  { name: "Facebook", file: "facebook" },
];

export function StudioToolMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Production tools and delivery platforms"
      className="relative overflow-hidden border-y border-white/[0.07] bg-[#07080B] py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#07080B] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#07080B] to-transparent sm:w-28"
      />
      <div className="sz-marquee-track flex items-center gap-3">
        {repeated.map((item, idx) => (
          <div
            key={`${item.file}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#0D1017]/80 px-4 py-2 text-xs font-medium text-white/75"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/marks/${item.file}.svg`}
              alt=""
              aria-hidden="true"
              width={15}
              height={15}
              decoding="async"
              className="size-3.5 shrink-0 object-contain opacity-80 invert"
            />
            <span className="whitespace-nowrap">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
