export const BRAND_NAME = "Story Zenic";
export const BRAND_TAGLINE =
  "Video editing and motion design for creators and brands.";
export const BRAND_LOGO_URL =
  "https://cdn.sanity.io/images/qr19d67t/review/c3dd1c4acec40370440fcf6fd2e7b687fe96e077-560x560.png";

/**
 * Set to an approved E.164 business phone number (e.g. "+8801XXXXXXXXX")
 * once verified by Story Zenic. While null, Call now routes to /contact.
 */
export const BRAND_PHONE_E164: string | null = null;
export const CALL_NOW_HREF = BRAND_PHONE_E164
  ? `tel:${BRAND_PHONE_E164}`
  : "/contact";
