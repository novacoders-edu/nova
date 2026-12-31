import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import useData from "../hooks/useData";
import { getIcon } from "../lib/iconMap";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Workflow,
} from "lucide-react";

const AIAutomation = () => {
  const {
    automationContent,
    automationCapabilities,
    workflowSteps,
    activityItems,
  } = useData();
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const workflowLength = workflowSteps.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasEntered(true);
        setCurrentStep(prefersReducedMotion ? workflowLength : 0);
        setIsPlaying(!prefersReducedMotion);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion, workflowLength]);

  useEffect(() => {
    if (!hasEntered || !isPlaying || prefersReducedMotion) return undefined;

    const timer = window.setTimeout(() => {
      const nextStep = currentStep + 1;
      if (nextStep >= workflowLength) {
        setCurrentStep(workflowLength);
        setIsPlaying(false);
        return;
      }
      setCurrentStep(nextStep);
    }, 1750);

    return () => window.clearTimeout(timer);
  }, [currentStep, hasEntered, isPlaying, prefersReducedMotion, workflowLength]);

  const replay = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const togglePlayback = () => {
    if (prefersReducedMotion) {
      setCurrentStep(workflowLength);
      setIsPlaying(false);
      return;
    }

    if (currentStep >= workflowLength) {
      replay();
      return;
    }

    if (currentStep < 0) setCurrentStep(0);
    setIsPlaying((playing) => !playing);
  };

  const demoComplete = currentStep >= workflowLength;

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden px-6 py-16 md:px-12 lg:px-24"
      aria-labelledby="ai-automation-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: automationContent.backgroundImage,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-slate-950/65 backdrop-blur-[2px]"
        
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/30 via-slate-950/45 to-slate-950/80"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          className="mx-auto mb-10 max-w-3xl text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200 sm:text-sm">
            <BrainCircuit aria-hidden="true" className="h-4 w-4" />
            {automationContent.eyebrow}
          </span>
          <h2
            id="ai-automation-heading"
            className="mb-4 text-3xl font-extrabold leading-tight text-white md:text-4xl"
          >
            {automationContent.headingSegments.map(({ text, highlight }, index) => (
              <span
                key={`${text}-${index}`}
                className={
                  highlight
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                    : undefined
                }
              >
                {text}
              </span>
            ))}
          </h2>
          <p className="text-base leading-relaxed text-gray-300 md:text-lg">
            {automationContent.description}
          </p>
        </motion.header>

        <div className="grid items-stretch gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-white/20  p-4 shadow-[0_20px_60px_rgba(2,8,23,0.25),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl sm:p-5">
            <h3 className="mb-4 text-xl font-bold text-white">
              {automationContent.capabilitiesHeading}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {automationCapabilities.map(({ id, title, description, icon }) => {
                const Icon = getIcon(icon);
                return (
                <motion.article
                  key={id}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(103,232,249,0.04)] transition-colors hover:border-cyan-300/25 hover:bg-cyan-300/[0.04]"
                >
                  <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.08] text-cyan-200">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h4 className="mb-1 text-sm font-semibold text-white">
                    {title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {description}
                  </p>
                </motion.article>
              )})}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-950/45 p-4 shadow-[0_24px_70px_rgba(2,8,23,0.32),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl sm:p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(103,232,249,0.22) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(34,211,238,0.12),transparent_58%)]"
            />

            <div className="relative z-10">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="mb-1 flex items-center gap-2 text-cyan-200">
                    <Workflow aria-hidden="true" className="h-4 w-4" />
                    <h3 className="text-base font-bold text-white">
                      {automationContent.workflowHeading}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400">
                    {automationContent.workflowDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-2.5 py-1 font-mono text-[10px] text-cyan-100">
                  <span className="relative flex h-2 w-2">
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-60 ${isPlaying && !prefersReducedMotion ? "animate-ping" : ""}`}
                    />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                  </span>
                  {automationContent.demoLabel}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
                <div
                  className="rounded-2xl border border-white/10 bg-slate-900/45 p-3"
                  aria-label={automationContent.workflowAriaLabel}
                >
                  {workflowSteps.map(({ id, title, subtitle, icon, pulseOnActive }, index) => {
                    const isComplete = currentStep > index;
                    const isActive = currentStep === index && !demoComplete;
                    const Icon = getIcon(icon);

                    return (
                      <div key={id}>
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  borderColor: isActive
                                    ? "rgba(34,211,238,0.55)"
                                    : isComplete
                                      ? "rgba(52,211,153,0.26)"
                                      : "rgba(255,255,255,0.08)",
                                  backgroundColor: isActive
                                    ? "rgba(34,211,238,0.09)"
                                    : isComplete
                                      ? "rgba(16,185,129,0.05)"
                                      : "rgba(255,255,255,0.02)",
                                }
                          }
                          transition={{ duration: 0.35 }}
                          className="relative flex items-center gap-3 rounded-xl border p-2.5"
                        >
                          <span
                            className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                              isActive
                                ? "border-cyan-300/30 bg-cyan-300/15 text-cyan-200"
                                : isComplete
                                  ? "border-emerald-300/20 bg-emerald-300/10 text-emerald-200"
                                  : "border-blue-300/10 bg-blue-300/[0.06] text-blue-200/70"
                            }`}
                          >
                            {isActive && pulseOnActive && !prefersReducedMotion && (
                              <span className="absolute inset-0 animate-ping rounded-lg border border-cyan-200/30" />
                            )}
                            {isComplete ? (
                              <Check aria-hidden="true" className="h-4 w-4" />
                            ) : (
                              <Icon aria-hidden="true" className="h-4 w-4" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-xs font-semibold ${
                                isActive
                                  ? "text-cyan-100"
                                  : isComplete
                                    ? "text-emerald-100"
                                    : "text-slate-200"
                              }`}
                            >
                              {title}
                            </span>
                            <span className="block text-[10px] leading-relaxed text-slate-400">
                              {subtitle}
                            </span>
                          </span>
                          <span className="font-mono text-[9px] text-slate-500">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </motion.div>
                        {index < workflowSteps.length - 1 && (
                          <div className="ml-[26px] h-3 w-6">
                            <svg
                              aria-hidden="true"
                              width="24"
                              height="12"
                              viewBox="0 0 24 12"
                              className="overflow-visible"
                            >
                              <path
                                d="M2 0 C2 8, 22 4, 22 12"
                                fill="none"
                                stroke={
                                  isComplete
                                    ? "rgba(52,211,153,0.55)"
                                    : "rgba(96,165,250,0.25)"
                                }
                                strokeWidth="1.5"
                              />
                              {isActive && !prefersReducedMotion && (
                                <motion.circle
                                  r="2"
                                  fill="#67e8f9"
                                  animate={{
                                    offsetDistance: ["0%", "100%"],
                                    opacity: [0.2, 1, 0.2],
                                  }}
                                  transition={{
                                    duration: 1.1,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                  style={{
                                    offsetPath: "path('M2 0 C2 8, 22 4, 22 12')",
                                  }}
                                />
                              )}
                            </svg>
                          </div>
                        )}
                      </div>
                    );
                  })}
                 
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/45 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-slate-200">
                      {automationContent.activityHeading}
                    </h4>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                      {automationContent.activityType}
                    </span>
                  </div>
                  <p className="mb-3 rounded-lg border border-indigo-300/10 bg-indigo-300/[0.04] px-2.5 py-2 text-[10px] leading-relaxed text-indigo-100/80">
                    {automationContent.activityDisclaimer}
                  </p>
                  <div className="space-y-2" aria-live="polite">
                    {activityItems
                      .filter((item) => currentStep >= item.step)
                      .map((item) => (
                        <motion.div
                          key={item.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-2"
                        >
                          <p className="mb-0.5 font-mono text-[9px] uppercase tracking-wide text-cyan-200/80">
                            {item.title}
                          </p>
                          <p className="text-[10px] leading-relaxed text-slate-300">
                            {item.content}
                          </p>
                        </motion.div>
                      ))}
                    {demoComplete && (
                      <p className="rounded-lg border border-emerald-300/15 bg-emerald-300/[0.05] px-2.5 py-2 text-[10px] leading-relaxed text-emerald-100">
                        {automationContent.completionMessage}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-cyan-300/15 bg-gradient-to-r from-cyan-400/[0.06] via-slate-950/40 to-indigo-500/[0.06] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-white">
              {automationContent.ctaHeading}
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
              {automationContent.ctaDescription}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:shrink-0 sm:flex-row">
            <Link
              to={automationContent.consultationUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"
            >
              {automationContent.consultationLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to={automationContent.servicesUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/30 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"
            >
              {automationContent.servicesLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to={automationContent.requestDemoUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/30 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"
            >
              {automationContent.requestDemoLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAutomation;
