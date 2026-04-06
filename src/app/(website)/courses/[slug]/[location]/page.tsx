import { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CITY_COURSE_LANDING_QUERY, COURSE_BY_SLUG_QUERY, LOCATION_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import InternalHero from "@/components/common/Hero";
import HeroBG2 from "@/assets/images/HeroBG2.webp";
import GirlImage from "@/assets/images/girl.webp";
import SchemaInjector from "@/components/SchemaInjector";
import { PortableText } from "@portabletext/react";
import { FaCheckCircle, FaRocket, FaGraduationCap, FaUsers, FaClock, FaStar } from "react-icons/fa";

interface Props {
  params: Promise<{ slug: string; location: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, location: locSlug } = await params;
  const cityLanding = await sanityFetch<any>({ 
    query: CITY_COURSE_LANDING_QUERY, 
    params: { courseSlug: slug, locationSlug: locSlug }, 
    tags: ["cityCourseLanding"] 
  });

  if (cityLanding) {
    const { seo, course, location } = cityLanding;
    return {
      title: seo?.metaTitle || `Best ${course.title} Course in ${location.name} | StudyCubs`,
      description: seo?.metaDescription || `Join the top-rated ${course.title.toLowerCase()} classes in ${location.name}.`,
    };
  }

  // Fallback to generic course/location tags if no specific landing exists
  return {
    title: `Best Course in ${locSlug} | StudyCubs`,
  };
}

export default async function LocationCoursePage({ params }: Props) {
  const { slug, location: locSlug } = await params;
  
  // 1. Try to fetch specific city landing content
  const cityLanding = await sanityFetch<any>({ 
    query: CITY_COURSE_LANDING_QUERY, 
    params: { courseSlug: slug, locationSlug: locSlug }, 
    tags: ["cityCourseLanding"] 
  });

  // 2. Fallback to generic course + location if no specific landing exists
  let course, location, uniqueBody, uniqueFaqs;
  
  if (cityLanding) {
    course = cityLanding.course;
    location = cityLanding.location;
    uniqueBody = cityLanding.body;
    uniqueFaqs = cityLanding.faqs;
  } else {
    [course, location] = await Promise.all([
      sanityFetch<any>({ query: COURSE_BY_SLUG_QUERY, params: { slug }, tags: ["course"] }),
      sanityFetch<any>({ query: LOCATION_BY_SLUG_QUERY, params: { slug: locSlug }, tags: ["location"] }),
    ]);
  }

  if (!course || !location) notFound();

  return (
    <div className="bg-[#FDFFFF]">
      {/* Schema for SEO */}
      <SchemaInjector data={{
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "name": `StudyCubs ${location.name}`,
        "description": `Leading ${course.title} in ${location.name}`,
        "address": { "@type": "PostalAddress", "addressLocality": location.name, "addressCountry": "IN" }
      }} />

      {/* PREMIUM HERO */}
      <InternalHero 
        title={`Elite ${course.title} Coaching in ${location.name}`}
        subtitle={`Transforming students in ${location.name} into confident leaders with our world-class 1:3 mentor-student ratio.`}
        bgImage={HeroBG2}
        heroImage={course.imageUrl || GirlImage}
      />

      <section className="container mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* MAIN CONTENT AREA */}
          <div className="lg:w-2/3 space-y-16">
            
            {/* INTRO SECTION */}
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-sm">
                <div className="absolute -top-4 -left-4 bg-blue-500 text-white p-3 rounded-2xl shadow-lg">
                   <FaStar size={24} />
                </div>
                <h2 className="text-3xl font-bold text-[#17254E] mb-6">Why StudyCubs is #1 in {location.name}</h2>
                <p className="text-gray-600 leading-relaxed text-lg italic">
                  "Our mission in {location.name} is to bridge the gap between academic knowledge and real-world communication. 
                  We don't just teach {course.title.toLowerCase()}; we build character."
                </p>
            </div>

            {/* CURRICULUM GRID - ATTRACTIVE & ICON-RICH */}
            <div>
              <h2 className="text-3xl font-bold text-[#17254E] mb-10 flex items-center gap-3">
                <FaGraduationCap className="text-blue-500" /> What You Will Master
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {(course.features || []).map((feature: string, i: number) => (
                  <div key={i} className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                    <div className="mt-1 text-green-500 shrink-0">
                      <FaCheckCircle size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#17254E] mb-1">{feature}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">Included in the {location.name} curriculum module.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* LONG FORM CONTENT (SEO ARTICLE) */}
            <div className="prose prose-lg prose-blue max-w-none pt-8 border-t border-gray-100">
               <h2 className="text-[#17254E] font-bold">Deep Dive into {course.title} in {location.name}</h2>
               {uniqueBody ? (
                 <PortableText value={uniqueBody} />
               ) : course.body ? (
                 <PortableText value={course.body} />
               ) : (
                 <p>{course.description}</p>
               )}
            </div>

            {/* FAQ ACCORDION */}
            <div className="pt-8 border-t border-gray-100">
               <h2 className="text-3xl font-bold text-[#17254E] mb-10">Frequently Asked Questions ({location.name})</h2>
               <div className="space-y-4">
                  {(uniqueFaqs || course.faqs || []).map((faq: any, i: number) => (
                    <details key={i} className="group border border-gray-200 rounded-2xl p-6 bg-white hover:border-blue-300 transition-all">
                      <summary className="font-bold text-lg cursor-pointer list-none flex justify-between items-center text-[#17254E] group-open:text-blue-600">
                        {faq.question}
                        <span className="text-blue-400 group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <div className="mt-4 text-gray-600 leading-relaxed pt-4 border-t border-gray-50">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
               </div>
            </div>
          </div>

          {/* ATTRACTIVE SIDEBAR */}
          <div className="lg:w-1/3">
            <div className="sticky top-24 space-y-8">
              
              {/* CAREER CARD - GLASSMORPHISM STYLE */}
              <div className="relative overflow-hidden bg-[#17254E] text-white p-10 rounded-[2rem] shadow-2xl">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                 <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <FaRocket className="text-yellow-400" /> Career Boost
                 </h3>
                 <p className="text-blue-100 mb-8 leading-relaxed">
                   {course.salaryInsights || "Mastering these skills opens doors to premium global opportunities."}
                 </p>
                 <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-blue-400 font-black mb-1">Ratio</p>
                      <p className="text-xl font-Batangas">{course.mentorRatio || '1:3'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-blue-400 font-black mb-1">Student Hub</p>
                      <p className="text-xl font-Batangas">{location.name}</p>
                    </div>
                 </div>
              </div>

              {/* ACTION CARD */}
              <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl text-center space-y-8">
                 <div className="flex justify-center">
                    <div className="bg-yellow-50 p-4 rounded-full">
                       <FaUsers className="text-yellow-500 text-4xl" />
                    </div>
                 </div>
                 <h3 className="text-2xl font-bold text-[#17254E]">Join the {location.name} Batch</h3>
                 <p className="text-gray-500 font-medium">Limited availability for our personalized online sessions.</p>
                 <div className="space-y-4">
                    <button className="w-full bg-[#17254E] text-white py-4 rounded-2xl font-bold hover:shadow-2xl transition-all active:scale-95">
                       Book 1:1 Free Trial
                    </button>
                    <button className="w-full border-2 border-gray-100 text-gray-700 py-4 rounded-2xl font-bold hover:border-blue-500 hover:text-blue-500 transition-colors">
                       Download {location.name} Syllabus
                    </button>
                 </div>
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">★ 4.9/5 Average Student Rating</p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
