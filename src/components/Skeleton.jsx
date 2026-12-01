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

// Specialized Project Card Skeleton (Matches 3-column compact project card grid, CLS = 0)
export const ProjectCardSkeleton = memo(function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="glass-panel relative rounded-3xl p-4 sm:p-6 md:p-7 contain-paint flex flex-col justify-between space-y-5"
    >
      <div>
        <div className="flex items-center gap-3.5">
          <Skeleton className="size-12 rounded-2xl shrink-0" />
          <div className="space-y-1.5 w-full">
            <Skeleton className="h-5 w-3/4 rounded-md" />
            <Skeleton className="h-3 w-1/2 rounded-md" />
          </div>
        </div>

        <div className="space-y-2 mt-4">
          <Skeleton className="h-3.5 w-full rounded-md" />
          <Skeleton className="h-3.5 w-5/6 rounded-md" />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4">
          <Skeleton className="h-7 w-16 rounded-lg" />
          <Skeleton className="h-7 w-20 rounded-lg" />
          <Skeleton className="h-7 w-14 rounded-lg" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <Skeleton className="h-3.5 w-24 rounded-md" />
        <Skeleton className="h-10 w-28 rounded-full" />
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
