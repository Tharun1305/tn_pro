import { useState, memo } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { SkillCardSkeleton } from "./Skeleton";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";
import { skills } from "../data";

const categories = [
  { id: "all", label: "All Skills" },
  { id: "ai", label: "AI & Robotics" },
  { id: "core", label: "Core CS & Languages" },
  { id: "web", label: "Web & Tools" },
];

function SkillsComponent() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredFilter, setHoveredFilter] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { reducedMotion, viewport, itemVariants, cardVariants, getStaggerDelay } = useResponsiveMotion();

  const handleFilterChange = (id) => {
    if (id === activeFilter) return;
    setIsTransitioning(true);
    setActiveFilter(id);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 200);
  };

  const filteredSkills = skills.filter((s) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "ai") return s.title.toLowerCase().includes("ai") || s.title.toLowerCase().includes("robotics");
    if (activeFilter === "core") return s.title.toLowerCase().includes("languages") || s.title.toLowerCase().includes("fundamentals");
    if (activeFilter === "web") return s.title.toLowerCase().includes("web") || s.title.toLowerCase().includes("database") || s.title.toLowerCase().includes("tools");
    return true;
  });

  return (
    <Section
      id="skills"
      badge="Technical Expertise"
      title="Engineering toolkit &amp; competencies"
      subtitle="Full-stack software engineering, applied artificial intelligence, and autonomous robotics."
    >
      {/* Stable, Perfectly-Aligned Category Filter Pills (Zero Wiggle / Jump) */}
      <motion.div
        className="mb-5 sm:mb-6 flex flex-wrap items-center gap-2 sm:gap-2.5"
        onMouseLeave={() => setHoveredFilter(null)}
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={viewport}
        variants={itemVariants}
      >
        {categories.map((cat) => {
          const isHovered = hoveredFilter === cat.id;
          const isActive = activeFilter === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleFilterChange(cat.id)}
              onMouseEnter={() => setHoveredFilter(cat.id)}
              onTouchStart={() => setHoveredFilter(cat.id)}
              onTouchEnd={() => setTimeout(() => setHoveredFilter(null), 400)}
              aria-label={`Filter skills by ${cat.label}`}
              className={`min-h-[44px] flex items-center justify-center rounded-full px-3.5 sm:px-4 py-2 text-xs font-medium transition-all duration-200 active:scale-95 ${
                isActive ? "filter-btn-active" : "filter-btn-idle"
              } ${isHovered ? "scale-[1.02]" : ""}`}
            >
              {cat.label}
            </button>
          );
        })}
      </motion.div>

      {/* 3D Glassmorphic Skill Cards Grid with Shimmer Transition */}
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
        {isTransitioning ? (
          <>
            <SkillCardSkeleton />
            <SkillCardSkeleton />
            <SkillCardSkeleton />
          </>
        ) : (
          filteredSkills.map(({ title, icon: Icon, items }, idx) => {
            const glowThemes = ["amber", "emerald", "cyan", "amber", "emerald", "cyan"];
            const currentGlow = glowThemes[idx % glowThemes.length];

            return (
              <motion.div
                key={title}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={viewport}
                variants={cardVariants}
                custom={{ delay: getStaggerDelay(idx, 3) }}
                className="w-full"
              >
                <GlassCard
                  tilt={true}
                  glowColor={currentGlow}
                  maxTilt={5}
                  className="group p-4 sm:p-6 md:p-7 transition-all duration-300 transform-style-3d cursor-default min-w-0 h-full flex flex-col justify-between"
                >
                  {/* Card Header with 3D Depth Layer */}
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="relative grid size-12 place-items-center rounded-2xl border border-white/20 bg-white/[0.06] text-marigold shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-md transition duration-300 group-hover:scale-105 group-hover:border-marigold/60 group-hover:text-marigold-bright">
                          <Icon size={22} className="transition-transform duration-200 group-hover:rotate-6" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-bone transition-colors group-hover:text-white">
                            {title}
                          </h3>
                          <span className="font-mono text-xs text-bone/50">
                            {items.length} key {items.length === 1 ? "skill" : "skills"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Skills Tags List with Subtle Hover Lift */}
                    <div className="mt-6 flex flex-wrap gap-2 transform-style-3d">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="glass-pill rounded-lg px-3 py-1.5 text-xs font-medium text-bone/85 transition-all duration-150 hover:-translate-y-0.5 hover:border-marigold/60 hover:bg-white/15 hover:text-white active:scale-95 active:bg-white/20 active:border-marigold/60 select-none"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })
        )}
      </div>
    </Section>
  );
}

export default memo(SkillsComponent);
