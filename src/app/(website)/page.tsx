import AboutUs from "@/components/AboutUs";
import AboutUsBoxes from "@/components/AboutUsBoxes";
import Banner from "@/components/Banner";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import SuperCubs from "@/components/SuperCubs";
import Testimonials from "@/components/Testimonials";
import TopCourses from "@/components/TopCourses";
import WhytoChose from "@/components/WhytoChose";
import PricingPackage from "@/components/PricingPackage";
import { sanityFetch } from "@/sanity/lib/fetch";
import { COURSES_QUERY, STATS_QUERY, TESTIMONIALS_QUERY } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  let courses: any[] = [];
  let stats: any[] = [];
  let testimonials: any[] = [];

  try {
    const [fetchedCourses, fetchedStats, fetchedTestimonials] = await Promise.all([
      sanityFetch<any[]>({ query: COURSES_QUERY, tags: ["course"], revalidate: 0 }),
      sanityFetch<any[]>({ query: STATS_QUERY, tags: ["stat"], revalidate: 0 }),
      sanityFetch<any[]>({ query: TESTIMONIALS_QUERY, tags: ["testimonial"], revalidate: 0 }),
    ]);
    
    courses = fetchedCourses || [];
    stats = fetchedStats || [];
    testimonials = fetchedTestimonials || [];

    console.log("Sanity data loaded:", {
      coursesCount: courses.length,
      statsCount: stats.length,
      testimonialsCount: testimonials.length,
    });
  } catch (error) {
    console.error("Error fetching Sanity data for homepage:", error);
    // Continue with empty arrays if Sanity fails, so the UI doesn't crash 500
  }

  return (
    <>
      <Hero />
      <AboutUsBoxes />
      <PricingPackage />
      <AboutUs />
      <Banner />
      <Stats initialStats={stats} />
      <WhytoChose />
      <Testimonials initialTestimonials={testimonials} />
      <TopCourses initialCourses={courses} />
      <SuperCubs />
    </>
  );
}
