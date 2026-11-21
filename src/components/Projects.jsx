import { useState, useEffect, useRef, memo } from "react";
import { createPortal } from "react-dom";
import { Check, ExternalLink, Github, Sparkles, ArrowUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { ProjectCardSkeleton } from "./Skeleton";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";
import { projects } from "../data";

// Interactive Mockup / Telemetry HUD for each project
const ProjectPreviewHUD = memo(function ProjectPreviewHUD({ project }) {
  if (project.title.includes("ThinAI360")) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0c1a14]/95 to-[#07100c]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-xs text-bone/60">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            AI Agriculture Core
          </span>
          <span className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-bone/80">
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
            <div className="text-xs text-bone/50">Soil Moisture</div>
            <div className="mt-1 text-sm font-bold text-emerald-300">68% (Optimal)</div>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
            <div className="text-xs text-bone/50">Crop Recommendation</div>
            <div className="mt-1 text-sm font-bold text-amber-300">Millets &amp; Pulses</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
          <span>Decision Confidence</span>
          <span className="font-bold">96.8%</span>
        </div>
      </div>
    );
  }

  if (project.title.includes("Rover")) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#1c140a]/95 to-[#0f0b06]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-xs text-bone/60">
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="size-2 rounded-full bg-amber-400 animate-pulse" />
            ROS 2 Navigation Stack
          </span>
          <span className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-bone/80">
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
            <div className="text-xs text-bone/50">Path Algorithm</div>
            <div className="mt-1 text-xs xs:text-sm font-bold text-amber-300 truncate">A* Search</div>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
            <div className="text-xs text-bone/50">Sensor Fusion</div>
            <div className="mt-1 text-xs xs:text-sm font-bold text-cyan-300 truncate">LiDAR + GPS + IMU</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
          <span>Obstacle Clearance</span>
          <span className="font-bold">1.4m Safe Margin</span>
        </div>
      </div>
    );
  }

  if (project.title.includes("Biosphere")) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0c181c]/95 to-[#070e10]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-xs text-bone/60">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <span className="size-2 rounded-full bg-cyan-400 animate-pulse" />
            IoT Livestock Telemetry
          </span>
          <span className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-bone/80">
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
            <div className="text-xs text-bone/50">Body Temp</div>
            <div className="mt-1 text-sm font-bold text-emerald-300">38.6°C Normal</div>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
            <div className="text-xs text-bone/50">Geofence Status</div>
            <div className="mt-1 text-sm font-bold text-cyan-300">Within Perimeter</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-cyan-500/10 px-3 py-2 text-xs text-cyan-300">
          <span>Behavioral Anomaly Index</span>
          <span className="font-bold">0.02 (Nominal)</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0e1713]/95 to-[#080d0a]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-xs text-bone/60">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          Smart Waste Fleet Engine
        </span>
        <span className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-bone/80">
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
          <div className="text-xs text-bone/50">Bin Fill Level</div>
          <div className="mt-1 text-sm font-bold text-amber-300">84% Capacity</div>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
          <div className="text-xs text-bone/50">Fleet Route Savings</div>
          <div className="mt-1 text-sm font-bold text-emerald-300">-28% Distance</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
        <span>Eco-Reward Credits</span>
        <span className="font-bold">+1,420 Points</span>
      </div>
    </div>
  );
});

function ProjectsComponent() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState("all");
  const [hoveredFilter, setHoveredFilter] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const triggeringButtonRef = useRef(null);
  const modalRef = useRef(null);
  const { reducedMotion, viewport, itemVariants, cardVariants, getStaggerDelay } = useResponsiveMotion();

  const handleFilter = (filterKey) => {
    if (filterKey === projectFilter) return;
    setIsRefreshing(true);
    setProjectFilter(filterKey);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 250);
  };

  const openModal = (project, event) => {
    triggeringButtonRef.current = event?.currentTarget || document.activeElement;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setTimeout(() => {
      triggeringButtonRef.current?.focus?.();
    }, 50);
  };

  const filteredProjects = projects.filter((p) => {
    if (projectFilter === "all") return true;
    if (projectFilter === "ai") return p.tag.toLowerCase().includes("smart") || p.tech.some(t => t.toLowerCase().includes("ml") || t.toLowerCase().includes("ai"));
    if (projectFilter === "robotics") return p.tag.toLowerCase().includes("robot") || p.tech.some(t => t.toLowerCase().includes("ros"));
    if (projectFilter === "iot") return p.tag.toLowerCase().includes("livestock") || p.tag.toLowerCase().includes("waste") || p.tech.some(t => t.toLowerCase().includes("iot"));
    return true;
  });

  // Modal keyboard trap and body scroll lock
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    // Auto-focus the close button for instant keyboard accessibility
    const timer = setTimeout(() => {
      const closeBtn = modalRef.current?.querySelector("button");
      closeBtn?.focus();
    }, 40);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [selectedProject]);

  return (
    <Section
      id="projects"
      badge="Portfolio"
      title="Featured engineering projects"
      subtitle="Intelligent systems spanning machine learning, autonomous robotics, IoT hardware, and full-stack software."
    >
      {/* Category Filter Pills */}
      <motion.div
        className="mb-5 sm:mb-6 flex flex-wrap items-center gap-2"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={viewport}
        variants={itemVariants}
        onMouseLeave={() => setHoveredFilter(null)}
      >
        {[
          { id: "all", label: "All Systems" },
          { id: "ai", label: "AI & Agriculture" },
          { id: "robotics", label: "Robotics" },
          { id: "iot", label: "IoT Telemetry" },
        ].map((cat) => {
          const isHovered = hoveredFilter === cat.id;
          const isActive = projectFilter === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleFilter(cat.id)}
              onMouseEnter={() => setHoveredFilter(cat.id)}
              onTouchStart={() => setHoveredFilter(cat.id)}
              onTouchEnd={() => setTimeout(() => setHoveredFilter(null), 400)}
              aria-label={`Filter projects by ${cat.label}`}
              className={`min-h-[44px] flex items-center justify-center rounded-full px-3.5 sm:px-4 py-2 text-xs font-medium transition-all duration-200 active:scale-95 ${
                isActive ? "filter-btn-active" : "filter-btn-idle"
              } ${isHovered ? "scale-[1.02]" : ""}`}
            >
              {cat.label}
            </button>
          );
        })}
      </motion.div>

      {/* Shimmer Skeleton or Rendered Project Cards */}
      <div className="space-y-8">
        {isRefreshing ? (
          <>
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </>
        ) : filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="text-sm font-semibold text-bone">No matching projects found in this domain.</p>
            <button
              type="button"
              onClick={() => handleFilter("all")}
              className="glass-btn-secondary mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredProjects.map((project, idx) => {
            const glowColor = idx % 2 === 0 ? "amber" : "emerald";

            return (
              <motion.div
                key={project.title}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={viewport}
                variants={cardVariants}
                custom={{ delay: getStaggerDelay(idx, 1) }}
                className="w-full"
              >
                <GlassCard
                  tilt={true}
                  glowColor={glowColor}
                  maxTilt={5}
                  className="p-4 sm:p-7 lg:p-10 transition-all duration-300 transform-style-3d group cursor-default min-w-0"
                >
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-12 items-center w-full min-w-0">
                    {/* Left Column (Spans 7 cols): Narrative & Features */}
                    <div className="w-full min-w-0 lg:col-span-7 flex flex-col justify-between">
                      <div>
                        {/* Tag badge */}
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300 transition hover:bg-emerald-500/20">
                          <Sparkles size={11} />
                          {project.tag}
                        </div>

                        {/* Title */}
                        <h3 className="mt-3.5 font-display text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:text-amber-100 break-words">
                          {project.title}
                        </h3>

                        {/* Description */}
                        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg leading-relaxed text-bone/80">
                          {project.description}
                        </p>

                        {/* Features checklist */}
                        <div className="mt-5 sm:mt-6">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">
                            Key Capabilities &amp; Architecture
                          </h4>
                          <ul className="mt-3 grid gap-2.5 sm:gap-3 sm:grid-cols-2">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2.5 text-sm sm:text-base text-bone/85 transition hover:text-white leading-snug"
                              >
                                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-marigold/15 text-marigold mt-0.5 transition group-hover:scale-105">
                                  <Check size={12} strokeWidth={3} />
                                </span>
                                <span className="break-words">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Tech stack & CTAs */}
                      <div className="mt-6 sm:mt-8 border-t border-white/10 pt-5 sm:pt-6">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-xs font-semibold text-bone/50 mr-1 sm:mr-2">Tech:</span>
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-sage-bright backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-emerald-400/50 hover:text-white"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-4">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-4 sm:px-5 py-2.5 text-xs font-semibold transition-transform duration-150 active:scale-95"
                            >
                              <Github size={14} />
                              <span>Source Code</span>
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-4 sm:px-5 py-2.5 text-xs font-semibold transition-transform duration-150 active:scale-95"
                            >
                              <ExternalLink size={14} />
                              <span>Live Demo</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={(e) => openModal(project, e)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-marigold hover:underline underline-offset-4 py-2 min-h-[44px] transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-md px-1"
                          >
                            <span>Inspect Architecture</span>
                            <ArrowUpRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right Column (Spans 5 cols): Interactive Telemetry Preview with 3D Depth */}
                    <div className="w-full min-w-0 lg:col-span-5 transform-style-3d transition-transform duration-300 group-hover:scale-[1.01]">
                      <ProjectPreviewHUD project={project} />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Smooth Perspective Project Deep Dive Modal */}
      {selectedProject && typeof document !== "undefined" && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] pl-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))] backdrop-blur-xl bg-black/80 animate-fade"
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            className="glass-panel-elevated relative max-h-[88vh] max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl sm:rounded-3xl p-4 sm:p-8 animate-scale-in min-w-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div className="min-w-0">
                <span className="font-mono text-xs font-semibold uppercase text-emerald-400">
                  {selectedProject.tag}
                </span>
                <h3 id="modal-project-title" className="font-display text-xl sm:text-2xl font-bold text-white break-words">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close specification dialog"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-bone/80 transition hover:bg-white/15 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">Overview</h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-bone/85">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">Core Features</h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-bone/80">
                      <span className="size-1.5 rounded-full bg-marigold mt-1.5 shrink-0" />
                      <span className="break-words">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">Technologies</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 font-mono text-xs text-sage-bright">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <ProjectPreviewHUD project={selectedProject} />
            </div>

            {/* Modal Footer */}
            <div className="mt-6 sm:mt-8 flex items-center justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={closeModal}
                className="glass-btn-secondary w-full sm:w-auto justify-center rounded-full px-5 py-2.5 text-xs font-semibold min-h-[44px] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                Close Specification
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </Section>
  );
}

export default memo(ProjectsComponent);
