import { memo } from "react";
import { motion } from "framer-motion";
import Socials from "./Socials";
import { profile } from "../data";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";

function FooterComponent() {
  const { reducedMotion, viewport, containerVariants, itemVariants } = useResponsiveMotion();

  return (
    <motion.footer
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewport}
      variants={containerVariants}
      className="relative mt-6 sm:mt-8 border-t border-white/10 bg-gradient-to-b from-white/[0.02] to-[#050807]/90 backdrop-blur-md contain-paint"
    >
      <div className="mx-auto max-w-[1780px] xl:max-w-[1880px] 2xl:max-w-[1960px] w-full px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-10 sm:pt-12 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))]">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          {/* Brand & Tagline */}
          <motion.div variants={itemVariants} className="text-center sm:text-left">
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1 font-display text-xl font-extrabold text-white transition hover:opacity-90 py-1"
            >
              <span>{profile.name}</span>
              <span className="text-marigold">.</span>
            </a>
            <p className="mt-1 text-xs text-bone/50 max-w-sm">
              Computer Science undergraduate building end-to-end software across AI, robotics and smart agriculture.
            </p>
          </motion.div>

          {/* Contact & Socials */}
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-2.5 sm:items-end">
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold uppercase tracking-wider text-bone/70 transition-colors duration-200 hover:text-marigold py-2"
              title="Go to Contact section"
            >
              Contact
            </a>
            <Socials />
          </motion.div>
        </div>

        {/* Bottom Credits & Copyright */}
        <motion.div variants={itemVariants} className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-bone/45 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}

export default memo(FooterComponent);
