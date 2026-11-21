import { memo } from "react";

const sizeClasses = {
  xs: "size-3.5",
  sm: "size-4",
  md: "size-5",
  lg: "size-8",
  xl: "size-10",
};

const colorClasses = {
  amber: "text-amber-400 stroke-amber-400",
  emerald: "text-emerald-400 stroke-emerald-400",
  cyan: "text-cyan-400 stroke-cyan-400",
  white: "text-white stroke-white",
  current: "text-current stroke-current",
};

function SpinnerComponent({
  size = "md",
  color = "amber",
  className = "",
  label = "Loading...",
  track = true,
}) {
  const sizeClass = sizeClasses[size] || (typeof size === "number" ? "" : sizeClasses.md);
  const colorClass = colorClasses[color] || colorClasses.amber;
  const customDimensions = typeof size === "number" ? { width: size, height: size } : {};

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center justify-center ${className}`}
    >
      <svg
        className={`animate-spin ${sizeClass} ${colorClass} shrink-0`}
        style={customDimensions}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Subtle translucent circular track */}
        {track && (
          <circle
            cx="12"
            cy="12"
            r="9.5"
            stroke="currentColor"
            strokeWidth="2.5"
            className="opacity-20"
          />
        )}
        {/* Active liquid spinner arc */}
        <path
          d="M12 2.5C6.75329 2.5 2.5 6.75329 2.5 12C2.5 14.1207 3.19564 16.0827 4.37254 17.6718"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

export default memo(SpinnerComponent);
