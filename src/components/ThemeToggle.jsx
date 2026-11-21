import { memo, useState, useCallback } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function ThemeToggleComponent({ className = "", compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [isPressing, setIsPressing] = useState(false);

  const handleClick = useCallback(
    (e) => {
      setIsPressing(true);
      setTimeout(() => setIsPressing(false), 350);
      toggleTheme(e);
    },
    [toggleTheme]
  );

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`group relative grid size-11 place-items-center rounded-full border transition-all duration-300 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
        isDark
          ? "border-white/15 bg-white/5 text-bone hover:border-amber-400/50 hover:bg-white/10 hover:text-amber-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"
          : "border-black/10 bg-white/80 text-amber-600 hover:border-amber-500/50 hover:bg-white hover:text-amber-700 shadow-[0_2px_10px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.8)] backdrop-blur-md"
      } ${className}`}
    >
      {/* Ambient Liquid Halo on Hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100 ${
          isDark ? "bg-amber-400/25" : "bg-amber-500/20"
        }`}
      />

      {/* Tactile Liquid Ripple Pulse on Click */}
      {isPressing && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full animate-ping opacity-60 bg-gradient-to-r from-amber-400 to-emerald-400"
        />
      )}

      {/* Sun Icon (Rotates 360 & scales with spring easing in Light Mode) */}
      <span
        className={`absolute inset-0 grid place-items-center transition-all duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
          isDark
            ? "rotate-180 scale-0 opacity-0 pointer-events-none blur-[2px]"
            : "rotate-0 scale-100 opacity-100 blur-0"
        }`}
      >
        <Sun
          size={compact ? 16 : 18}
          strokeWidth={2.2}
          className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.55)] transition-transform duration-300 group-hover:rotate-45"
        />
      </span>

      {/* Moon Icon (Rotates & scales with spring easing in Dark Mode) */}
      <span
        className={`absolute inset-0 grid place-items-center transition-all duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
          isDark
            ? "rotate-0 scale-100 opacity-100 blur-0"
            : "-rotate-180 scale-0 opacity-0 pointer-events-none blur-[2px]"
        }`}
      >
        <Moon
          size={compact ? 16 : 18}
          strokeWidth={2.1}
          className="text-bone/90 drop-shadow-[0_0_8px_rgba(52,211,153,0.35)] transition-colors duration-300 group-hover:text-amber-300 group-hover:rotate-12"
        />
      </span>
    </button>
  );
}

export default memo(ThemeToggleComponent);
