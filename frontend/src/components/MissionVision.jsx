import React, { memo } from "react";
import { Lightbulb, Target } from "lucide-react";

const MissionVision = memo(function MissionVision({
  sectionDescription,
  missionDescription,
  visionDescription,
}) {
  return (
    <section className=" py-10 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 ">
          Our{" "}
          <span className=" bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Mission
          </span>{" "}
          &{" "}
          <span className=" bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Vision
          </span>
        </h2>
        <p className="text-gray-300 text-lg mb-12">
          {sectionDescription ?? (
            <>
              At{" "}
              <span className="font-semibold bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-400 bg-clip-text text-transparent">
                Nova Coders
              </span>
              , To make technology simple, affordable and accessible for
              businesses of all sizes. We aim to solve real business challenges
              through practical digital solutions while creating opportunities
              for students and developers to learn, gain industry experience and
              work on real-world projects.
            </>
          )}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Mission Card */}
<div
  className="
    relative overflow-hidden rounded-[26px] p-8
    backdrop-blur-[35px] backdrop-saturate-[160%]
    border border-cyan-200/20
    transition-all duration-500 ease-out
    hover:scale-[1.02]
    hover:border-cyan-300/50
    hover:-translate-y-1
  "
  style={{
    background: `
      radial-gradient(
        ellipse at 0% 0%,
        rgba(103, 232, 249, 0.10),
        transparent 20%
      ),
    `,
    boxShadow: `
      0 12px 40px rgba(0, 0, 0, 0.25),
      0 0 25px rgba(34, 211, 238, 0.04),
      inset 1px 1px 2px rgba(255, 255, 255, 0.32),
      inset -1px -1px 2px rgba(103, 232, 249, 0.12),
      inset 0 0 24px rgba(56, 189, 248, 0.04)
    `,
  }}
>
          <div className="flex items-center justify-center mb-6">
            <Lightbulb className="w-12 h-12 text-cyan-400" />
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-cyan-300">
            Our Mission
          </h3>
          <p className="text-gray-200 leading-relaxed">
            {missionDescription ??
              "To make technology simple, affordable and accessible for businesses of all sizes. We aim to solve real business challenges through practical digital solutions while creating opportunities for students and developers to learn, gain industry experience and work on real-world projects."}
          </p>
        </div>

        {/* Vision Card */}
        {/* Mission Card */}
<div
  className="
    relative overflow-hidden rounded-[26px] p-8
    backdrop-blur-[35px] backdrop-saturate-[160%]
    border border-cyan-200/20
    transition-all duration-500 ease-out
    hover:scale-[1.01]
    hover:border-cyan-300/50
    hover:-translate-y-1
  "
  style={{
    background: `
      radial-gradient(
        ellipse at 0% 0%,
        rgba(103, 232, 249, 0.10),
        transparent 20%
      ),
    `,
    boxShadow: `
      0 12px 40px rgba(0, 0, 0, 0.25),
      0 0 25px rgba(34, 211, 238, 0.04),
      inset 1px 1px 2px rgba(255, 255, 255, 0.32),
      inset -1px -1px 2px rgba(103, 232, 249, 0.12),
      inset 0 0 24px rgba(56, 189, 248, 0.04)
    `,
  }}
>
          <div className="flex items-center justify-center mb-6">
            <Target className="w-12 h-12 text-purple-400" />
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-purple-300">
            Our Vision
          </h3>
          <p className="text-gray-200 leading-relaxed">
            {visionDescription ??
              "To become a trusted technology partner for businesses and a leading community for future innovators. We envision a future where businesses can easily adopt modern technology and young talent can turn their knowledge into practical solutions that create a positive impact on society."}
          </p>
        </div>
      </div>
    </section>
  );
});

export default MissionVision;
