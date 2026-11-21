import { useRef, useEffect, memo } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

function GlassCardComponent({
  children,
  className = "",
  tilt = true,
  elevated = false,
  glowColor = "amber", // 'amber' | 'emerald' | 'cyan' | 'none'
  maxTilt = 6,         // Subtle, premium tilt angle in degrees
  overflowVisible = false,
  onClick,
  ...props
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const rafId = useRef(null);
  const isHovered = useRef(false);
  const reducedMotion = useReducedMotion();

  // Glow color classes mapping (applied as static classes, no React re-render needed)
  const glowBorderClass =
    glowColor === "amber"
      ? "hover:border-amber-400/40 hover:shadow-[0_20px_50px_-10px_rgba(240,166,58,0.25)]"
      : glowColor === "emerald"
      ? "hover:border-emerald-400/40 hover:shadow-[0_20px_50px_-10px_rgba(52,211,153,0.25)]"
      : glowColor === "cyan"
      ? "hover:border-cyan-400/40 hover:shadow-[0_20px_50px_-10px_rgba(56,189,248,0.25)]"
      : "";

  const baseGlassClass = elevated ? "glass-panel-elevated" : "glass-panel";

  useEffect(() => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !tilt || reducedMotion) return;

    // Check pointer hover support
    if (window.matchMedia("(hover: none)").matches) return;

    let targetRotX = 0;
    let targetRotY = 0;
    let glareX = 50;
    let glareY = 50;

    const applyTransform = () => {
      rafId.current = null;
      if (!isHovered.current || !card) return;

      card.style.transform = `perspective(1200px) rotateX(${targetRotX.toFixed(2)}deg) rotateY(${targetRotY.toFixed(2)}deg) translateZ(8px) scale3d(1.01, 1.01, 1.01)`;

      if (glare) {
        glare.style.opacity = "0.18";
        glare.style.background = `radial-gradient(circle 280px at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255,255,255,0.7), transparent 70%)`;
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return; // Skip on touch to allow buttery native scroll

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      targetRotX = ((y - centerY) / centerY) * -maxTilt;
      targetRotY = ((x - centerX) / centerX) * maxTilt;

      glareX = (x / rect.width) * 100;
      glareY = (y / rect.height) * 100;

      if (!rafId.current) {
        rafId.current = requestAnimationFrame(applyTransform);
      }
    };

    const onPointerEnter = (e) => {
      if (e.pointerType === "touch") return;
      isHovered.current = true;
      card.style.transition = "transform 0.12s ease-out";
      if (glare) glare.style.transition = "opacity 0.25s ease-out";
    };

    const onPointerLeave = () => {
      isHovered.current = false;
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
      card.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)";
      if (glare) {
        glare.style.transition = "opacity 0.4s ease-out";
        glare.style.opacity = "0";
      }
    };

    card.addEventListener("pointermove", onPointerMove, { passive: true });
    card.addEventListener("pointerenter", onPointerEnter, { passive: true });
    card.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      card.removeEventListener("pointermove", onPointerMove);
      card.removeEventListener("pointerenter", onPointerEnter);
      card.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [tilt, reducedMotion, maxTilt]);

  const isClickable = Boolean(onClick);

  const handleKeyDown = (e) => {
    if (isClickable && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick?.(e);
    }
    if (props.onKeyDown) {
      props.onKeyDown(e);
    }
  };

  const interactiveClasses = isClickable
    ? "cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    : "";

  const overflowClass = overflowVisible ? "overflow-visible" : "overflow-hidden";
  const transformClass = tilt ? "transform-style-3d will-change-transform" : "";

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={isClickable && !props.role ? "button" : props.role}
      tabIndex={isClickable && props.tabIndex === undefined ? 0 : props.tabIndex}
      className={`relative rounded-2xl transition-all duration-300 ${transformClass} ${overflowClass} ${baseGlassClass} ${glowBorderClass} ${interactiveClasses} ${className}`}
      {...props}
    >
      {/* Specular glare overlay for realistic liquid glass refraction */}
      {tilt && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-0 mix-blend-overlay will-change-transform overflow-hidden"
          aria-hidden="true"
        />
      )}

      {/* Subtle top edge specular reflection line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
        aria-hidden="true"
      />

      {/* Content wrapper with 3D preservation */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default memo(GlassCardComponent);
