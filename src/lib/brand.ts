export const BRAND_NAME = "Story Zenic";
export const BRAND_TAGLINE =
  "Video editing and motion design for creators and brands.";
export const BRAND_LOGO_URL =
  "https://cdn.sanity.io/images/qr19d67t/review/c3dd1c4acec40370440fcf6fd2e7b687fe96e077-560x560.png";
export const BRAND_OG_IMAGE_URL =
  "https://cdn.sanity.io/images/qr19d67t/review/d99d2a31abc4361de98a40983a786e647b36557c-1200x630.png";
export const BRAND_FACEBOOK_URL = "https://www.facebook.com/storyzenic/";

/**
 * Set to an approved E.164 business phone number (e.g. "+8801XXXXXXXXX")
 * once verified by Story Zenic. While null, the header pill links honestly
 * to /contact as "Contact" instead of implying a live phone call.
 */
export const BRAND_PHONE_E164: string | null = null;
export const CALL_NOW_HREF = BRAND_PHONE_E164
  ? `tel:${BRAND_PHONE_E164}`
  : "/contact";
export const HEADER_CTA_HREF = CALL_NOW_HREF;
export const HEADER_CTA_LABEL = BRAND_PHONE_E164 ? "Call now" : "Contact";
