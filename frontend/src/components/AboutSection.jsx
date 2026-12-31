import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import useData from "../hooks/useData";
import { getIcon } from "../lib/iconMap";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutSection = () => {
  const { aboutSectionContent, coreValues } = useData();

  return (
  <section className="relative isolate px-6 py-20 text-gray-200 md:px-12 md:py-24 lg:px-24 bg-slate-950">

    <motion.div
      className="relative z-10 mx-auto max-w-7xl"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <motion.header
        variants={itemVariants}
        className="mb-16 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
      >
        <div>
          <p className="mb-[50px] inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200 sm:text-sm ">
            {aboutSectionContent.eyebrow}
          </p>
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {aboutSectionContent.headingStart}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              {aboutSectionContent.headingHighlight}
            </span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <p className="text-lg leading-relaxed text-gray-300 md:text-xl">
            {aboutSectionContent.introduction}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <Building2 aria-hidden="true" className="mb-3 h-5 w-5 text-cyan-300" />
              <p className="text-sm leading-relaxed text-gray-300">
                {aboutSectionContent.businessDescription}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <Users aria-hidden="true" className="mb-3 h-5 w-5 text-blue-300" />
              <p className="text-sm leading-relaxed text-gray-300">
                {aboutSectionContent.communityDescription}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 md:text-base">
            {aboutSectionContent.communityIntroduction}
          </p>
        </div>
      </motion.header>

      <motion.div variants={itemVariants}>
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              {aboutSectionContent.valuesEyebrow}
            </p>
            <h3 className="text-3xl font-bold text-white md:text-4xl">
              {aboutSectionContent.valuesHeadingStart}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {aboutSectionContent.valuesHeadingHighlight}
              </span>
            </h3>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-400 md:text-base">
            {aboutSectionContent.valuesDescription}
          </p>
        </div>

        <ScrollStack
          className="overflow-visible"
          itemDistance={72}
          itemStackDistance={20}
          stackPosition="12%"
          holdDistance={180}
          smoothScroll={false}
          useWindowScroll
          >
          {coreValues.map(
            ({ id, name, description, icon, bgImage }) => {
              const Icon = getIcon(icon);
              return (
              <ScrollStackItem
              key={id}
              itemClassName="group relative isolate overflow-hidden transition-colors duration-300 hover:border-cyan-300/30"
              >
                {bgImage.toLowerCase().endsWith(".mp4") ? (
                  <video
                    aria-hidden="true"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src={bgImage} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={bgImage}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-950/70 to-slate-900/70"
                />
                
                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.08]">
                    <Icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                  </div>
                
                </div>
                <h4 className="relative z-10 mb-2 mt-6 text-lg font-semibold text-white">
                  {name}
                </h4>
                <p className="relative z-10 text-sm leading-relaxed text-gray-200">
                  {description}
                </p>
              </ScrollStackItem>
              );
            },
          )}
        </ScrollStack>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-slate-900/50 p-6 sm:flex-row sm:items-center md:p-8"
      >
        <div>
          <h3 className="text-xl font-semibold text-white">
            {aboutSectionContent.ctaHeading}
          </h3>
          <p className="mt-1 text-sm text-gray-400">
            {aboutSectionContent.ctaDescription}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            to={aboutSectionContent.servicesUrl}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-green-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
          >
            {aboutSectionContent.servicesLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            to={aboutSectionContent.communityUrl}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/40 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/10"
          >
            {aboutSectionContent.communityLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  </section>
  );
};

export default AboutSection;
