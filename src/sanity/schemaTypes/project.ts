import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Long-form editing", value: "long-form" },
          { title: "Short-form edits", value: "short-form" },
          { title: "Motion graphics", value: "motion-graphics" },
          { title: "Thumbnails", value: "thumbnails" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "editorialLabel",
      title: "Editorial Classification (Optional)",
      type: "string",
      description:
        "Use 'Studio Concept' for self-produced studio samples. Leave blank for cleared client work.",
      options: {
        list: [
          { title: "Studio Concept", value: "Studio Concept" },
        ],
      },
    }),
    defineField({
      name: "coverImage",
      title: "Detail Poster / Cover Image",
      type: "image",
      description:
        "Primary cover image matching the project's video aspect ratio (16:9 widescreen or 9:16 vertical).",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "caption",
          title: "Caption (optional)",
          type: "string",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cardImage",
      title: "Card Thumbnail Override (16:9, Optional)",
      type: "image",
      description:
        "Optional art-directed 16:9 landscape cover for portfolio cards — especially useful for 9:16 vertical projects so the subject stays clear on mobile thumbnails. Falls back to Cover Image if unset.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "heroStill",
      title: "Hero Still Override (Optional)",
      type: "image",
      description: "Optional widescreen frame used specifically in the homepage Light Cut hero.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "caption",
          title: "Caption (optional)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "videoSource",
      title: "Video Source",
      type: "object",
      fields: [
        defineField({
          name: "provider",
          title: "Provider",
          type: "string",
          options: {
            list: [
              { title: "YouTube", value: "youtube" },
              { title: "Vimeo", value: "vimeo" },
              { title: "Direct MP4 / WebM URL", value: "directUrl" },
            ],
          },
          initialValue: "youtube",
        }),
        defineField({
          name: "url",
          title: "Video URL",
          type: "url",
        }),
        defineField({
          name: "aspectRatio",
          title: "Aspect Ratio",
          type: "string",
          options: {
            list: [
              { title: "16:9 Widescreen", value: "16:9" },
              { title: "9:16 Vertical (Reels / Shorts)", value: "9:16" },
              { title: "1:1 Square", value: "1:1" },
            ],
          },
          initialValue: "16:9",
        }),
        defineField({
          name: "duration",
          title: "Duration (e.g. 12:40)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "alternateCut",
      title: "Alternate Format Cut (Optional)",
      type: "object",
      description:
        "Optional second cut (e.g. 9:16 Social version of the same scene) to enable the two-format comparison player on the case study page.",
      fields: [
        defineField({
          name: "provider",
          title: "Provider",
          type: "string",
          options: {
            list: [
              { title: "YouTube", value: "youtube" },
              { title: "Vimeo", value: "vimeo" },
              { title: "Direct MP4 / WebM URL", value: "directUrl" },
            ],
          },
          initialValue: "directUrl",
        }),
        defineField({ name: "url", title: "Video URL", type: "url" }),
        defineField({
          name: "aspectRatio",
          title: "Aspect Ratio",
          type: "string",
          options: {
            list: [
              { title: "9:16 Vertical (Reels / Shorts)", value: "9:16" },
              { title: "16:9 Widescreen", value: "16:9" },
              { title: "1:1 Square", value: "1:1" },
            ],
          },
          initialValue: "9:16",
        }),
        defineField({ name: "duration", title: "Duration", type: "string" }),
      ],
    }),
    defineField({
      name: "alternateCutPoster",
      title: "Alternate Cut Poster (Optional)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alternative text", type: "string" }),
      ],
    }),
    defineField({
      name: "primaryCutNotes",
      title: "Primary Cut Notes (Optional)",
      type: "string",
    }),
    defineField({
      name: "alternateCutNotes",
      title: "Alternate Cut Notes (Optional)",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Short Summary",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "brief",
      title: "The Brief",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "workPerformed",
      title: "What We Worked On",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "clientPermissionGranted",
      title: "Client Name & Results Cleared for Public Display",
      type: "boolean",
      initialValue: false,
      description:
        "Leave unchecked unless the client has explicitly cleared public attribution. Un-cleared fields are omitted from public queries.",
    }),
    defineField({
      name: "clientName",
      title: "Client Name (Cleared Only)",
      type: "string",
      hidden: ({ document }) => !document?.clientPermissionGranted,
    }),
    defineField({
      name: "results",
      title: "Verified Results (Cleared Only)",
      type: "array",
      hidden: ({ document }) => !document?.clientPermissionGranted,
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "metric", title: "Metric", type: "string", validation: (r) => r.required() }),
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
          ],
        },
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
