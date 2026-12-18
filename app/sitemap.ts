import type { MetadataRoute } from "next";
import { POSTS, TOPICS, resolveIndex } from "@/lib/research";
import { SITE_URL } from "@/lib/site-identity";

export default function sitemap(): MetadataRoute.Sitemap {
  const pageCount = resolveIndex({})?.pageCount ?? 1;
  const paths = [
    "/", "/about", "/what-is-quirq", "/products", "/whitepaper", "/research",
    ...POSTS.map((post) => `/research/${post.slug}`),
    ...TOPICS.map((topic) => `/research/topic/${topic.slug}`),
    ...Array.from({ length: pageCount - 1 }, (_, i) => `/research/page/${i + 2}`),
  ];
  // Only public reading surfaces; authoring tools and alternate journey views
  // are deliberately omitted. No invented last-modified timestamps.
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
