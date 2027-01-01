import React, { Suspense, useEffect, useRef, useState } from "react";
import HeroSection from "../components/HeroSection";
import useScrollRestoration from "../hooks/useScrollRestoration";
import SEO from "../components/SEO";

// Above-fold: HeroSection loads eagerly (already imported above)
// Below-fold: lazy load everything else — they only need to render when scrolled to
const AboutSection      = React.lazy(() => import("../components/AboutSection"));
const MissionVision     = React.lazy(() => import("../components/MissionVision"));
const ServicesSection   = React.lazy(() => import("../components/ServiceSection"));
const AIAutomation      = React.lazy(() => import("../components/AIAutomation"));
const BusinessProblemsSection = React.lazy(() => import("../components/BusinessProblemsSection"));
const Partners          = React.lazy(() => import("../components/Partners"));
const ContactFormSection = React.lazy(() => import("../components/ContactFormSection"));
const JoinNow           = React.lazy(() => import("../components/JoinNow"));

// Minimal height placeholder so layout doesn't jump
const SectionFallback = () => <div className="min-h-[200px]" />;

const ViewportLazySection = ({ component: Component }) => {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "500px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {shouldLoad ? (
        <Suspense fallback={<SectionFallback />}>
          <Component />
        </Suspense>
      ) : (
        <SectionFallback />
      )}
    </div>
  );
};

const Home = () => {
  useScrollRestoration("home");

  return (
    <div>
      <SEO
        title="Software Development Company in India | Nova Coders"
        titleIsComplete
        description="Nova Coders provides custom software development, website development and AI automation for businesses, while supporting a growing developer community through hackathons and workshops."
        canonicalUrl="https://novacoders.in/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Nova Coders",
          "url": "https://novacoders.in",
          "logo": "https://novacoders.in/logo.png",
          "description": "MSME-registered tech community empowering developers through hackathons and real-world projects.",
          "foundingDate": "2024",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Aligarh",
            "addressRegion": "Uttar Pradesh",
            "addressCountry": "IN"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-6397973513",
            "contactType": "customer service",
            "email": "novacoder007@gmail.com"
          },
          "sameAs": [
            "https://www.instagram.com/nova_coders_007/",
            "https://www.linkedin.com/company/novacoders007/",
            "https://github.com/novacoders-edu"
          ]
        }}
      />

      {/* Hero is critical — eager */}
      <HeroSection />

      {/* Everything below the fold is lazy */}
      <ViewportLazySection component={AboutSection} />
      <ViewportLazySection component={MissionVision} />
      <ViewportLazySection component={ServicesSection} />
      <ViewportLazySection component={AIAutomation} />
      <ViewportLazySection component={BusinessProblemsSection} />
      <ViewportLazySection component={Partners} />
      <ViewportLazySection component={ContactFormSection} />
      <ViewportLazySection component={JoinNow} />
    </div>
  );
};

export default Home;
