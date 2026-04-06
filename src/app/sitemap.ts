import type { MetadataRoute } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import { COURSES_QUERY, BLOG_POSTS_QUERY, LEGAL_DOCS_QUERY } from "@/sanity/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://studycubs.com";

  // Fetch all dynamic content
  const [courses, posts, legalDocs] = await Promise.all([
    sanityFetch<any[]>({ query: COURSES_QUERY, tags: ["course"] }),
    sanityFetch<any[]>({ query: BLOG_POSTS_QUERY, tags: ["post"] }),
    sanityFetch<any[]>({ query: LEGAL_DOCS_QUERY, tags: ["legal"] }),
  ]);

  // Base routes
  const routes = [
    "",
    "/academics",
    "/book-free-trial",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Course routes
  // For now, we use the slug directly. 
  // Later we will refactor to /courses/[slug]
  const courseRoutes = (courses || []).map((course) => ({
    url: `${baseUrl}/${course.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Blog routes
  const blogRoutes = (posts || []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt || new Date()),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  // Legal routes
  const legalRoutes = (legalDocs || []).map((doc) => ({
    url: `${baseUrl}/policy/${doc.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...routes, ...courseRoutes, ...blogRoutes, ...legalRoutes];
}

