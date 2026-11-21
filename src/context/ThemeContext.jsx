import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
  transitionData: null,
  onTransitionComplete: () => {},
});

const STORAGE_KEY = "portfolio-theme";

export function ThemeProvider({ children }) {
  // 1. Initial State: Read from documentElement class (set by index.html script) or localStorage
  const [theme, setThemeState] = useState(() => {
    if (typeof document !== "undefined") {
      if (document.documentElement.classList.contains("light")) return "light";
      if (document.documentElement.classList.contains("dark")) return "dark";
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
      if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches) {
        return "light";
      }
    } catch {
      // Fallback
    }
    return "dark";
  });

  // State to drive the high-performance liquid glass canvas overlay
  const [transitionData, setTransitionData] = useState(null);
  const isTransitioningRef = useRef(false);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // 2. Synchronize theme class on documentElement and persist
  const applyThemeToDOM = useCallback((newTheme) => {
    const root = document.documentElement;
    if (newTheme === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    }

    // Update meta theme-color for mobile address bars
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", newTheme === "light" ? "#f4f6f5" : "#070c0a");
    }

    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
    } catch {
      // Storage unavailable
    }
  }, []);

  // 3. Callback when Liquid Glass transition finishes
  const onTransitionComplete = useCallback(() => {
    setTransitionData(null);
    isTransitioningRef.current = false;
  }, []);

  // 4. Liquid Glass Expanding Theme Switch (Bidirectional Forward & Backward)
  const setTheme = useCallback(
    (newTheme, origin = null) => {
      const prevTheme = themeRef.current;
      const next = typeof newTheme === "function" ? newTheme(prevTheme) : newTheme;
      if (next === prevTheme) return;

      // Prevent overlapping transitions from rapid clicks
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      // Extract transition coordinates
      let x = window.innerWidth * 0.85;
      let y = 36;

      if (origin) {
        if (origin.currentTarget && typeof origin.currentTarget.getBoundingClientRect === "function") {
          const rect = origin.currentTarget.getBoundingClientRect();
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        } else if (typeof origin.x === "number" && typeof origin.y === "number") {
          x = origin.x;
          y = origin.y;
        } else if (typeof origin.clientX === "number" && typeof origin.clientY === "number") {
          x = origin.clientX;
          y = origin.clientY;
        }
      }

      // Maximum radius to fully cover all corners of the screen
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Accessibility fallback: instant switch without animation
      if (prefersReducedMotion) {
        applyThemeToDOM(next);
        setThemeState(next);
        isTransitioningRef.current = false;
        return;
      }

      // Trigger the visual liquid glass shockwave
      setTransitionData({
        x,
        y,
        endRadius,
        fromTheme: prevTheme,
        toTheme: next,
        timestamp: Date.now(),
      });

      // Use modern View Transitions API if supported
      const hasViewTransition = typeof document !== "undefined" && "startViewTransition" in document;

      if (hasViewTransition) {
        const root = document.documentElement;
        const dirClass = next === "dark" ? "theme-to-dark" : "theme-to-light";
        root.classList.add(dirClass);

        const releaseLock = () => {
          root.classList.remove(dirClass);
          isTransitioningRef.current = false;
        };

        try {
          const transition = document.startViewTransition(() => {
            applyThemeToDOM(next);
            setThemeState(next);
          });

          transition.ready
            .then(() => {
              if (next === "dark") {
                // Backward animation (Light -> Dark): Old Light layer recedes backward into the button
                document.documentElement.animate(
                  {
                    clipPath: [
                      `circle(${endRadius}px at ${x}px ${y}px)`,
                      `circle(0px at ${x}px ${y}px)`,
                    ],
                  },
                  {
                    duration: 720,
                    easing: "cubic-bezier(0.2, 0.9, 0.3, 1)",
                    pseudoElement: "::view-transition-old(root)",
                  }
                );
              } else {
                // Forward animation (Dark -> Light): New Light layer comes forward onto the page
                document.documentElement.animate(
                  {
                    clipPath: [
                      `circle(0px at ${x}px ${y}px)`,
                      `circle(${endRadius}px at ${x}px ${y}px)`,
                    ],
                  },
                  {
                    duration: 720,
                    easing: "cubic-bezier(0.2, 0.9, 0.3, 1)",
                    pseudoElement: "::view-transition-new(root)",
                  }
                );
              }
            })
            .catch(() => {
              // Gracefully handle aborted transitions in headless/background tabs
            });

          transition.finished
            .then(releaseLock)
            .catch(() => releaseLock());

          setTimeout(releaseLock, 750);
        } catch {
          releaseLock();
          applyThemeToDOM(next);
          setThemeState(next);
        }
      } else {
        // Fallback: apply theme and let shockwave canvas create the visual liquid ripple
        applyThemeToDOM(next);
        setThemeState(next);
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 720);
      }
    },
    [applyThemeToDOM]
  );

  const toggleTheme = useCallback(
    (origin = null) => {
      setTheme((prev) => (prev === "dark" ? "light" : "dark"), origin);
    },
    [setTheme]
  );

  // 5. Initial sync & listen to OS theme changes if user hasn't set an explicit preference
  useEffect(() => {
    applyThemeToDOM(theme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e) => {
      const userSelected = localStorage.getItem(STORAGE_KEY);
      if (!userSelected) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleSystemChange);
      return () => mediaQuery.removeEventListener("change", handleSystemChange);
    }
  }, [theme, applyThemeToDOM, setTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        transitionData,
        onTransitionComplete,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
