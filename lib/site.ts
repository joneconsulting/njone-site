// Site-wide constants shared by header, footer and pages.

export const GAMES_URL =
  process.env.NEXT_PUBLIC_GAMES_URL || "https://games.joneconsulting.co.kr";

// Product pages under /[locale]/solutions/<key>. Order = display order.
export const productKeys = ["patch", "delivery", "dag", "dataspider", "autograph"] as const;
export type ProductKey = (typeof productKeys)[number];

// Products rendered by the shared ProductPage template (the other two have bespoke pages).
export const templatedProductKeys = ["patch", "delivery", "dag"] as const;
export type TemplatedProductKey = (typeof templatedProductKeys)[number];
