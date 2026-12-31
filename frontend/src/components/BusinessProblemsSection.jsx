import React, { memo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import FlippingCards from "./animata/flipping-cards";
import useData from "../hooks/useData";
import { getIcon } from "../lib/iconMap";

const BusinessProblemsSection = memo(function BusinessProblemsSection() {
  const { businessProblems, businessProblemsContent } = useData();
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (problem) => {
    setFlippedCards((current) => ({ ...current, [problem]: !current[problem] }));
  };

  return (
    <section className="relative overflow-hidden px-6 py-16 md:px-12 lg:px-24">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <header className="mx-auto mb-10 max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            {businessProblemsContent.headingLead}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {businessProblemsContent.headingHighlight}
            </span>
          </h2>
        </header>

        <FlippingCards>
          {businessProblems.map(({ id, problem, solution, icon }) => {
            const Icon = getIcon(icon);
            return (
            <FlippingCards.Item
              key={id}
              onClick={() => toggleCard(id)}
              aria-label={`${problem}. Solution: ${solution}`}
              aria-pressed={Boolean(flippedCards[id])}
              data-flipped={Boolean(flippedCards[id])}
            >
              <FlippingCards.Item.Front className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.3)] backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    {businessProblemsContent.problemLabel}
                  </span>
                  <Icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                </div>
                <p className="text-lg font-semibold leading-snug text-white">
                  {problem}
                </p>
                <span className="flex items-center gap-2 text-sm font-medium text-cyan-300">
                  {businessProblemsContent.revealLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </FlippingCards.Item.Front>
              <FlippingCards.Item.Back className="flex flex-col justify-between rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-slate-900 to-cyan-950 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.2)]">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  {businessProblemsContent.solutionLabel}
                </span>
                <p className="text-xl font-bold leading-snug text-white">
                  {solution}
                </p>
                <span className="text-sm text-cyan-100/70">
                  {businessProblemsContent.flipHint}
                </span>
              </FlippingCards.Item.Back>
            </FlippingCards.Item>
          );
          })}
        </FlippingCards>

        <p className="sr-only">
          {businessProblemsContent.screenReaderDescription}
        </p>
      </motion.div>
    </section>
  );
});

export default BusinessProblemsSection;
