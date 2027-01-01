import React from "react";
import useData from "../hooks/useData";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Target,
} from "lucide-react";
import NotFound from "./NotFound";
import SEO from "../components/SEO";

const ServiceDetails = () => {
  // Read the current service slug from the URL like /services/:serviceSlug
  const { serviceSlug } = useParams();

  // Get the full services list from app context so we can match the selected service
  const { services } = useData();

  // Find the exact service object by comparing URL slug with each service slug
  const service = services.find(({ slug }) => slug === serviceSlug);

  // If no service matches, show a fallback 404 page instead of crashing
  if (!service) {
    return <NotFound />;
  }

  // Dynamically render the service icon stored in the data object
  const ServiceIcon = service.icon;

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#030712] via-[#0c1329] to-[#232a46] text-white">
      {/* SEO metadata helps search engines and social sharing show the correct page info */}
      <SEO
        title={service.title}
        titleIsComplete={false}
        description={service.details}
        canonicalUrl={`https://novacoders.in${service.buttonLink}`}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": service.title,
          "description": service.details,
          "url": `https://novacoders.in${service.buttonLink}`,
          "provider": {
            "@type": "Organization",
            "@id": "https://novacoders.in/#organization",
            "name": "Nova Coders",
            "url": "https://novacoders.in",
          },
          "areaServed": [
            { "@type": "Country", "name": "India" },
            { "@type": "Country", "name": "Worldwide" },
          ],
        }}
      />

      <section className="relative overflow-hidden px-6 pb-20 pt-24 md:px-10 lg:px-20">
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
          {/* Back navigation to the main services overview page */}
          <Link
            to="/services"
            className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All services
          </Link>

          <div className="grid items-start gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              {/* Service icon block */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10">
                <ServiceIcon
                  className="h-8 w-8 text-cyan-300"
                  aria-hidden="true"
                />
              </div>

              {/* Intro section for the selected service */}
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
                Nova Coders services
              </p>
              <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                {service.title}
              </h1>
              <p className="mb-6 text-xl font-medium text-cyan-100">
                {service.tagline}
              </p>
              <p className="max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
                {service.details}
              </p>
            </div>

            {/* Quick list of what this service covers */}
            <aside className="rounded-2xl border border-teal-700/70 bg-[#101b2b]/80 p-6 shadow-xl backdrop-blur">
              <h2 className="mb-5 text-xl font-bold">What we can help with</h2>
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-gray-300">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-300"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <section className="mt-16 grid gap-8 md:grid-cols-2">
            {/* Goals and outcomes section */}
            <div className="rounded-2xl border border-teal-700/60 bg-[#101b2b]/70 p-7">
              <div className="mb-4 flex items-center gap-3">
                <Target className="h-6 w-6 text-cyan-300" aria-hidden="true" />
                <h2 className="text-2xl font-bold">Designed for your goals</h2>
              </div>
              <p className="mb-5 leading-7 text-gray-300">{service.idealFor}</p>
              <h3 className="mb-3 font-semibold text-teal-200">
                How this helps your business
              </h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-gray-300">
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-teal-300"
                      aria-hidden="true"
                    />
                    <span className="leading-6">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process section explaining how we work step-by-step */}
            <div className="rounded-2xl border border-teal-700/60 bg-[#101b2b]/70 p-7">
              <div className="mb-5 flex items-center gap-3">
                <ClipboardCheck
                  className="h-6 w-6 text-cyan-300"
                  aria-hidden="true"
                />
                <h2 className="text-2xl font-bold">How we work</h2>
              </div>
              <ol className="space-y-5">
                {service.process.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-bold text-cyan-200">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="leading-6 text-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Final CTA encouraging the visitor to contact the team */}
          <div className="mt-14 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 p-7 sm:flex sm:items-center sm:justify-between sm:p-9">
            <div className="mb-6 sm:mb-0 sm:mr-8">
              <h2 className="mb-2 text-2xl font-bold">
                Let&apos;s plan your {service.title.toLowerCase()} project
              </h2>
              <p className="text-gray-300">
                Share your goals and questions. We&apos;ll discuss the right
                starting point for your project.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-3 font-bold text-[#062329] transition hover:from-cyan-400 hover:to-teal-400 hover:text-white"
            >
              Contact us
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetails;
