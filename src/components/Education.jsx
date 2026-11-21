import { memo, useState } from "react";
import { GraduationCap, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";
import { education } from "../data";

function EducationComponent() {
  const [hoveredScore, setHoveredScore] = useState(null);
  const { reducedMotion, viewport, cardVariants, itemVariants, getStaggerDelay } = useResponsiveMotion();

  return (
    <Section
      id="education"
      badge="Academics"
      title="Education &amp; academic background"
      subtitle="Computer Science engineering foundation with strong emphasis on algorithmic problem solving."
    >
      <div className="w-full min-w-0">
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          className="w-full"
        >
          <GlassCard
            tilt={true}
            glowColor="amber"
            maxTilt={5}
            className="p-4 sm:p-8 md:p-10 transition-all duration-300 transform-style-3d group cursor-default min-w-0"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4 border-b border-white/10 pb-5 sm:pb-6">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className="relative grid size-12 sm:size-14 shrink-0 place-items-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-md transition duration-300 group-hover:scale-105">
                  <GraduationCap size={24} className="sm:size-7" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Undergraduate Degree
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold text-white transition-colors group-hover:text-amber-100 break-words">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base md:text-lg text-bone/80 break-words">
                    {education.institution}
                  </p>
                </div>
              </div>

              {education.period && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs text-sage backdrop-blur-md shrink-0">
                  <Calendar size={12} />
                  {education.period}
                </span>
              )}
            </div>

            {/* Academic Metric Tiles */}
            <div className="mt-6 sm:mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">
                Academic Record &amp; Metrics
              </h4>

              <div 
                className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
                onMouseLeave={() => setHoveredScore(null)}
              >
                {education.scores.map(([label, score], idx) => {
                  const isHighlight = hoveredScore === idx;

                  return (
                    <motion.div
                      key={label}
                      initial={reducedMotion ? false : "hidden"}
                      whileInView="visible"
                      viewport={viewport}
                      variants={itemVariants}
                      custom={{ delay: getStaggerDelay(idx, 3) }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isHighlight}
                      onMouseEnter={() => setHoveredScore(idx)}
                      onTouchStart={() => setHoveredScore(idx)}
                      onTouchEnd={() => setTimeout(() => setHoveredScore(null), 500)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setHoveredScore(idx);
                        }
                      }}
                      className={`relative overflow-hidden rounded-2xl border p-4 sm:p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
                        isHighlight
                          ? "border-amber-500/50 bg-amber-500/10 shadow-[0_10px_25px_-5px_rgba(240,166,58,0.25)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/20"
                      }`}
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-bone/60">
                        {label}
                      </div>
                      <div
                        className={`mt-1.5 sm:mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors duration-200 ${
                          isHighlight ? "text-gradient-gold" : "text-white"
                        }`}
                      >
                        {score}
                      </div>
                      <div className="mt-2.5 sm:mt-3 flex items-center gap-1.5 font-mono text-xs text-bone/60">
                        <span
                          className={`size-1.5 rounded-full transition-colors duration-200 ${
                            isHighlight ? "bg-amber-400" : "bg-emerald-400"
                          }`}
                        />
                        <span>{idx === 0 ? "First Class Distinction" : "Verified Record"}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}

export default memo(EducationComponent);
