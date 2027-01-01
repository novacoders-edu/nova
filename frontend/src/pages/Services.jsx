import React from "react";
import useData from "../hooks/useData";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import Button from "../components/ui/Button";
import SEO from "../components/SEO";


const trustPoints = [
  {
    number: "01",
    title: "MSME Registered",
    description: "Registered Indian Enterprise",
  },
  {
    number: "02",
    title: "Business Solutions",
    description: "Built Around Your Needs",
  },
  {
    number: "03",
    title: "Tech Community",
    description: "Learning & Growing Together",
  },
];

const communityHighlights = [
  {
    title: "Hackathons & Innovation",
    description:
      "We organise hackathons like Hack Gear where participants work together to solve real-world problems and turn their ideas into working solutions.",
    image:
      "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_093659.jpg?updatedAt=1760639131355&tr=f-webp,q-80,w-800",
    alt: "Participants attending the Hack Gear 1.0 event in Aligarh",
  },
  {
    title: "Workshops & Technical Learning",
    description:
      "We conduct practical workshops and technical sessions on web development, artificial intelligence, cloud computing and emerging technologies.",
    image:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0042.jpg?updatedAt=1760639131271&tr=f-webp,q-80,w-800",
    alt: "Nova Coders participants and organisers at a technical community event",
  },
  {
    title: "Mentorship & Collaboration",
    description:
      "We connect learners, developers and mentors through knowledge sharing, team activities and practical project experience.",
    image:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0013.jpg?updatedAt=1760639131382&tr=f-webp,q-80,w-800",
    alt: "Nova Coders members collaborating around a laptop",
  },
];

const Services = () => {
  const { services, whyChooseUs } = useData();
  const navigate = useNavigate();

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -50]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const parallaxVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

 

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#030712] via-[#0c1329] to-[#232a46]">
      <SEO 
        title="Software & AI Services | Nova Coders"
        titleIsComplete
        description="Explore website development, custom software, AI automation, WhatsApp Business automation, SEO, branding and technology support for businesses in India and worldwide."
        canonicalUrl="https://novacoders.in/services"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Nova Coders Tech Services",
          "provider": {
            "@type": "Organization",
            "name": "Nova Coders",
            "url": "https://novacoders.in"
          },
          "serviceType": [
            "Website Design & Development",
            "Custom Software Development",
            "AI Automation & AI Agents",
            "Website Redesign",
            "SEO & Local SEO",
            "Google Business & Digital Presence",
            "Logo & Brand Design",
            "Social Media & Graphic Design",
            "Maintenance & Support",
            "App Development",
            "UI/UX Design"
          ],
          "areaServed": "IN",
          "url": "https://novacoders.in/services"
        }}
      />
      
      {/* Enhanced Hero Section */}
      <section className="relative pt-20 pb-16 px-6 md:px-10 lg:px-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0"></div>
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full blur-xl"
          animate={{
            y: [0, 20, 0],
            x: [0, -15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-24 h-24 bg-gradient-to-r from-green-400/20 to-teal-500/20 rounded-full blur-xl"
          animate={{
            y: [0, -15, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="relative z-10 mx-auto max-w-7xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ y }}
        >
          <div className="mx-auto w-full max-w-5xl items-center px-1 text-center sm:px-4">
            <div className="text-center">
              <motion.span
                className="mb-5 inline-flex max-w-full rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-center text-xs font-semibold tracking-wide text-cyan-200 sm:mb-6 sm:px-4 sm:py-2 sm:text-sm"
                variants={itemVariants}
              >
                Technology • Business • Community
              </motion.span>

              <motion.h1
                className="mb-5 text-3xl font-bold leading-tight text-white sm:mb-6 sm:text-5xl lg:text-6xl"
                variants={itemVariants}
              >
                Digital Solutions That Help <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                  Businesses Grow
                </span>
              </motion.h1>

              <motion.p
                className="mx-auto mb-7 max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg md:text-xl"
                variants={itemVariants}
              >
                We help businesses grow through websites, custom software and AI
                automation while empowering students and developers through
                practical learning, collaboration and innovation.
              </motion.p>

              <motion.div
                className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4"
                variants={itemVariants}
              >
                <Button
                  variant="secondary"
                  className="w-full text-base sm:w-auto sm:text-lg"
                  onClick={() =>
                    document
                      .getElementById("services-section")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  Explore Services →
                </Button>
                <Button
                  variant="outline"
                  className="w-full text-base sm:w-auto sm:text-lg"
                  onClick={() => navigate("/contact")}
                >
                  Get Free Consultation ↗
                </Button>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="mt-12 grid gap-4 md:grid-cols-3"
            variants={containerVariants}
          >
            {trustPoints.map((point) => (
              <motion.div
                key={point.number}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-sm"
                variants={itemVariants}
              >
                <span className="font-mono text-sm font-bold text-cyan-300">
                  {point.number}
                </span>
                <div>
                  <h2 className="font-semibold text-white">{point.title}</h2>
                  <p className="mt-1 text-sm text-gray-400">{point.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Service Cards Section */}
      <section id="services-section" className="py-16 px-6 md:px-10 lg:px-20 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        
        <motion.div
          className="max-w-7xl mx-auto relative z-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.h2 
              className="text-4xl font-bold mb-4"
              whileInView={{ scale: [0.8, 1], opacity: [0, 1] }}
              transition={{ duration: 0.6 }}
            >
              Our{" "}
              <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                Services
              </span>
            </motion.h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Practical websites, software and AI solutions planned around
              your business needs.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
                className="perspective-1000"
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

  
      {/* Why Choose Us Section */}
      <section className="py-16 px-6 md:px-10 lg:px-20">
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl font-bold mb-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                Nova Coders?
              </span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We bring together business understanding, technical skills and a
              growing developer community to deliver practical solutions for
              everyday challenges.
            </p>
          </motion.div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              variants={containerVariants}
            >
              {whyChooseUs.map((item) => (
                <motion.div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
                  variants={parallaxVariants}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3 },
                  }}
                >
                  <div className="mb-4 text-4xl transition-transform duration-300 group-hover:scale-110">
                    {item.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-300">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-300">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-blue-950/40"
              variants={itemVariants}
            >
              <img
                src="https://ik.imagekit.io/novacoders/Photos/DSC08079.jpg"
                alt="Nova Coders team members standing together at a community event"
                className="h-[360px] w-full object-cover sm:h-[460px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-sm font-semibold text-white sm:text-base">
                A team built around collaboration and learning
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

  
      {/* How We Work Process Section */}
      <section className="py-16 px-6 md:px-10 lg:px-20">
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl font-bold mb-4">
              How We{" "}
              <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                Work
              </span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A clear, collaborative process from the first discussion through
              delivery and support.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                {
                  step: "01",
                  title: "Understand Your Business",
                  description: "We learn about your goals, users, daily workflows and challenges before recommending a solution.",
                  icon: "🔍"
                },
                {
                  step: "02", 
                  title: "Planning & Quotation",
                  description: "We define the scope, timeline and a clear quotation based on your requirements.",
                  icon: "📋"
                },
                {
                  step: "03",
                  title: "Design & Development",
                  description: "We create the agreed design and develop the solution, sharing progress for your feedback.",
                  icon: "⚡"
                },
                {
                  step: "04",
                  title: "Delivery & Support",
                  description: "We test and deliver the solution, then provide support based on the agreed requirements.",
                  icon: "🚀"
                }
              ].map((process, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  variants={cardVariants}
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3 },
                  }}
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] mb-4">
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {process.icon}
                    </div>
                    <div className="text-2xl font-bold text-cyan-400 mb-2">
                      {process.step}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {process.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {process.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Community Section */}
      <section className="bg-gradient-to-r from-slate-900/50 to-slate-800/50 py-16 px-6 md:px-10 lg:px-20">
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <span className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-medium text-cyan-200">
              Beyond Business
            </span>
            <h2 className="mb-4 text-4xl font-bold">
              Building Solutions.{" "}
              <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                Growing Talent.
              </span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-300">
              Nova Coders started as a technology community with a simple goal
              of bringing people together to learn, build and grow. Today, we
              continue that journey alongside our business services by creating
              opportunities for students, developers and industry professionals
              to collaborate.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {communityHighlights.map((community) => (
              <motion.div
                key={community.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
              >
                <img
                  src={community.image}
                  alt={community.alt}
                  className="h-56 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold text-white">
                    {community.title}
                  </h3>
                  <p className="leading-relaxed text-gray-300">
                    {community.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            variants={itemVariants}
          >
            <Button onClick={() => navigate("/events")}>
              Explore Our Community →
            </Button>
            <Button variant="outline" onClick={() => navigate("/portfolio")}>
              View Our Portfolio ↗
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Final Call To Action */}
      <section className="px-6 py-16 md:px-10 lg:px-20">
        <motion.div
          className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 px-6 py-12 text-center shadow-2xl shadow-blue-950/30 sm:px-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.2),transparent_60%)]" />
          <motion.div className="relative z-10" variants={itemVariants}>
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Let&apos;s Build Something Together
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-300">
              Whether you want to grow your business, discuss a project or
              collaborate with our technology community, we would love to hear
              from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={() => navigate("/contact")}>
                Get Free Consultation →
              </Button>
              <Button variant="outline" onClick={() => navigate("/contact")}>
                Partner With Us ↗
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </section>

          {/* Events/Workshops Section */}
      {/* <section id="events-section" className="py-16 px-6 md:px-10 lg:px-20">
        <motion.div
          className="max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
                Events
              </span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Join our workshops, hackathons, and tech talks to enhance your
              skills and network with industry experts
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {events.slice(0, 6).map((event, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  rotateX: 5,
                  transition: { duration: 0.3 },
                }}
                className="perspective-1000"
              >
                <EventCard {...event} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-12" variants={itemVariants}>
            <Button
              variant="outline"
              className="text-lg px-8 py-4"
            >
              View All Events
            </Button>
          </motion.div>
        </motion.div>
      </section> */}



    </div>
  );
};

export default Services;
