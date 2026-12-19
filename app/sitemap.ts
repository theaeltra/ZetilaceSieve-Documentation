import type { MetadataRoute } from "next";
import { docs } from "@/content/docs";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) return [];

  const origin = new URL(configuredUrl).origin;
  const paths = ["/", "/docs", ...docs.map((page) => `/docs/${page.slug}`)];

  return paths.map((pathname) => ({
    url: new URL(pathname, origin).toString(),
    changeFrequency: "monthly",
  }));
}
