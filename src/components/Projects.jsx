import { useState, useEffect, useRef, memo } from "react";
import { createPortal } from "react-dom";
import { Check, ExternalLink, Github, Sparkles, ArrowRight, X, Sprout, Bot, HeartPulse, Recycle, Cpu } from "lucide-react";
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
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs text-bone/60">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="size-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
            AI Agriculture Core
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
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
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
          <span>Decision Confidence</span>
          <span className="shrink-0 font-bold">96.8%</span>
        </div>
      </div>
    );
  }

  if (project.title.includes("Rover")) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#1c140a]/95 to-[#0f0b06]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs text-bone/60">
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="size-2 shrink-0 rounded-full bg-amber-400 animate-pulse" />
            ROS 2 Navigation Stack
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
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
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
          <span>Obstacle Clearance</span>
          <span className="shrink-0 font-bold">1.4m Safe Margin</span>
        </div>
      </div>
    );
  }

  if (project.title.includes("BioSense")) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0c181c]/95 to-[#070e10]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs text-bone/60">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <span className="size-2 shrink-0 rounded-full bg-cyan-400 animate-pulse" />
            IoT Livestock Telemetry
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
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
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-cyan-500/10 px-3 py-2 text-xs text-cyan-300">
          <span>Behavioral Anomaly Index</span>
          <span className="shrink-0 font-bold">0.02 (Nominal)</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0e1713]/95 to-[#080d0a]/95 p-4 font-mono text-xs shadow-inner backdrop-blur-md transition-colors duration-200">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs text-bone/60">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="size-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
          Smart Waste Fleet Engine
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-bone/60">System Preview</span>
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
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
        <span>Eco-Reward Credits</span>
        <span className="shrink-0 font-bold">+1,420 Points</span>
      </div>
    </div>
  );
});

// Helper mapping each project domain to a distinct icon
const getProjectIcon = (title = "") => {
  if (title.includes("ThinAI360")) return Sprout;
  if (title.includes("Rover")) return Bot;
  if (title.includes("BioSense")) return HeartPulse;
  if (title.includes("Zero Waste")) return Recycle;
  return Cpu;
};

// Interactive "More Info ->" pill button: neutral glass at rest, Hero amber liquid-glass when cursor is near/hovering
const MoreInfoButton = memo(function MoreInfoButton({ project, onOpen, reducedMotion }) {
  const btnRef = useRef(null);
  const labelRef = useRef(null);
  const glowRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    const label = labelRef.current;
    const glow = glowRef.current;
    if (!btn || reducedMotion) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const PROXIMITY_RADIUS = 28;
    let nx = 0;
    let ny = 0;
    let px = 50;
    let py = 50;
    let active = false;

    const applySlide = () => {
      rafRef.current = null;
      if (!active) {
        btn.classList.remove("is-near");
        btn.style.transform = "translate3d(0px, 0px, 0)";
        if (label) label.style.transform = "translate3d(0px, 0px, 0)";
        if (glow) glow.style.opacity = "0";
        return;
      }

      btn.classList.add("is-near");
      btn.style.transform = `translate3d(${(nx * 5).toFixed(2)}px, ${(ny * 3).toFixed(2)}px, 0)`;
      if (label) {
        label.style.transform = `translate3d(${(nx * 4).toFixed(2)}px, ${(ny * 1.5).toFixed(2)}px, 0)`;
      }
      if (glow) {
        glow.style.opacity = "1";
        glow.style.background = `radial-gradient(circle 64px at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255, 255, 255, 0.42), transparent 72%)`;
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      const rect = btn.getBoundingClientRect();
      // Compute distance from button bounding box so button activates smoothly just as cursor nears it
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const distance = Math.hypot(dx, dy);

      if (distance <= PROXIMITY_RADIUS) {
        active = true;
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        nx = Math.max(-1, Math.min(1, (relX - rect.width / 2) / (rect.width / 2)));
        ny = Math.max(-1, Math.min(1, (relY - rect.height / 2) / (rect.height / 2)));
        px = Math.max(0, Math.min(100, (relX / rect.width) * 100));
        py = Math.max(0, Math.min(100, (relY / rect.height) * 100));
        if (!rafRef.current) rafRef.current = requestAnimationFrame(applySlide);
      } else if (active) {
        active = false;
        if (!rafRef.current) rafRef.current = requestAnimationFrame(applySlide);
      }
    };

    const onWindowLeave = () => {
      if (!active) return;
      active = false;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      applySlide();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onWindowLeave, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onWindowLeave);
    };
  }, [reducedMotion]);

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={(e) => onOpen(project, e)}
      aria-label={`More info about ${project.title}`}
      className="more-info-btn group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full px-4 py-2.5 text-xs font-semibold transition-[transform,background,border-color,color,box-shadow] duration-200 ease-out active:scale-95 min-h-[45px] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
    >
      {/* Subtle specular white highlight following cursor when near/hovered */}
      <span
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
      />
      {/* Diagonal glass sheen sweep when near, hovered, or tapped */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full group-[.is-near]/btn:translate-x-full group-active/btn:translate-x-full"
      />
      {/* Sliding label + arrow */}
      <span
        ref={labelRef}
        className="relative z-10 inline-flex items-center gap-1.5 transition-transform duration-200 ease-out will-change-transform"
      >
        <span>More Info</span>
        <ArrowRight
          size={14}
          className="transition-transform duration-200 ease-out group-hover/btn:translate-x-1 group-[.is-near]/btn:translate-x-1"
        />
      </span>
    </button>
  );
});

function ProjectsComponent() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState("all");
  const [hoveredFilter, setHoveredFilter] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const triggeringButtonRef = useRef(null);
  const modalRef = useRef(null);
  const modalGlareRef = useRef(null);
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

  // Cursor-reactive sliding parallax & specular shimmer inside project modal
  useEffect(() => {
    const modal = modalRef.current;
    const glare = modalGlareRef.current;
    if (!selectedProject || !modal || reducedMotion) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let rafId = null;
    let nx = 0;
    let ny = 0;
    let px = 50;
    let py = 50;

    const layers = Array.from(modal.querySelectorAll("[data-slide-depth]"));

    const updatePositions = () => {
      rafId = null;
      layers.forEach((el) => {
        const depth = Number(el.dataset.slideDepth) || 8;
        const tx = (nx * depth).toFixed(2);
        const ty = (ny * (depth * 0.55)).toFixed(2);
        if (el.dataset.slideTilt === "true") {
          const rx = (-ny * 3.5).toFixed(2);
          const ry = (nx * 3.5).toFixed(2);
          el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`;
        } else {
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        }
      });

      if (glare) {
        glare.style.opacity = "1";
        glare.style.background = `radial-gradient(circle 360px at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(240, 166, 58, 0.14), rgba(52, 211, 153, 0.08) 45%, transparent 72%)`;
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      const rect = modal.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      nx = Math.max(-1, Math.min(1, (relX - rect.width / 2) / (rect.width / 2)));
      ny = Math.max(-1, Math.min(1, (relY - rect.height / 2) / (rect.height / 2)));
      px = (relX / rect.width) * 100;
      py = (relY / rect.height) * 100;

      if (!rafId) {
        rafId = requestAnimationFrame(updatePositions);
      }
    };

    const onPointerLeave = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      layers.forEach((el) => {
        el.style.transform = "translate3d(0px, 0px, 0px)";
      });
      if (glare) {
        glare.style.opacity = "0";
      }
    };

    modal.addEventListener("pointermove", onPointerMove, { passive: true });
    modal.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      modal.removeEventListener("pointermove", onPointerMove);
      modal.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [selectedProject, reducedMotion]);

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
              className={`min-h-[44px] flex items-center justify-center rounded-full px-3.5 sm:px-4 py-2 text-xs font-medium transition-all duration-200 active:scale-95 ${isActive ? "filter-btn-active" : "filter-btn-idle"
                } ${isHovered ? "scale-[1.02]" : ""}`}
            >
              {cat.label}
            </button>
          );
        })}
      </motion.div>

      {/* Shimmer Skeleton or Balanced 2x2 Compact Project Cards Grid */}
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 w-full">
        {isRefreshing ? (
          <>
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </>
        ) : filteredProjects.length === 0 ? (
          <div className="glass-panel col-span-full rounded-3xl p-10 sm:p-12 text-center">
            <p className="text-sm font-semibold text-bone">No matching projects found in this domain.</p>
            <button
              type="button"
              onClick={() => handleFilter("all")}
              className="glass-btn-secondary mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold min-h-[44px]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredProjects.map((project, idx) => {
            const glowThemes = ["emerald", "amber", "cyan", "emerald"];
            const glowColor = glowThemes[idx % glowThemes.length];
            const ProjectIcon = getProjectIcon(project.title);

            return (
              <motion.div
                key={project.title}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={viewport}
                variants={cardVariants}
                custom={{ delay: getStaggerDelay(idx, 2) }}
                className="w-full"
              >
                <GlassCard
                  tilt={true}
                  glowColor={glowColor}
                  maxTilt={5}
                  className="group p-4 sm:p-6 md:p-7 transition-all duration-300 transform-style-3d cursor-default min-w-0 h-full flex flex-col justify-between"
                >
                  <div>
                    {/* Compact Card Header matching Skills cards */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="relative grid size-12 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/[0.06] text-marigold shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-md transition duration-300 group-hover:scale-105 group-hover:border-marigold/60 group-hover:text-marigold-bright">
                          <ProjectIcon size={22} className="transition-transform duration-200 group-hover:rotate-6" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg font-bold text-bone transition-colors group-hover:text-white leading-snug break-words">
                            {project.title}
                          </h3>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                            <Sparkles size={10} className="shrink-0" />
                            <span className="truncate">{project.tag}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Concise 2-line Summary */}
                    <p className="mt-4 text-xs sm:text-sm leading-relaxed text-bone/75 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Compact Tech Stack Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5 transform-style-3d">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="glass-pill rounded-lg px-2.5 py-1 font-mono text-xs font-medium text-bone/85 transition-all duration-150 hover:-translate-y-0.5 hover:border-marigold/60 hover:bg-white/15 hover:text-white select-none"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer with "More Info ->" Button */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <span className="font-mono text-xs text-bone/50">
                      {project.features.length} key features
                    </span>

                    <MoreInfoButton
                      project={project}
                      onOpen={openModal}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                </GlassCard>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Smooth Perspective Project Full Details Modal */}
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
            className="glass-panel-elevated relative flex flex-col max-h-[90vh] max-h-[90dvh] sm:max-h-[92dvh] w-full max-w-2xl overflow-hidden rounded-2xl sm:rounded-3xl animate-scale-in min-w-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cursor-reactive sliding liquid light sweep */}
            <div
              ref={modalGlareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
            />

            {/* Fixed Top Header */}
            <div
              key={`${selectedProject.title}-header`}
              data-slide-depth="5"
              className="relative z-20 shrink-0 flex items-start justify-between gap-3 border-b border-white/10 px-4 pt-4 pb-3 sm:px-7 sm:pt-5 sm:pb-3.5 transition-transform duration-200 ease-out will-change-transform"
            >
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-emerald-400">
                  <Sparkles size={11} />
                  {selectedProject.tag}
                </span>
                <h3 id="modal-project-title" className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-white break-words">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project details dialog"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-bone/80 transition hover:bg-white/15 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body (Hidden scrollbar, clean padding, never clips footer) */}
            <div
              key={selectedProject.title}
              className="relative z-20 flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar overscroll-contain px-4 py-3.5 sm:px-7 sm:py-4"
            >
              {/* Modal Body with Sequential Slide-In + Cursor-Reactive Parallax Layers */}
              <div className="space-y-3.5">
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.32, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    data-slide-depth="7"
                    className="transition-transform duration-200 ease-out will-change-transform"
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">Overview</h4>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-bone/85">
                      {selectedProject.description}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.34, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    data-slide-depth="10"
                    className="transition-transform duration-200 ease-out will-change-transform"
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">
                      Key Capabilities &amp; Architecture
                    </h4>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {selectedProject.features.map((f) => (
                        <li
                          key={f}
                          className="group/feat flex items-start gap-2.5 text-xs sm:text-sm text-bone/85 leading-snug transition-transform duration-200 hover:translate-x-1.5"
                        >
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-marigold/15 text-marigold mt-0.5 transition-transform duration-200 group-hover/feat:scale-110">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span className="break-words">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.36, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    data-slide-depth="8"
                    className="transition-transform duration-200 ease-out will-change-transform"
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50">Technologies</h4>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 font-mono text-xs text-sage-bright transition-all duration-150 hover:-translate-y-0.5 hover:scale-105 hover:border-emerald-400/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    data-slide-depth="14"
                    data-slide-tilt="true"
                    className="transition-transform duration-200 ease-out will-change-transform"
                  >
                    <ProjectPreviewHUD project={selectedProject} />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Anchored Modal Footer (Never clipped or pressed against rounded corner) */}
            <div className="relative z-20 shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-7 sm:py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-4 py-2 text-xs font-semibold transition-transform duration-150 active:scale-95"
                  >
                    <Github size={14} />
                    <span>Source Code</span>
                  </a>
                )}
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-4 py-2 text-xs font-semibold transition-transform duration-150 active:scale-95"
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="glass-btn-secondary w-full sm:w-auto justify-center rounded-full px-5 py-2.5 text-xs font-semibold min-h-[44px] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold ml-auto"
              >
                Close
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
