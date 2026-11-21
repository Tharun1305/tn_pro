import { useEffect, useRef, memo } from "react";

// 1. Top-Page Reading Scroll Progress Bar (Pure GPU Transform, 0 React Re-renders on Scroll)
export function ScrollProgressBar() {
  const barRef = useRef(null);
  const headRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollProgress = () => {
      rafId = null;

      const doc = document.documentElement;
      const body = document.body;

      const scrollTop = window.scrollY || window.pageYOffset || doc.scrollTop || body.scrollTop || 0;
      const windowHeight = window.innerHeight || doc.clientHeight;
      const scrollHeight = Math.max(
        doc.scrollHeight,
        body.scrollHeight,
        doc.offsetHeight,
        body.offsetHeight,
        doc.clientHeight,
        body.clientHeight
      );

      const totalScrollable = scrollHeight - windowHeight;
      const percentage = totalScrollable > 0 ? Math.min(100, Math.max(0, (scrollTop / totalScrollable) * 100)) : 0;

      if (barRef.current) {
        barRef.current.style.width = `${percentage}%`;
      }
      if (headRef.current) {
        headRef.current.style.opacity = percentage > 0.5 ? "1" : "0";
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollProgress);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScrollProgress();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed inset-x-0 top-0 z-[100] h-[2.5px] bg-transparent pointer-events-none"
    >
      <div
        ref={barRef}
        className="relative h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 will-change-[width]"
        style={{
          width: "0%",
          boxShadow: "0 0 10px rgba(245, 158, 11, 0.7), 0 0 4px rgba(52, 211, 153, 0.9)",
        }}
      >
        <span
          ref={headRef}
          className="absolute top-1/2 -translate-y-1/2 right-0 size-2 rounded-full bg-white opacity-0 shadow-[0_0_8px_#fff,0_0_14px_rgba(245,158,11,0.9)] transition-opacity duration-150"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

// 2. Real Operation Progress Bar (for uploads, downloads, data processing)
export const OperationProgressBar = memo(function OperationProgressBar({
  progress = 0,
  label = "Processing...",
  statusText = "",
  color = "amber",
  className = "",
}) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  const colorGradients = {
    amber: "from-amber-500 to-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.5)]",
    emerald: "from-emerald-500 to-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.5)]",
    cyan: "from-cyan-500 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]",
  };

  const gradientClass = colorGradients[color] || colorGradients.amber;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-bone/80">{label}</span>
        <span className="font-mono font-semibold text-bone">
          {statusText || `${Math.round(clampedProgress)}%`}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={Math.round(clampedProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="relative h-2 w-full overflow-hidden rounded-full border border-white/10 bg-black/40 backdrop-blur-md"
      >
        <div
          className={`h-full rounded-full bg-gradient-to-r ${gradientClass} transition-[width] duration-300 ease-out`}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
});

export default memo(ScrollProgressBar);
