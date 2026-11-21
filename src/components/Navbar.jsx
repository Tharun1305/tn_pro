import { useEffect, useState, useRef, memo } from "react";
import { Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Spinner from "./Spinner";
import ThemeToggle from "./ThemeToggle";
import { useToast } from "./Toast";
import { profile, experience } from "../data";

const items = [
  { label: "About", id: "about", num: "01" },
  { label: "Skills", id: "skills", num: "02" },
  { label: "Projects", id: "projects", num: "03" },
  { label: "Experience", id: "experience", num: "04" },
  { label: "Education", id: "education", num: "05" },
  { label: "Achievements", id: "achievements", num: "06" },
  { label: "Contact", id: "contact", num: "07" },
].filter((item) => item.id !== "experience" || experience.length > 0);

function NavbarComponent() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hoveredSection, setHoveredSection] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, top: 4, width: 0, height: 0, opacity: 0 });
  const scrolledRef = useRef(false);
  const navListRef = useRef(null);
  const { addToast } = useToast();

  const handleDownload = (e) => {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    addToast({
      message: "Packaging Tharun_Balaji_Resume.docx...",
      type: "info",
      duration: 2000,
    });

    setTimeout(() => {
      const link = document.createElement("a");
      link.href = profile.resume;
      link.download = "Tharun_Balaji_Resume.docx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloading(false);
      addToast({
        message: "Resume downloaded successfully!",
        type: "success",
        duration: 3000,
      });
    }, 450);
  };

  // Fluid Sliding Navigation Indicator for Desktop (shows glassy pill ONLY when cursor is hovered/focused near it)
  const updateIndicator = () => {
    const currentId = hoveredSection;
    if (!navListRef.current || !currentId) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const targetLink = navListRef.current.querySelector(`a[href="#${currentId}"]`);
    if (targetLink) {
      const parentRect = navListRef.current.getBoundingClientRect();
      const linkRect = targetLink.getBoundingClientRect();
      setIndicatorStyle({
        left: Math.round(linkRect.left - parentRect.left - navListRef.current.clientLeft),
        top: Math.round(linkRect.top - parentRect.top - navListRef.current.clientTop),
        width: Math.round(linkRect.width),
        height: Math.round(linkRect.height),
        opacity: 1,
      });
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  useEffect(() => {
    updateIndicator();
  }, [hoveredSection]);

  useEffect(() => {
    const onResize = () => updateIndicator();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [hoveredSection]);

  // Smooth route and section navigation preserving browser back/forward history
  const handleNavClick = (id, e) => {
    if (e) e.preventDefault();
    setOpen(false);

    // Give drawer exit transition breathing room before smooth scrolling
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        if (window.location.hash !== `#${id}`) {
          window.history.pushState(null, "", `#${id}`);
        }
        setActiveSection(id);
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  };

  // Handle browser back and forward button navigation
  useEffect(() => {
    const handleHistory = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          setActiveSection(hash);
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        setActiveSection("");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("popstate", handleHistory);
    window.addEventListener("hashchange", handleHistory);

    if (window.location.hash) {
      setTimeout(handleHistory, 150);
    }

    return () => {
      window.removeEventListener("popstate", handleHistory);
      window.removeEventListener("hashchange", handleHistory);
    };
  }, []);

  // Keyboard navigation for menu bar
  const handleKeyDown = (e, index) => {
    if (!navListRef.current) return;
    const links = navListRef.current.querySelectorAll("a");
    if (!links || links.length === 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (index + 1) % links.length;
      links[nextIndex].focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex = (index - 1 + links.length) % links.length;
      links[prevIndex].focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      links[0].focus();
    } else if (e.key === "End") {
      e.preventDefault();
      links[links.length - 1].focus();
    }
  };

  // Handle body scroll locking and Escape key for mobile drawer
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const onEsc = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", onEsc);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onEsc);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  // Close mobile drawer on desktop resize or orientation change
  useEffect(() => {
    const handleResizeOrOrientation = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResizeOrOrientation, { passive: true });
    window.addEventListener("orientationchange", handleResizeOrOrientation, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResizeOrOrientation);
      window.removeEventListener("orientationchange", handleResizeOrOrientation);
    };
  }, []);

  useEffect(() => {
    // 1. High-Performance Passive Scroll Check for Header Glass Background
    let rafId = null;
    const checkScroll = () => {
      rafId = null;
      const isPast = window.scrollY > 24;
      if (isPast !== scrolledRef.current) {
        scrolledRef.current = isPast;
        setScrolled(isPast);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(checkScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    checkScroll();

    // 2. High-Performance IntersectionObserver for Scroll Spy
    const sectionIds = items.map((item) => item.id);
    const observers = [];

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
      );

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
          observers.push(observer);
        }
      });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-[max(0.625rem,env(safe-area-inset-top,0.625rem))] z-50 px-[max(0.625rem,env(safe-area-inset-left,0.625rem))] pr-[max(0.625rem,env(safe-area-inset-right,0.625rem))] sm:top-5 sm:px-6">
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-13 max-w-6xl xl:max-w-7xl 2xl:max-w-[1540px] items-center justify-between rounded-full px-3.5 transition-colors duration-300 sm:h-16 sm:px-6 ${
          scrolled || open
            ? "border border-white/20 bg-[#0c1410]/85 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border border-white/10 bg-[#0e1713]/60 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.4)] backdrop-blur-md"
        }`}
      >
        {/* Logo: TN with Animated 2 Orange Balls (Big -> Small -> Smaller Pulse) */}
        <a
          href="#top"
          className="group flex items-center gap-1.5 font-display text-lg font-extrabold tracking-tight text-bone transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-lg px-1 py-1.5 min-h-[44px]"
          aria-label="Tharun Balaji Portfolio Home"
        >
          {/* Left Orange Ball with Rhythmic Halo Ring & Glowing Core */}
          <span className="relative flex size-3 items-center justify-center shrink-0">
            <span
              aria-hidden="true"
              className="logo-halo-left pointer-events-none absolute inset-0 rounded-full border border-marigold/35 bg-marigold/15"
            />
            <span
              aria-hidden="true"
              className="logo-ball-left relative inline-flex size-2 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-300 shadow-[0_0_8px_rgba(240,166,58,0.7)]"
            />
          </span>

          {/* Monogram Brand */}
          <span className="tracking-tight select-none font-bold">TN</span>

          {/* Right Orange Ball (Period Dot with Echoing Big-to-Small Pulse) */}
          <span className="relative flex size-2.5 items-center justify-center self-end mb-1 -ml-0.5 shrink-0">
            <span
              aria-hidden="true"
              className="logo-halo-right pointer-events-none absolute inset-0 rounded-full border border-marigold/35 bg-marigold/15"
            />
            <span
              aria-hidden="true"
              className="logo-ball-right relative inline-flex size-1.5 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-300 shadow-[0_0_6px_rgba(240,166,58,0.7)]"
            />
          </span>
        </a>

        {/* Desktop Nav Items with Sliding Indicator & Arrow Key Navigation */}
        <ul
          ref={navListRef}
          role="menubar"
          aria-label="Section navigation"
          onMouseLeave={() => setHoveredSection(null)}
          className="relative hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1 text-sm lg:flex"
        >
          {/* Fluid sliding navigation indicator pill (active on hover/focus) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 rounded-full border border-white/10 bg-white/[0.12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_4px_12px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{
              transform: `translate3d(${indicatorStyle.left}px, ${indicatorStyle.top}px, 0)`,
              width: `${indicatorStyle.width}px`,
              height: `${indicatorStyle.height}px`,
              opacity: indicatorStyle.opacity,
            }}
          />

          {items.map(({ label, id }, idx) => {
            const isActive = activeSection === id;
            const isHovered = hoveredSection === id;

            return (
              <li
                key={id}
                role="none"
                onMouseEnter={() => setHoveredSection(id)}
                className="relative z-10"
              >
                <a
                  href={`#${id}`}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                  tabIndex={isActive || (!activeSection && idx === 0) ? 0 : -1}
                  onFocus={() => setHoveredSection(id)}
                  onBlur={() => setHoveredSection(null)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onClick={(e) => handleNavClick(id, e)}
                  className={`relative inline-flex items-center justify-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1410] ${
                    isHovered || isActive
                      ? "text-white font-semibold"
                      : "text-bone/75 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Animated Light/Dark Mode Switcher */}
          <ThemeToggle />

          {/* Desktop Resume Download CTA */}
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-bone/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] backdrop-blur-md transition-all duration-200 hover:border-marigold hover:bg-marigold hover:text-ink hover:shadow-[0_0_20px_rgba(240,166,58,0.4)] active:scale-95 disabled:opacity-80 sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            {downloading ? <Spinner size="xs" color="amber" /> : <Download size={13} />}
            <span>{downloading ? "Preparing..." : "Resume"}</span>
          </button>

          {/* Mobile Menu Morphing Hamburger Trigger (Touch-Friendly 44px) */}
          <button
            type="button"
            className="mobile-nav-toggle group relative grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-bone shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md transition-all duration-200 hover:border-marigold/60 hover:bg-white/10 hover:text-white active:scale-95 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <div className="relative flex h-3.5 w-[19px] flex-col justify-between items-center pointer-events-none">
              <span
                className={`block h-0.5 w-[19px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-y-[6px] rotate-45 text-marigold" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-[19px] rounded-full bg-current transition-all duration-200 ease-out ${
                  open ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                }`}
              />
              <span
                className={`block h-0.5 w-[19px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "-translate-y-[6px] -rotate-45 text-marigold" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Sheet with Smooth AnimatePresence Transitions */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-md lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Floating Glass Sheet */}
            <motion.div
              key="mobile-nav-sheet"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, scale: 0.96, y: -14, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, y: -10, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className="relative z-50 mx-auto mt-2 w-full max-w-lg max-h-[calc(100vh-5.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] max-h-[calc(100dvh-5.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] overflow-y-auto overscroll-contain rounded-3xl border border-white/20 bg-[#0c1410]/95 p-3.5 sm:p-5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl lg:hidden pb-[max(1rem,env(safe-area-inset-bottom,1rem))]"
            >
              {/* Header inside drawer */}
              <div className="mobile-drawer-header mb-2.5 flex items-center justify-between border-b border-white/10 px-2 pb-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-bone/70 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  Navigation
                </span>
                <span className="font-mono text-[11px] text-marigold font-medium">
                  {items.length} Sections
                </span>
              </div>

              {/* Navigation Items List */}
              <ul
                role="menu"
                aria-label="Mobile section navigation"
                className="space-y-1.5"
              >
                {items.map(({ label, id, num }, idx) => {
                  const isActive = activeSection === id;

                  return (
                    <motion.li
                      key={id}
                      role="none"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.025 + 0.03, duration: 0.2 }}
                    >
                      <a
                        href={`#${id}`}
                        role="menuitem"
                        aria-current={isActive ? "page" : undefined}
                        onClick={(e) => handleNavClick(id, e)}
                        className={`group flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 text-sm transition-all duration-200 active:scale-[0.98] ${
                          isActive
                            ? "mobile-nav-active border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-amber-500/8 to-transparent text-white font-semibold shadow-[0_4px_16px_-4px_rgba(240,166,58,0.25)]"
                            : "mobile-nav-idle border border-transparent text-bone/75 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`font-mono text-xs transition-colors duration-200 ${
                              isActive ? "text-marigold font-bold" : "text-bone/40 group-hover:text-bone/70"
                            }`}
                          >
                            {num}
                          </span>
                          <span className="font-display font-medium text-base tracking-tight">
                            {label}
                          </span>
                        </div>

                        {isActive && (
                          <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b] animate-pulse" />
                          </span>
                        )}
                      </a>
                    </motion.li>
                  );
                })}

                {/* Resume Download Action Button inside mobile drawer */}
                <motion.li
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: items.length * 0.025 + 0.04, duration: 0.2 }}
                  className="pt-2"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      handleDownload(e);
                      setOpen(false);
                    }}
                    disabled={downloading}
                    className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-marigold/60 bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-center font-display font-bold text-ink shadow-[0_4px_20px_rgba(245,158,11,0.35)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-75"
                  >
                    {downloading ? (
                      <Spinner size="xs" color="amber" />
                    ) : (
                      <Download size={16} />
                    )}
                    <span>{downloading ? "Preparing Resume..." : "Download Resume"}</span>
                  </button>
                </motion.li>
              </ul>

              {/* Status footer pill inside drawer */}
              <div className="mobile-drawer-footer mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-2.5 font-mono text-[11px] text-bone/50">
                <span>Erode, Tamil Nadu, India</span>
                <span className="text-emerald-400 font-medium">Available</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(NavbarComponent);
