import { useState, useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

export const appleEase = [0.16, 1, 0.3, 1];

/**
 * Hook providing breakpoint-aware motion settings for consistent,
 * premium animation behavior across Mobile, Tablet, Laptop, and Desktop.
 */
export function useResponsiveMotion() {
  const reducedMotion = useReducedMotion();

  const [windowWidth, setWindowWidth] = useState(() => {
    if (typeof window !== "undefined") return window.innerWidth;
    return 1200;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    let timeoutId = null;
    const handleResize = () => {
      // Debounce resize updates
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setWindowWidth(window.innerWidth);
      }, 60);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;

  // Responsive motion distances & durations
  const yOffset = isMobile ? 15 : isTablet ? 22 : 28;
  const cardYOffset = isMobile ? 18 : isTablet ? 25 : 34;
  const duration = isMobile ? 0.52 : isTablet ? 0.62 : 0.72;
  const initialScale = isMobile ? 0.985 : isTablet ? 0.975 : 0.965;

  // Optimized viewport thresholds for smooth, rock-solid entrance animations across all devices
  const viewport = {
    once: false,
    amount: isMobile ? 0.05 : isTablet ? 0.06 : 0.08,
    margin: isMobile ? "0px 0px -30px 0px" : "0px 0px -40px 0px",
  };

  const getViewport = (amount = null) => ({
    once: false,
    amount: amount !== null ? amount : (isMobile ? 0.05 : isTablet ? 0.06 : 0.08),
    margin: isMobile ? "0px 0px -30px 0px" : "0px 0px -40px 0px",
  });

  /**
   * Calculates stagger delay tailored to the device layout column count.
   * On mobile (1 column), caps stagger so fast scrolling doesn't lag.
   */
  const getStaggerDelay = (idx, desktopColumns = 3) => {
    if (reducedMotion) return 0;
    if (isMobile) {
      // Linear micro-stagger on mobile capped at 0.15s
      return Math.min(idx * 0.04, 0.15);
    }
    if (isTablet) {
      const tabletCols = desktopColumns >= 2 ? 2 : 1;
      return (idx % tabletCols) * 0.07;
    }
    return (idx % desktopColumns) * 0.08;
  };

  // Reusable responsive variants for sections, items, and glass cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: isMobile ? 0.05 : 0.08,
        delayChildren: 0.03,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : yOffset,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
    visible: (custom = {}) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: duration,
        ease: appleEase,
        delay: reducedMotion ? 0 : (custom?.delay || 0),
      },
    }),
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : cardYOffset,
      scale: reducedMotion ? 1 : initialScale,
      transition: {
        duration: 0.22,
        ease: "easeOut",
      },
    },
    visible: (custom = {}) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: duration,
        ease: appleEase,
        delay: reducedMotion ? 0 : (custom?.delay || 0),
      },
    }),
  };

  return {
    isMobile,
    isTablet,
    isDesktop,
    windowWidth,
    reducedMotion,
    appleEase,
    yOffset,
    cardYOffset,
    duration,
    initialScale,
    viewport,
    getViewport,
    getStaggerDelay,
    containerVariants,
    itemVariants,
    cardVariants,
  };
}
