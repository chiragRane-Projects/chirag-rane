import { cacheLife } from "next/cache";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap() {
  "use cache";
  cacheLife("max");

  const lastModified = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [absoluteUrl("/chirag.png"), absoluteUrl("/og-image.png")],
    },
    {
      url: absoluteUrl("/projects"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        absoluteUrl("/graphics/projects/hero.png"),
        absoluteUrl("/projects/yanasports.png"),
        absoluteUrl("/projects/naikclothing.png"),
        absoluteUrl("/projects/dextorwebsite.png"),
        absoluteUrl("/projects/stockflow.png"),
        absoluteUrl("/projects/gamezone.png"),
        absoluteUrl("/projects/posters/NEWYEAR.png"),
        absoluteUrl("/projects/posters/brivo2.png"),
      ],
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/chirag.png")],
    },
    {
      url: absoluteUrl("/experience"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/graphics/experience/hero.png")],
    },
    {
      url: absoluteUrl("/contact"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [absoluteUrl("/graphics/contact/hero.png")],
    },
  ];
}
