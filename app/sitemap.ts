import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { locales } from "@/i18n";

const routes = [
  "",
  "/services",
  "/services/development",
  "/services/cloud",
  "/services/education",
  "/solutions",
  "/solutions/patch",
  "/solutions/delivery",
  "/solutions/dag",
  "/solutions/autograph",
  "/solutions/dataspider",
  "/work",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.joneconsulting.co.kr";

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}/`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.7,
    })),
  );
}
