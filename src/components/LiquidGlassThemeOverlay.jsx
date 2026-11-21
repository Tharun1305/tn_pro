import { useEffect, useRef, memo } from "react";
import { useTheme } from "../context/ThemeContext";

/**
 * Premium iOS-inspired Liquid Glass Theme Transition Wave
 * Renders a high-performance, GPU-accelerated optical liquid-glass shockwave
 * that sweeps across the screen in perfect synchronization with the circular theme reveal.
 */
function LiquidGlassThemeOverlayComponent() {
  const { transitionData, onTransitionComplete } = useTheme();
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    if (!transitionData) return;

    const { x, y, endRadius, toTheme } = transitionData;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isToDark = toTheme === "dark";
    const isBackward = isToDark; // Dark -> Light is forward (expanding); Light -> Dark is backward (contracting)
    const duration = 720; // 720ms duration matching the view-transition clipPath
    const startTime = performance.now();

    // Generate 24 micro-particle liquid sparkles riding the wave
    const sparkles = Array.from({ length: 24 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.2;
      return {
        angle,
        speedMult: Math.random() * 0.15 + 0.95,
        radiusOffset: (Math.random() - 0.5) * 12,
        size: Math.random() * 2 + 1.2,
        twinklePhase: Math.random() * Math.PI * 2,
      };
    });

    // Apple fluid spring deceleration curve: 1 - (1 - t)^4
    const easeOutFluid = (t) => 1 - Math.pow(1 - t, 4);

    const render = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutFluid(progress);

      // In forward mode: r expands from 0 to endRadius
      // In backward mode: r contracts backward from endRadius down to 0
      const r = isBackward
        ? Math.max(0, (1 - eased) * endRadius)
        : Math.max(0, eased * endRadius);

      // Edge fade:
      // Forward: fades out smoothly near the screen corners (progress > 0.72)
      // Backward: fades in at corners (progress < 0.25) and stays solid until it converges into the button (r < 40)
      const edgeFade = isBackward
        ? (progress < 0.25 ? Math.min(1, progress / 0.25) : (r < 50 ? Math.max(0, r / 50) : 1))
        : (progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1);

      ctx.clearRect(0, 0, width, height);

      if (progress < 1) {
        // ----------------------------------------------------
        // 1. Button Lens Bloom (Droplet splash)
        // Forward: splashes at origin at the START (progress < 0.22)
        // Backward: splashes into origin at the END (progress > 0.78)
        // ----------------------------------------------------
        const showSplash = isBackward ? progress > 0.78 : progress < 0.22;
        if (showSplash) {
          const splashProgress = isBackward
            ? (progress - 0.78) / 0.22
            : progress / 0.22;
          const splashR = isBackward
            ? Math.max(1, 48 - splashProgress * 34)
            : Math.max(1, 12 + splashProgress * 48);
          const splashAlpha = isBackward
            ? Math.sin(splashProgress * Math.PI) * 0.85
            : (1 - splashProgress) * 0.75;
          const splashGrad = ctx.createRadialGradient(x, y, 0, x, y, splashR);

          if (isToDark) {
            splashGrad.addColorStop(0, `rgba(52, 211, 153, ${splashAlpha * 0.95})`);
            splashGrad.addColorStop(0.5, `rgba(16, 185, 129, ${splashAlpha * 0.45})`);
            splashGrad.addColorStop(1, "rgba(52, 211, 153, 0)");
          } else {
            splashGrad.addColorStop(0, `rgba(255, 255, 255, ${splashAlpha})`);
            splashGrad.addColorStop(0.5, `rgba(245, 158, 11, ${splashAlpha * 0.5})`);
            splashGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }

          ctx.fillStyle = splashGrad;
          ctx.beginPath();
          ctx.arc(x, y, splashR, 0, Math.PI * 2);
          ctx.fill();
        }

        // ----------------------------------------------------
        // 2. Liquid Glass Refraction Band (Radial Gradient Lip)
        // Forward: leading edge is outer (r + 24), trailing is inner (r - 50)
        // Backward: leading edge is inner (r - 24), trailing is outer (r + 50)
        // ----------------------------------------------------
        const innerR = Math.max(0, isBackward ? r - 28 : r - 50);
        const outerR = Math.max(innerR + 2, isBackward ? r + 50 : r + 24);
        if (outerR > 1) {
          const lipGrad = ctx.createRadialGradient(x, y, innerR, x, y, outerR);

          if (isToDark) {
            if (isBackward) {
              lipGrad.addColorStop(0, "rgba(52, 211, 153, 0)");
              lipGrad.addColorStop(0.25, `rgba(52, 211, 153, ${0.5 * edgeFade})`);
              lipGrad.addColorStop(0.65, `rgba(7, 12, 10, ${0.32 * edgeFade})`);
              lipGrad.addColorStop(1, "rgba(7, 12, 10, 0)");
            } else {
              lipGrad.addColorStop(0, "rgba(7, 12, 10, 0)");
              lipGrad.addColorStop(0.55, `rgba(7, 12, 10, ${0.28 * edgeFade})`);
              lipGrad.addColorStop(0.82, `rgba(52, 211, 153, ${0.45 * edgeFade})`);
              lipGrad.addColorStop(1, "rgba(52, 211, 153, 0)");
            }
          } else {
            lipGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
            lipGrad.addColorStop(0.5, `rgba(255, 255, 255, ${0.18 * edgeFade})`);
            lipGrad.addColorStop(0.82, `rgba(255, 255, 255, ${0.65 * edgeFade})`);
            lipGrad.addColorStop(0.94, `rgba(245, 158, 11, ${0.25 * edgeFade})`);
            lipGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }

          ctx.fillStyle = lipGrad;
          ctx.beginPath();
          ctx.arc(x, y, outerR, 0, Math.PI * 2);
          if (innerR > 0) {
            ctx.arc(x, y, innerR, 0, Math.PI * 2, true);
          }
          ctx.fill();
        }

        // ----------------------------------------------------
        // 3. Trailing Secondary Liquid Ripple (Surface tension wave)
        // Forward: lags behind inside (r * 0.85)
        // Backward: lags behind outside (r * 1.14)
        // ----------------------------------------------------
        const trailR = isBackward ? r * 1.14 : r * 0.85;
        if (trailR > 4 && trailR < endRadius * 1.1) {
          ctx.save();
          ctx.strokeStyle = isToDark
            ? `rgba(52, 211, 153, ${0.32 * edgeFade})`
            : `rgba(255, 255, 255, ${0.35 * edgeFade})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.1, trailR), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // ----------------------------------------------------
        // 4. Chromatic Dispersion Fringes (Prismatic Glass Refraction)
        // ----------------------------------------------------
        if (r > 2) {
          // Leading edge fringe
          const fringeLeadOffset = isBackward ? -3.5 : 3.5;
          const fringeTrailOffset = isBackward ? 3.5 : -3.5;

          ctx.save();
          ctx.strokeStyle = isToDark
            ? `rgba(56, 189, 248, ${0.45 * edgeFade})`
            : `rgba(52, 211, 153, ${0.4 * edgeFade})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.1, r + fringeLeadOffset), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Trailing edge fringe
          if (r > 5) {
            ctx.save();
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.42 * edgeFade})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(x, y, Math.max(0.1, r + fringeTrailOffset), 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }

        // ----------------------------------------------------
        // 5. Primary Specular Glass Edge Highlight (Main Lens Rim)
        // ----------------------------------------------------
        if (r > 1) {
          ctx.save();
          ctx.shadowColor = isToDark ? "#10b981" : "#f59e0b";
          ctx.shadowBlur = isToDark ? 20 * edgeFade : 16 * edgeFade;
          ctx.strokeStyle = isToDark
            ? `rgba(52, 211, 153, ${0.95 * edgeFade})`
            : `rgba(255, 255, 255, ${0.95 * edgeFade})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // ----------------------------------------------------
        // 6. Micro-Sparkle Droplet Glints Along Wavefront
        // ----------------------------------------------------
        sparkles.forEach((s) => {
          const sparkR = r * s.speedMult + s.radiusOffset;
          if (sparkR <= 3 || sparkR > endRadius * 1.05) return;
          const sx = x + Math.cos(s.angle) * sparkR;
          const sy = y + Math.sin(s.angle) * sparkR;

          // Twinkle effect
          const twinkle = Math.sin(elapsed * 0.015 + s.twinklePhase) * 0.5 + 0.5;
          const alpha = edgeFade * twinkle * (isBackward ? Math.min(1, (1 - progress) * 1.5) : (1 - progress * 0.7));

          ctx.save();
          ctx.fillStyle = isToDark
            ? `rgba(52, 211, 153, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;
          ctx.shadowColor = isToDark ? "#34d399" : "#fbbf24";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.1, s.size), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        animRef.current = requestAnimationFrame(render);
      } else {
        // Animation finished cleanly
        ctx.clearRect(0, 0, width, height);
        if (onTransitionComplete) onTransitionComplete();
      }
    };

    animRef.current = requestAnimationFrame(render);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [transitionData, onTransitionComplete]);

  if (!transitionData) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[999999] block select-none"
      aria-hidden="true"
    />
  );
}

export default memo(LiquidGlassThemeOverlayComponent);
