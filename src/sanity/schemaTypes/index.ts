import type { SchemaTypeDefinition } from "sanity";
import { projectSchema } from "./project";
import { siteSettingsSchema } from "./siteSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectSchema, siteSettingsSchema],
};
