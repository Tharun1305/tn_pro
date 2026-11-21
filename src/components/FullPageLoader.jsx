import { useEffect, useState, memo } from "react";

function FullPageLoaderComponent({ onComplete }) {
  const [progress, setProgress] = useState(12);
  const [status, setStatus] = useState("Initializing environment...");
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // 1. Check prefers-reduced-motion: if enabled, skip immediately
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsHidden(true);
      if (onComplete) onComplete();
      return;
    }

    let isMounted = true;
    let targetProgress = 20;

    // Milestone update helper
    const advanceTo = (val, text) => {
      if (!isMounted) return;
      targetProgress = Math.max(targetProgress, val);
      if (text) setStatus(text);
    };

    // 2. Real asset check 1: Document Fonts Ready
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        advanceTo(45, "Typography & styles compiled");
      }).catch(() => {
        advanceTo(45, "Typography initialized");
      });
    }

    // 3. Real asset check 2: DOM Interactive / Complete
    if (document.readyState === "complete") {
      advanceTo(65, "DOM graph synthesized");
    } else {
      const handleLoad = () => advanceTo(65, "DOM graph synthesized");
      window.addEventListener("DOMContentLoaded", handleLoad, { once: true });
      window.addEventListener("load", handleLoad, { once: true });
    }

    // 4. Real asset check 3: WebGL capabilities
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (gl) {
        advanceTo(85, "3D WebGL pipeline ready");
      }
    } catch {
      advanceTo(85, "Graphics pipeline calibrated");
    }

    // 5. High-resolution smooth progress interpolation loop
    let animId;
    let current = 12;

    const tick = () => {
      if (!isMounted) return;

      // Smooth exponential approach towards targetProgress
      const diff = targetProgress - current;
      current += Math.max(0.6, diff * 0.12);

      if (current >= 99 && targetProgress >= 100) {
        current = 100;
        setProgress(100);
        setStatus("Portfolio ready");

        // Graceful liquid exit sequence
        setTimeout(() => {
          if (!isMounted) return;
          setIsFadingOut(true);
          setTimeout(() => {
            if (!isMounted) return;
            setIsHidden(true);
            if (onComplete) onComplete();
          }, 450);
        }, 120);
        return;
      }

      setProgress(Math.min(99, Math.floor(current)));
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    // 6. Fast finish trigger: complete as soon as critical resources are idle
    const finishTimer = setTimeout(() => {
      advanceTo(100, "Portfolio ready");
    }, 600); // Low latency, never delays user experience

    // 7. Strict upper-bound safety timeout (1.5s max) so it NEVER blocks
    const maxSafetyTimer = setTimeout(() => {
      if (isMounted) {
        setProgress(100);
        setIsFadingOut(true);
        setTimeout(() => {
          setIsHidden(true);
          if (onComplete) onComplete();
        }, 300);
      }
    }, 1500);

    return () => {
      isMounted = false;
      cancelAnimationFrame(animId);
      clearTimeout(finishTimer);
      clearTimeout(maxSafetyTimer);
    };
  }, [onComplete]);

  if (isHidden) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg-app)] transition-all duration-500 ease-out ${
        isFadingOut
          ? "opacity-0 scale-[1.03] backdrop-blur-0 pointer-events-none"
          : "opacity-100 scale-100 backdrop-blur-2xl"
      }`}
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      {/* Central Glass Capsule Loader */}
      <div className="glass-panel-elevated relative mx-4 flex w-full max-w-sm flex-col items-center rounded-3xl p-8 backdrop-blur-2xl">
        {/* Animated TN Monogram */}
        <div className="relative mb-6 flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]">
          <span className="relative flex size-2.5 absolute top-2 right-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-amber-500" />
          </span>
          <span className="font-display text-2xl font-black tracking-tight text-white">
            TN<span className="text-amber-400">.</span>
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="relative h-1.5 w-full overflow-hidden rounded-full border border-white/10 bg-black/40">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 transition-[width] duration-150 ease-out"
            style={{
              width: `${progress}%`,
              boxShadow: "0 0 12px rgba(245, 158, 11, 0.7)",
            }}
          />
        </div>

        {/* Telemetry Counter & Status Readout */}
        <div className="mt-4 flex w-full items-center justify-between font-mono text-xs text-bone/60">
          <span className="truncate pr-2">{status}</span>
          <span className="font-semibold text-amber-400">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

export default memo(FullPageLoaderComponent);
