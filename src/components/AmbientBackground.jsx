import { useEffect, useRef, memo } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme } from "../context/ThemeContext";

function AmbientBackgroundComponent() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Well-budgeted particle pool for high refresh displays
    const isMobileDevice = width < 640 || (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches);
    const particleCount = reducedMotion ? 0 : isMobileDevice ? 12 : Math.min(Math.floor((width * height) / 38000), 28);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.35 + 0.1,
      speedX: (Math.random() - 0.5) * 0.1,
      speedY: (Math.random() - 0.5) * 0.1,
      z: Math.random() * 0.6 + 0.4,
    }));

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };

    const handleMouseMove = (e) => {
      if (e.pointerType === "touch") return; // Touch scrolling shouldn't activate canvas mouse spotlight
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    let isTabVisible = true;
    const handleVisibility = () => {
      isTabVisible = !document.hidden;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    let lastRenderTime = 0;
    const render = (now) => {
      animationFrameId = requestAnimationFrame(render);
      if (!isTabVisible || reducedMotion) return;

      // On mobile devices, cap ambient star canvas draws to ~30 FPS (32ms)
      // leaving full GPU fill-rate and frame budget for smooth 60 FPS page scrolling
      if (isMobileDevice && now - lastRenderTime < 32) return;
      lastRenderTime = now;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.085;
      mouse.y += (mouse.targetY - mouse.y) * 0.085;

      // Draw subtle cursor spotlight only if active
      if (mouse.x > -300 && mouse.y > -300 && mouse.active) {
        const glowRadius = 380;
        const radial = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          glowRadius
        );
        if (isLight) {
          radial.addColorStop(0, "rgba(255, 255, 255, 0.45)");
          radial.addColorStop(0.5, "rgba(240, 243, 242, 0.15)");
          radial.addColorStop(1, "rgba(245, 247, 245, 0)");
        } else {
          radial.addColorStop(0, "rgba(255, 255, 255, 0.04)");
          radial.addColorStop(0.5, "rgba(255, 255, 255, 0.01)");
          radial.addColorStop(1, "rgba(0, 0, 0, 0)");
        }

        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw floating micro-particles
      const offsetX = mouse.x > 0 ? (mouse.x - width / 2) * 0.02 : 0;
      const offsetY = mouse.y > 0 ? (mouse.y - height / 2) * 0.02 : 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const drawX = p.x + offsetX * p.z;
        const drawY = p.y + offsetY * p.z;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(40, 60, 50, ${p.alpha * 0.35})`
          : `rgba(233, 230, 220, ${p.alpha * 0.5})`;
        ctx.fill();
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reducedMotion, isLight]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Foundation Background (Smoothly Transitions between Themes) */}
      <div
        className={`absolute inset-0 transition-colors duration-500 ${
          isLight ? "bg-[#f4f6f5]" : "bg-[#070c0a]"
        }`}
      />

      {/* Subtle Liquid Mesh Matrix Grid */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isLight ? "opacity-[0.035]" : "opacity-[0.025]"
        }`}
        style={{
          backgroundImage: isLight
            ? `linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)`
            : `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

export default memo(AmbientBackgroundComponent);
