import { memo } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { experience } from "../data";
import { Calendar } from "lucide-react";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";

function ExperienceComponent() {
  const { reducedMotion, viewport, cardVariants, getStaggerDelay } = useResponsiveMotion();

  if (!experience || experience.length === 0) return null;

  return (
    <Section
      id="experience"
      badge="Career"
      title="Experience &amp; internships"
      subtitle="Professional engineering roles, internships, and research initiatives."
    >
      <div className="relative ml-2.5 sm:ml-8 border-l-2 border-white/15 pl-4 sm:pl-10 space-y-6 sm:space-y-10">
        {experience.map((e, idx) => (
          <motion.div
            key={`${e.org}-${e.role}`}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewport}
            variants={cardVariants}
            custom={{ delay: getStaggerDelay(idx, 1) }}
            className="relative"
          >
            <span
              className="absolute -left-[25px] sm:-left-[49px] top-4 size-4 rounded-full border-2 border-marigold bg-[#0c1410] shadow-[0_0_12px_rgba(240,166,58,0.8)]"
              aria-hidden="true"
            />

            <GlassCard tilt={true} className="p-4 xs:p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {e.role}
                  </h3>
                  <p className="text-sm font-medium text-marigold">{e.org}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-sage">
                  <Calendar size={12} />
                  <span>{e.period}</span>
                </div>
              </div>

              {e.points && e.points.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-bone/80">
                  {e.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export default memo(ExperienceComponent);
