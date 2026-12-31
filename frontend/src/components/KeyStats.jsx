import React, { memo } from "react";
import { Briefcase, CircleDollarSign, LifeBuoy, MapPin } from "lucide-react";

const DEFAULT_STATS = [
  { label: "Custom Business Solutions", icon: Briefcase },
  { label: "Affordable Pricing", icon: CircleDollarSign },
  { label: "Ongoing Support", icon: LifeBuoy },
  { label: "Based in India", icon: MapPin },
];

export const StatsBox = memo(function StatsBox({
  stats = DEFAULT_STATS,
  className = "",
}) {
  return (
    <section
      aria-labelledby="key-stats-heading"
      className={`mx-auto my-8 max-w-4xl rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl ${className}`}
    >
      <div className="rounded-2xl  p-6 sm:p-8">
      
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-left"
            >
              <Icon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#66b2ff]"
              />
              <span className="text-sm font-medium leading-snug text-gray-200 sm:text-base">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

export default StatsBox;
