import { useState, memo } from "react";
import { ArrowDown, Download, MapPin, Award, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import Socials from "./Socials";
import DinoRunner from "./DinoRunner";
import LoadingButton from "./LoadingButton";
import LeetCodeIcon from "./LeetCodeIcon";
import { useToast } from "./Toast";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";
import { profile } from "../data";

function HeroComponent() {
  const [hoveredCta, setHoveredCta] = useState(null);
  const [downloadState, setDownloadState] = useState("idle");
  const { addToast } = useToast();
  const { reducedMotion, isMobile, viewport, containerVariants, itemVariants, cardVariants } = useResponsiveMotion();

  // 'Explore Projects' is the primary action by default across desktop, tablet, and mobile.
  // Hovering/focusing/touching 'resume' highlights the resume button as primary,
  // while hovering/focusing/touching 'projects' highlights projects.
  const isProjectsPrimary = hoveredCta === "resume" ? false : true;
  const isResumePrimary = hoveredCta === "resume";

  const handleDownloadResume = () => {
    if (downloadState !== "idle") return;
    setDownloadState("loading");
    addToast({
      message: "Packaging Tharun_Balaji_Resume.docx...",
      type: "info",
      duration: 2000,
    });

    setTimeout(() => {
      const link = document.createElement("a");
      link.href = profile.resume;
      link.download = "Tharun_Balaji_Resume.docx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadState("success");
      addToast({
        message: "Resume downloaded successfully!",
        type: "success",
        duration: 3000,
      });
      setTimeout(() => {
        setDownloadState("idle");
      }, 2500);
    }, 600);
  };

  return (
    <section id="top" className="relative mx-auto grid min-h-[auto] lg:min-h-[calc(100vh-4rem)] max-w-[1780px] xl:max-w-[1880px] 2xl:max-w-[1960px] w-full items-center gap-8 lg:gap-12 xl:gap-16 px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-10 sm:pb-16 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:grid-cols-2 overflow-hidden">
      {/* Left Column: Hero Content */}
      <motion.div
        className="z-10 flex flex-col items-start w-full min-w-0"
        initial={reducedMotion ? false : "hidden"}
        animate="visible"
        variants={containerVariants}
      >
        {/* Floating Natural Movement Availability Badge */}
        <motion.div variants={itemVariants} className="max-w-full">
          <div className="animate-float-slow hero-avail-badge mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 sm:px-3.5 py-1.5 text-xs font-medium text-emerald-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] backdrop-blur-md max-w-full">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="xs:hidden font-medium">Open to Software &amp; AI Roles</span>
            <span className="hidden xs:inline truncate font-medium">Open to Software &amp; AI Engineering Roles</span>
          </div>
        </motion.div>

        {/* 3D Holographic Portrait with Smooth Perspective Transitions */}
        <motion.div variants={itemVariants}>
          <div className="group relative mb-5 sm:mb-6 cursor-pointer transform-style-3d">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-amber-500/40 via-emerald-500/30 to-cyan-500/40 opacity-75 blur-md transition duration-500 group-hover:opacity-100 group-hover:scale-105" />
            <div className="relative size-24 sm:size-32 overflow-hidden rounded-full border-2 border-white/25 p-1 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-105">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="128"
                height="128"
                fetchpriority="high"
                decoding="async"
                className="h-full w-full rounded-full object-cover object-[52%_15%] transition duration-500 group-hover:scale-110"
              />
            </div>

            {/* Floating Location Badge with 3D Depth */}
            <div className="animate-float-medium hero-location-badge absolute -bottom-1 -right-2 flex items-center gap-1 rounded-full border border-white/20 bg-[#0e1713]/90 px-2.5 py-1 text-xs font-medium text-bone/85 shadow-lg backdrop-blur-md transition-transform duration-300">
              <MapPin size={11} className="text-marigold" />
              <span>Erode, TN</span>
            </div>
          </div>
        </motion.div>

        {/* Headline with Fluid Typography */}
        <motion.h1
          variants={itemVariants}
          className="font-display font-extrabold tracking-tight text-white text-fluid-h1 break-words select-none"
        >
          <span className="text-gradient-silver">{profile.name}</span>
        </motion.h1>

        {/* Dynamic Typewriter Role with Fluid Size */}
        <motion.div
          variants={itemVariants}
          className="mt-2.5 sm:mt-3.5 flex min-h-[3rem] xs:min-h-[2.5rem] sm:min-h-11 items-center"
        >
          <span className="font-display font-bold tracking-tight text-marigold text-fluid-role break-words">
            <Typewriter words={profile.roles} />
          </span>
        </motion.div>

        {/* Narrative Introduction */}
        <motion.p
          variants={itemVariants}
          className="mt-3.5 sm:mt-4 max-w-xl text-sm xs:text-[15px] sm:text-base md:text-lg leading-relaxed text-bone/80"
        >
          {profile.intro}
        </motion.p>

        {/* Touch-Friendly Responsive CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-6 sm:mt-8 flex flex-col xs:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 sm:gap-4"
          onMouseLeave={() => setHoveredCta(null)}
        >
          <a
            href="#projects"
            onMouseEnter={() => setHoveredCta("projects")}
            onTouchStart={() => setHoveredCta("projects")}
            onFocus={() => setHoveredCta("projects")}
            className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 active:scale-95 min-h-[48px] sm:min-h-[50px] ${
              isProjectsPrimary ? "glass-btn-primary" : "glass-btn-secondary"
            }`}
          >
            <span>Explore Projects</span>
            <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-1 group-active:translate-y-1" />
          </a>

          <LoadingButton
            onClick={handleDownloadResume}
            onMouseEnter={() => setHoveredCta("resume")}
            onTouchStart={() => setHoveredCta("resume")}
            onFocus={() => setHoveredCta("resume")}
            variant={isResumePrimary ? "primary" : "secondary"}
            isLoading={downloadState === "loading"}
            isSuccess={downloadState === "success"}
            loadingText="Packaging Document..."
            successText="Downloaded!"
            className="w-full sm:w-auto justify-center min-h-[48px] sm:min-h-[50px] px-6 sm:px-7 py-3.5 text-sm sm:text-base transition-all duration-200"
          >
            <Download size={16} className="transition-transform duration-200 group-hover:translate-y-1 group-active:translate-y-1" />
            <span>Download Resume</span>
          </LoadingButton>
        </motion.div>

        {/* Social Links Row */}
        <motion.div
          variants={itemVariants}
          className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-bone/50 shrink-0">Follow</span>
          <Socials />
        </motion.div>

        {/* Floating Natural Movement Highlights */}
        <motion.div
          variants={itemVariants}
          className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs text-bone/70"
        >
          <div className="animate-float-slow flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-md transition-all duration-300 hover:border-marigold/40 min-h-[38px]">
            <CheckCircle2 size={13} className="text-marigold shrink-0" />
            <span>8.89 CGPA</span>
          </div>
          {/* LeetCode Line-Styled Highlight Pill */}
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-float-medium flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-bone/90 backdrop-blur-md transition-all duration-300 hover:border-marigold/40 hover:text-white active:scale-95 min-h-[44px]"
          >
            <LeetCodeIcon size={14} className="text-marigold shrink-0" />
            <span className="font-semibold text-bone/90">600+ LeetCode</span>
          </a>
          <div className="animate-float-slow flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 min-h-[38px]">
            <Award size={13} className="text-cyan-400 shrink-0" />
            <span>ISRO Innovator Award</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Right Column: Interactive Offline Dinosaur Runner Arcade */}
      <motion.div
        className="relative w-full min-w-0"
        initial={reducedMotion ? false : "hidden"}
        animate="visible"
        variants={cardVariants}
        custom={{ delay: isMobile ? 0.12 : 0.2 }}
      >
        <DinoRunner />
      </motion.div>
    </section>
  );
}

export default memo(HeroComponent);
