import type { MetadataRoute } from "next";
import { siteUrl } from "./site-metadata";
import { babylonStory } from "./news/hanging-gardens-of-babylon/summary";
import { cityMassStory } from "./research/city-mass-shared-infrastructure/summary";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/research", "/about", "/ges", "/news", "/books", "/contact", cityMassStory.path, babylonStory.path].map((path) => ({ url: `${siteUrl}${path}` }));
}
