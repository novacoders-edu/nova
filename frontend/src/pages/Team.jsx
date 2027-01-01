import React from "react";
import SEO from "../components/SEO";

const Team = () => {
  return (
    <>
    <SEO
      title="Nova Coders Team"
      titleIsComplete
      description="Nova Coders team page."
      canonicalUrl="https://novacoders.in/team-members"
      noindex
    />
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-16 text-white">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <main className="relative mx-auto max-w-3xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-indigo-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" aria-hidden="true" />
          Our team is getting ready
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
          Coming soon<span className="text-indigo-400">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
          We're putting the finishing touches on our team page. Check back soon
          to meet the people bringing our ideas to life.
        </p>
        <div className="mx-auto mt-10 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-sm text-slate-300 shadow-xl shadow-indigo-950/30">
          <span className="text-xl text-cyan-300" aria-hidden="true">✦</span>
          Meet the people behind the work
          <span className="text-xl text-cyan-300" aria-hidden="true">✦</span>
        </div>
      </main>
      </div>
    </>
  );
};

export default Team;
