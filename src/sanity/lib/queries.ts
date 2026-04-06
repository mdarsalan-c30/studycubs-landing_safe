import { groq } from "next-sanity";

export const COURSES_QUERY = groq`*[_type == "course"] | order(level asc) {
  _id,
  title,
  "slug": slug.current,
  seo,
  level,
  grades,
  description,
  body,
  features,
  faqs,
  "syllabusUrl": syllabus.asset->url,
  salaryInsights,
  price,
  duration,
  classesPerMonth,
  mentorRatio,
  "imageUrl": image.asset->url,
  "heroIconUrl": heroIcon.asset->url,
  heroBgColor,
  detailedFeatures[] {
    ...,
    "imageUrl": image.asset->url
  }
}`;


export const COURSE_BY_SLUG_QUERY = groq`*[_type == "course" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  seo,
  level,
  grades,
  description,
  body,
  features,
  faqs,
  "syllabusUrl": syllabus.asset->url,
  salaryInsights,
  price,
  duration,
  classesPerMonth,
  mentorRatio,
  "imageUrl": image.asset->url,
  "heroIconUrl": heroIcon.asset->url,
  heroBgColor,
  detailedFeatures[] {
    ...,
    "imageUrl": image.asset->url
  }
}`;



export const STATS_QUERY = groq`*[_type == "stat"] {
  _id,
  label,
  count,
  icon
}`;

export const TESTIMONIALS_QUERY = groq`*[_type == "testimonial"] {
  _id,
  name,
  role,
  quote,
  "avatarUrl": avatar.asset->url
}`;

export const BLOG_POSTS_QUERY = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  "mainImageUrl": mainImage.asset->url,
  "author": author->{name, "imageUrl": image.asset->url},
  "categories": categories[]->title
}`;

export const POST_BY_SLUG_QUERY = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  body,
  "mainImageUrl": mainImage.asset->url,
  "author": author->{name, "imageUrl": image.asset->url, bio},
  "categories": categories[]->title
}`;

export const CATEGORIES_QUERY = groq`*[_type == "category"] {
  _id,
  title,
  description
}`;

export const LEGAL_DOCS_QUERY = groq`*[_type == "legal"] | order(title asc) {
  _id,
  title,
  "slug": slug.current
}`;

export const LEGAL_BY_SLUG_QUERY = groq`*[_type == "legal" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  content,
  lastUpdated
}`;

export const LOCATIONS_QUERY = groq`*[_type == "location"] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  seo
}`;

export const LOCATION_BY_SLUG_QUERY = groq`*[_type == "location" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  seo
}`;export const CITY_COURSE_LANDING_QUERY = groq`*[_type == "cityCourseLanding" && course->slug.current == $courseSlug && location->slug.current == $locationSlug][0] {
  _id,
  title,
  course-> {
    title,
    "slug": slug.current,
    description,
    "imageUrl": image.asset->url,
    body,
    features,
    faqs,
    "heroIconUrl": heroIcon.asset->url,
    heroBgColor,
    detailedFeatures[] {
      ...,
      "imageUrl": image.asset->url
    },
    "syllabusUrl": syllabus.asset->url,
    salaryInsights,
    price,
    duration,
    classesPerMonth,
    mentorRatio
  },
  location-> {
    name,
    "slug": slug.current
  },
  seo,
  body,
  faqs
}`;

export const CITY_LANDINGS_FOOTER_QUERY = groq`*[_type == "cityCourseLanding"] | order(_createdAt desc)[0...5] {
  "courseTitle": course->title,
  "locationName": location->name,
  "courseSlug": course->slug.current,
  "locationSlug": location->slug.current
}`;





