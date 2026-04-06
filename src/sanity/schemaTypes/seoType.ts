import { defineField } from "sanity";

export const seoType = {
  name: "seo",
  title: "SEO & Search",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "Recommended: 50-60 characters. If empty, the page title will be used.",
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      description: "Recommended: 150-160 characters. Summarize the page content for search results.",
      validation: (Rule) => Rule.max(165),
    }),
    defineField({
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
      description: "Optional: Use this if this page is a duplicate of another URL.",
    }),
    defineField({
      name: "ogImage",
      title: "Social Sharing Image",
      type: "image",
      description: "Image used when sharing this page on social media (1200x630px recommended).",
      options: { hotspot: true },
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
      description: "List of focus keywords (optional).",
    }),
  ],
};
