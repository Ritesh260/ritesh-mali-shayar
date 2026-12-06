
import { shayariData } from "@/data/shayari";

const BASE_URL = "https://riteshmali.com";

export default function sitemap() {
  const staticPages = [
    "",
    "/about",
    "/shayari",
    "/contact",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const poemPages = shayariData.map((item) => ({
    url: `${BASE_URL}/shayari/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...poemPages];
}
