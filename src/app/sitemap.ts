import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://quantumcure.com";

  const routes = [
    "", "/product", "/about", "/science", "/faq",
    "/contact", "/distributor", "/privacy-policy",
    "/terms", "/shipping", "/refund",
  ];

  return routes.map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.8,
  })) as MetadataRoute.Sitemap;
}
