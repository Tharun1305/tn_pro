import { memo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";
import { achievements } from "../data";

function AchievementsComponent() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const { reducedMotion, viewport, cardVariants, getStaggerDelay } = useResponsiveMotion();

  return (
    <Section
      id="achievements"
      badge="Honors &amp; Awards"
      title="Achievements &amp; certifications"
      subtitle="National-level hackathons, innovation accolades, industry presentations, and technical milestones."
    >
      <div
        className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4 w-full"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {achievements.map(({ title, detail, icon: Icon, href, isLeetCode }, idx) => {
          const isTopAward = idx === 0 || idx === 1;
          const isHovered = hoveredIdx === idx;

          const cardContent = (
            <div className="flex h-full flex-col justify-between">
              <div>
                {/* Clean Uniform Line-Styled Icon Badge */}
                <div className="flex items-start justify-between">
                  <div
                    className={`grid size-12 place-items-center rounded-2xl border shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 ${
                      isHovered
                        ? "border-amber-400/60 bg-amber-400/20 text-amber-300 shadow-[0_0_15px_rgba(240,166,58,0.35)] scale-105"
                        : "border-white/15 bg-white/[0.05] text-marigold group-hover:border-amber-400/60 group-hover:bg-amber-400/20 group-hover:text-amber-300"
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  {href && (
                    <span
                      className={`grid size-8 sm:size-7 place-items-center rounded-full border transition-all duration-200 ${
                        isHovered
                          ? "border-marigold/60 bg-amber-400/20 text-marigold scale-105 shadow-[0_0_10px_rgba(240,166,58,0.3)]"
                          : "border-white/10 bg-white/5 text-bone/60 group-hover:text-marigold group-hover:border-marigold/40 group-hover:bg-amber-400/10 group-hover:scale-105"
                      }`}
                    >
                      <ExternalLink size={13} />
                    </span>
                  )}
                </div>

                {/* Title - Default uniform text-white across all cards, turns orange on hover */}
                <h3
                  className={`mt-4 font-display text-lg font-bold transition-colors duration-200 ${
                    isHovered
                      ? "text-marigold"
                      : "text-white group-hover:text-marigold"
                  }`}
                >
                  {title}
                </h3>

                {/* Detail */}
                <p className="mt-2 text-sm leading-relaxed text-bone/70">
                  {detail}
                </p>
              </div>

              {/* Bottom pill tag - Default uniform green dot across all cards, turns pulsing orange on hover */}
              <div className="mt-5 border-t border-white/10 pt-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-bone/60">
                  <span
                    className={`size-1.5 rounded-full transition-all duration-200 ${
                      isHovered
                        ? "bg-amber-400 shadow-[0_0_8px_#FFA116] animate-pulse"
                        : "bg-emerald-400 group-hover:bg-amber-400 group-hover:shadow-[0_0_8px_#FFA116]"
                    }`}
                  />
                  <span
                    className={`transition-colors duration-200 ${
                      isHovered ? "text-bone/80" : "group-hover:text-bone/70"
                    }`}
                  >
                    {isLeetCode
                      ? "Verified Profile"
                      : isTopAward
                        ? "National Recognition"
                        : "Official Milestone"}
                  </span>
                </span>
              </div>
            </div>
          );

          return (
            <motion.div
              key={title}
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={viewport}
              variants={cardVariants}
              custom={{ delay: getStaggerDelay(idx, 4) }}
              className="h-full"
            >
              <GlassCard
                tilt={true}
                glowColor="amber"
                maxTilt={6}
                tabIndex={0}
                role="region"
                aria-label={title}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                onTouchStart={() => setHoveredIdx(idx)}
                onTouchEnd={() => setTimeout(() => setHoveredIdx(null), 600)}
                className={`group flex h-full flex-col justify-between p-4 sm:p-5 md:p-6 transition-all duration-300 transform-style-3d cursor-default min-w-0 hover:border-amber-500/50 hover:bg-amber-500/[0.08] hover:shadow-[0_20px_45px_-10px_rgba(240,166,58,0.25)] ${
                  isHovered
                    ? "border-amber-500/50 bg-amber-500/[0.08] shadow-[0_20px_45px_-10px_rgba(240,166,58,0.25)]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full cursor-pointer"
                    aria-label={`${title} - ${detail}`}
                  >
                    {cardContent}
                  </a>
                ) : (
                  cardContent
                )}
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

export default memo(AchievementsComponent);
