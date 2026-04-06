import React from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Script from "next/script";
import SchemaInjector from "@/components/SchemaInjector";
import WhatsAppButton from "@/components/WhatsAppButton";
import StickyMobileNav from "@/components/StickyMobileNav";

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const globalSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Studycubs",
      url: "https://Studycubs.com",
      description: "Empowering students with essential skills in public speaking, coding, and financial planning through personalized learning.",
      publisher: {
        "@type": "Organization",
        name: "Studycubs",
        logo: "https://Studycubs.com/logo.png",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Studycubs",
      url: "https://Studycubs.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "India",
      },
      sameAs: [
        "https://www.facebook.com/Studycubs",
        "https://www.instagram.com/Studycubs",
        "https://www.linkedin.com/company/Studycubs",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Will this learning platform have the same impact as regular classes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Studycubs provides interactive sessions that engage students just like regular classes.",
          },
        },
        {
          "@type": "Question",
          name: "How will the courses offered benefit students?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our courses help students gain real-world skills in public speaking, coding, and financial literacy.",
          },
        },
        {
          "@type": "Question",
          name: "Are There Live Tutoring Sessions Available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer live tutoring sessions to ensure personalized learning.",
          },
        },
      ],
    },
  ];

  return (
    <>
      {globalSchema.map((schema, index) => (
        <SchemaInjector key={index} data={schema} />
      ))}

      <Navbar />

      <main>{children}</main>

      <Footer />

      <WhatsAppButton />
      <StickyMobileNav />

      {/* Facebook Pixel */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod ?
              n.callMethod.apply(n, arguments) : n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '685442414285952');
            fbq('track', 'PageView');
          `,
        }}
      />

      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=685442414285952&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>

      {/* Clarity */}
      <Script
        id="microsoft-clarity"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || 'w3cnys11bp'}");
          `,
        }}
      />
    </>
  );
}
