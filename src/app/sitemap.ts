import type { MetadataRoute } from "next";
import { getNoteSlugs } from "@/lib/notes";
import { SITE_URL } from "@/lib/site";
import { getWorkSlugs } from "@/lib/works";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [workSlugs, noteSlugs] = await Promise.all([
    getWorkSlugs(),
    getNoteSlugs(),
  ]);

  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/works/`, priority: 0.8 },
    ...workSlugs.map((slug) => ({
      url: `${SITE_URL}/works/${slug}/`,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/notes/`, priority: 0.8 },
    ...noteSlugs.map((slug) => ({
      url: `${SITE_URL}/notes/${slug}/`,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/visual/`, priority: 0.7 },
    { url: `${SITE_URL}/about/`, priority: 0.7 },
  ];
}
