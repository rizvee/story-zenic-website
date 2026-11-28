import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "heroProjectRefs",
      title: "Homepage Featured Projects (Ordered)",
      description:
        "Single source of truth for homepage hero frames and featured work ordering. Drag to reorder.",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "project" }],
          options: { disableNew: true },
        },
      ],
    }),
    defineField({
      name: "serviceProjectLinks",
      title: "Service Linked Projects",
      description: "Optional published project links shown on the Services page.",
      type: "object",
      fields: [
        defineField({
          name: "longFormProject",
          title: "Long-form Editing Example",
          type: "reference",
          to: [{ type: "project" }],
        }),
        defineField({
          name: "shortFormProject",
          title: "Short-form Edits Example",
          type: "reference",
          to: [{ type: "project" }],
        }),
        defineField({
          name: "motionThumbnailsProject",
          title: "Motion Graphics & Thumbnails Example",
          type: "reference",
          to: [{ type: "project" }],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Settings",
        subtitle: "Featured work ordering & service links",
      };
    },
  },
});
