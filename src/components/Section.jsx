import { memo } from "react";
import { motion } from "framer-motion";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";

function SectionComponent({ id, title, subtitle, badge, children, className = "" }) {
  const { reducedMotion, viewport, containerVariants, itemVariants } = useResponsiveMotion();

  return (
    <motion.section
      id={id}
      className={`relative mx-auto w-full max-w-[1780px] xl:max-w-[1880px] 2xl:max-w-[1960px] px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-8 xs:py-10 sm:py-14 md:py-16 scroll-mt-20 sm:scroll-mt-24 section-contain overflow-hidden ${className}`}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewport}
      variants={containerVariants}
    >
      {/* Section Header with Staggered Scroll Reveal */}
      <div className="mb-6 sm:mb-8">
        {badge && (
          <motion.div variants={itemVariants} className="mb-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-sage shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-sage-bright animate-pulse" />
              {badge}
            </div>
          </motion.div>
        )}
        <motion.h2
          variants={itemVariants}
          className="font-display font-extrabold tracking-tight text-white text-fluid-h2 break-words"
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            variants={itemVariants}
            className="mt-2 max-w-2xl text-sm sm:text-base text-bone/70"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Section Body */}
      <div className="w-full">
        {children}
      </div>
    </motion.section>
  );
}

export default memo(SectionComponent);
