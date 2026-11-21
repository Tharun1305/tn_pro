import { memo } from "react";

// Base Shimmer Block with liquid glass background and subtle light sweep
export const Skeleton = memo(function Skeleton({
  className = "",
  rounded = "rounded-xl",
  animate = true,
  ...props
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-white/[0.04] border border-white/[0.06] ${rounded} ${
        animate ? "shimmer-sheen" : ""
      } ${className}`}
      {...props}
    />
  );
});

// Specialized Project Card Skeleton (Identical geometry to actual project cards, CLS = 0)
export const ProjectCardSkeleton = memo(function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="glass-panel relative rounded-3xl p-7 sm:p-10 contain-paint"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Badge */}
          <Skeleton className="h-6 w-32 rounded-full" />

          {/* Title */}
          <div className="space-y-2 pt-1">
            <Skeleton className="h-8 w-3/4 sm:h-10 rounded-xl" />
          </div>

          {/* Description */}
          <div className="space-y-2 pt-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
          </div>

          {/* Features checklist */}
          <div className="pt-4">
            <Skeleton className="h-3 w-36 rounded-md mb-3" />
            <div className="grid gap-2.5 sm:grid-cols-2">
              <Skeleton className="h-5 w-full rounded-md" />
              <Skeleton className="h-5 w-full rounded-md" />
              <Skeleton className="h-5 w-full rounded-md" />
              <Skeleton className="h-5 w-full rounded-md" />
            </div>
          </div>

          {/* Tech stack & CTAs */}
          <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-16 rounded-md" />
              <Skeleton className="h-6 w-20 rounded-md" />
              <Skeleton className="h-6 w-16 rounded-md" />
              <Skeleton className="h-6 w-24 rounded-md" />
            </div>
            <div className="flex gap-4 pt-2">
              <Skeleton className="h-10 w-32 rounded-full" />
              <Skeleton className="h-10 w-28 rounded-full" />
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Telemetry HUD box */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <div className="flex justify-between">
              <Skeleton className="h-4 w-28 rounded-md" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
            </div>
            <Skeleton className="h-8 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
});

// Specialized Skill Card Skeleton (Matches 3-column skill card grid)
export const SkillCardSkeleton = memo(function SkillCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="glass-panel relative rounded-3xl p-7 contain-paint space-y-6"
    >
      <div className="flex items-center gap-3.5">
        <Skeleton className="size-12 rounded-2xl shrink-0" />
        <div className="space-y-1.5 w-full">
          <Skeleton className="h-5 w-3/5 rounded-md" />
          <Skeleton className="h-3 w-1/3 rounded-md" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-7 w-20 rounded-lg" />
        <Skeleton className="h-7 w-24 rounded-lg" />
        <Skeleton className="h-7 w-16 rounded-lg" />
        <Skeleton className="h-7 w-28 rounded-lg" />
        <Skeleton className="h-7 w-20 rounded-lg" />
      </div>

      <Skeleton className="h-[1px] w-full rounded-full" />
    </div>
  );
});

// Specialized Stat / Highlight Pill Skeleton
export const ProfileStatSkeleton = memo(function ProfileStatSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5"
    >
      <Skeleton className="size-3.5 rounded-full" />
      <Skeleton className="h-3.5 w-20 rounded-md" />
    </div>
  );
});

export default Skeleton;
