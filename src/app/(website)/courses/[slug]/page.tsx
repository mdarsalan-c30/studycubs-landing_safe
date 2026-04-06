import { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/fetch";
import { COURSE_BY_SLUG_QUERY, COURSES_QUERY } from "@/sanity/lib/queries";
import InternalPage from "@/components/InternalPage";
import HeroBG from "@/assets/images/HeroBG2.webp";
import SchemaInjector from "@/components/SchemaInjector";
import { PUBLIC_SPEAKING_STATS } from "@/constants/statsData";
import { PUBLIC_SPEAKING_TESTIMONIALS } from "@/constants/testimonials";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = await sanityFetch<any>({
    query: COURSE_BY_SLUG_QUERY,
    params: { slug },
    tags: ["course"],
  });

  if (!course) return {};

  return {
    title: course.seo?.metaTitle || `${course.title} | StudyCubs`,
    description: course.seo?.metaDescription || course.description,
  };
}

export async function generateStaticParams() {
  const courses = await sanityFetch<any[]>({
    query: COURSES_QUERY,
    tags: ["course"],
  });

  return (courses || []).map((course) => ({
    slug: course.slug,
  }));
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = await sanityFetch<any>({
    query: COURSE_BY_SLUG_QUERY,
    params: { slug },
    tags: ["course"],
  });

  if (!course) notFound();

  // Mapping Sanity data to InternalPage Props
  const mappedFeatureData = (course.detailedFeatures || []).map((f: any) => ({
    iconBg: f.iconBg || "bg-[#FFBC36] border-[#FFBC36]",
    level: f.title || "Module",
    list: f.points || [],
    btnColor: f.btnColor || "bg-[#FFBC36]",
    arrowColor: f.arrowColor || "bg-[#e5a930]",
    image: f.imageUrl || "", // InternalPage will need to handle string URLs
  }));

  // Fallback if no features are defined in Sanity yet
  const featureData = mappedFeatureData.length > 0 ? mappedFeatureData : [];

  return (
    <>
      <SchemaInjector data={{
        "@context": "https://schema.org",
        "@type": "Course",
        "name": course.title,
        "description": course.description
      }} />

      <InternalPage
        heroTitle={course.title}
        heroSubtitle={course.description}
        heroImage={course.heroIconUrl || ""} // InternalPage will need to handle string URLs
        bgImage={HeroBG}
        bgColor={course.heroBgColor || "bg-[#FFBC36]"}
        stats={PUBLIC_SPEAKING_STATS} // Using constants for now as requested
        featureData={featureData}
        title={`What Parents Say About ${course.title}`}
        testimonials={PUBLIC_SPEAKING_TESTIMONIALS} // Using constants for now
      />
    </>
  );
}
