import { useEffect, useRef, memo } from "react";
import { User, Sparkles, Globe2, Heart, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { profile } from "../data";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";

function AnimatedStatComponent({ value, label, glow }) {
  const [containerRef, inView] = useInView({ threshold: 0.05, triggerOnce: false });
  const textRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.textContent = value;
      return;
    }

    if (!inView) {
      return;
    }

    const numericPart = parseFloat(value);
    const suffix = value.replace(/[0-9.]/g, "");

    if (isNaN(numericPart)) {
      el.textContent = value;
      return;
    }

    let start = 0;
    const duration = 1100; // ms
    const startTime = performance.now();
    const isFloat = value.includes(".");
    let rafId;

    const animateNumber = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = start + (numericPart - start) * ease;

      if (el) {
        el.textContent = isFloat ? current.toFixed(2) + suffix : Math.floor(current) + suffix;
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(animateNumber);
      } else if (el) {
        el.textContent = value;
      }
    };

    rafId = requestAnimationFrame(animateNumber);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, value, reducedMotion]);

  return (
    <div ref={containerRef} className="h-full">
      <GlassCard
        tilt={true}
        glowColor={glow}
        className="p-3.5 sm:p-5 md:p-6 text-center transition-all duration-300 h-full flex flex-col justify-between min-w-0 group min-h-[116px] sm:min-h-[130px] active:scale-[0.98]"
      >
        <div
          ref={textRef}
          className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight truncate text-gradient-gold text-center"
        >
          {value}
        </div>
        <div className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-medium text-bone/70 text-center">
          {label}
        </div>
      </GlassCard>
    </div>
  );
}

const AnimatedStat = memo(AnimatedStatComponent);

function AboutComponent() {
  const { reducedMotion, viewport, cardVariants, itemVariants, getStaggerDelay } = useResponsiveMotion();

  return (
    <Section
      id="about"
      badge="About Me"
      title="Building software that solves real problems"
      subtitle="Computer Science engineer bridging intelligent algorithms with impactful hardware and web systems."
    >
      {/* Bento Grid */}
      <div className="grid gap-6 lg:grid-cols-12 w-full">
        {/* Narrative Glass Card (Spans 7 cols) */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-between min-w-0"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          whileHover={reducedMotion ? {} : { y: -4, transition: { duration: 0.25 } }}
        >
          <GlassCard
            tilt={true}
            glowColor="emerald"
            maxTilt={5}
            className="p-4 sm:p-7 md:p-9 h-full flex flex-col justify-between min-w-0 transition-all duration-300 group"
          >
            <div>
              <motion.div
                variants={itemVariants}
                className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-marigold shadow-inner transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:border-marigold/40">
                    <User size={18} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-bone truncate transition-colors duration-200 group-hover:text-white">Engineering Narrative</h3>
                    <p className="text-xs text-bone/50 truncate">Background &amp; Philosophy</p>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full border border-marigold/30 bg-marigold/10 px-3 py-1 font-mono text-xs text-marigold shrink-0 shadow-[0_0_12px_rgba(240,166,58,0.15)] transition-all duration-300 hover:border-marigold/60 hover:bg-marigold/20">
                  <span className="size-1.5 rounded-full bg-marigold animate-pulse mr-1.5" />
                  NEC CSE
                </span>
              </motion.div>

              <div className="space-y-4 text-sm sm:text-base md:text-lg leading-relaxed text-bone/80">
                {profile.summary.map((para, i) => (
                  <motion.p
                    key={i}
                    variants={itemVariants}
                    custom={{ delay: 0.08 + i * 0.07 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </div>

            <motion.div
              variants={itemVariants}
              custom={{ delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4 text-xs text-bone/60 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/30 hover:bg-white/[0.05]"
            >
              <span className="font-semibold text-bone flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Engineering Principles:
              </span>
              {["Clean Architecture", "Robust Problem Solving", "Real-world Reliability"].map((principle, idx) => (
                <motion.span
                  key={principle}
                  variants={itemVariants}
                  custom={{ delay: 0.26 + idx * 0.05 }}
                  whileHover={reducedMotion ? {} : { scale: 1.05, y: -1 }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-sage transition-all duration-200 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 cursor-default shadow-sm"
                >
                  <span className="size-1 rounded-full bg-emerald-400/80" />
                  {principle}
                </motion.span>
              ))}
            </motion.div>
          </GlassCard>
        </motion.div>

        {/* Profile Card & 3D Tilt Frame (Spans 5 cols) */}
        <motion.div
          className="lg:col-span-5 transform-style-3d min-w-0"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          custom={{ delay: 0.08 }}
          whileHover={reducedMotion ? {} : { y: -4, transition: { duration: 0.25 } }}
        >
          <GlassCard
            tilt={true}
            glowColor="amber"
            maxTilt={7}
            className="p-5 sm:p-8 transform-style-3d group cursor-pointer min-w-0 h-full transition-all duration-300"
          >
            <div className="flex h-full flex-col items-center justify-center text-center">
              <motion.div
                variants={itemVariants}
                custom={{ delay: 0.12 }}
                className="relative mb-5 transform-style-3d"
              >
                <div className="absolute -inset-2.5 rounded-2xl bg-gradient-to-tr from-marigold/35 via-emerald-500/20 to-cyan-500/15 blur-lg opacity-60 transition duration-500 group-hover:opacity-100 group-hover:scale-105 animate-pulse-goal" />
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  width="240"
                  height="300"
                  loading="lazy"
                  decoding="async"
                  className="relative aspect-[4/5] w-36 xs:w-44 sm:w-52 md:w-56 lg:w-60 rounded-2xl border border-white/20 object-cover object-[52%_15%] shadow-2xl transition duration-500 ease-out group-hover:scale-105 group-hover:shadow-[0_20px_45px_rgba(240,166,58,0.25)] mx-auto"
                />
              </motion.div>

              <motion.h4
                variants={itemVariants}
                custom={{ delay: 0.18 }}
                className="font-display text-xl sm:text-2xl font-bold text-white transition duration-200 group-hover:text-marigold max-w-full"
              >
                {profile.name}
              </motion.h4>
              <motion.p
                variants={itemVariants}
                custom={{ delay: 0.24 }}
                className="mt-1 font-mono text-xs text-marigold leading-tight text-center max-w-full"
              >
                B.E. Computer Science &amp; Engineering
              </motion.p>
              <motion.p
                variants={itemVariants}
                custom={{ delay: 0.3 }}
                className="mt-1.5 flex items-center justify-center gap-1 text-xs sm:text-sm text-bone/60 max-w-full transition-colors group-hover:text-bone/80"
              >
                <MapPin size={12} className="text-marigold/80 shrink-0" />
                <span>{profile.location}</span>
              </motion.p>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* 4 Key Stat Glass Tiles with Scroll-Triggered Zero-Rerender Counters */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4 w-full">
        {profile.stats.map(([value, label], index) => {
          const isLeetCode = label.toLowerCase().includes("leetcode");
          const colors = ["amber", "emerald", "cyan", "amber"];
          const glow = isLeetCode ? "amber" : colors[index % colors.length];

          return (
            <motion.div
              key={label}
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={viewport}
              variants={cardVariants}
              custom={{ delay: getStaggerDelay(index, 4) }}
              className="h-full"
            >
              <AnimatedStat
                value={value}
                label={label}
                glow={glow}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Bento Bottom Row: Interests, Languages, Hobbies */}
      <div className="mt-6 grid gap-4 sm:gap-6 sm:grid-cols-3 w-full">
        {/* Interests */}
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          custom={{ delay: getStaggerDelay(0, 3) }}
          className="min-w-0"
        >
          <GlassCard tilt={true} glowColor="amber" className="p-4 sm:p-6 transition-all duration-300 min-w-0 h-full">
            <div className="flex items-center gap-2 text-marigold">
              <Sparkles size={18} />
              <h3 className="font-display text-base font-bold text-bone">Interests</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((item) => (
                <li
                  key={item}
                  className="glass-pill rounded-lg px-2.5 sm:px-3 py-1 text-xs font-medium text-bone/85 transition-all duration-150 hover:-translate-y-0.5 hover:border-marigold/40 hover:text-white active:scale-95 active:bg-white/20 select-none"
                >
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          custom={{ delay: getStaggerDelay(1, 3) }}
          className="min-w-0"
        >
          <GlassCard tilt={true} glowColor="emerald" className="p-4 sm:p-6 transition-all duration-300 min-w-0 h-full">
            <div className="flex items-center gap-2 text-emerald-400">
              <Globe2 size={18} />
              <h3 className="font-display text-base font-bold text-bone">Languages</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.languages.map((item) => (
                <li
                  key={item}
                  className="glass-pill rounded-lg px-2.5 sm:px-3 py-1 text-xs font-medium text-bone/85 transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:text-white active:scale-95 active:bg-white/20 select-none"
                >
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Away from the screen */}
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          custom={{ delay: getStaggerDelay(2, 3) }}
          className="min-w-0"
        >
          <GlassCard tilt={true} glowColor="cyan" className="p-4 sm:p-6 transition-all duration-300 min-w-0 h-full">
            <div className="flex items-center gap-2 text-cyan-400">
              <Heart size={18} />
              <h3 className="font-display text-base font-bold text-bone">Away from the screen</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.hobbies.map((item) => (
                <li
                  key={item}
                  className="glass-pill rounded-lg px-2.5 sm:px-3 py-1 text-xs font-medium text-bone/85 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white active:scale-95 active:bg-white/20 select-none"
                >
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}

export default memo(AboutComponent);
