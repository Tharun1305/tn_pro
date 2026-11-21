import { useState, useEffect, memo } from "react";
import { ArrowUp } from "lucide-react";

function BackToTopComponent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = null;

    const checkScroll = () => {
      rafId = null;
      const isPast = window.scrollY > 480;
      setVisible((prev) => (prev !== isPast ? isPast : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(checkScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    checkScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top of page"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`back-to-top-btn fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1rem+env(safe-area-inset-right,0px))] sm:bottom-6 sm:right-6 z-40 flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-[#0e1713]/85 p-2.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-bone/85 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-marigold/60 hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold motion-reduce:transition-none ${
        visible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-95 pointer-events-none"
      }`}
    >
      <ArrowUp size={14} className="text-marigold" />
      <span className="hidden xs:inline">Top</span>
    </button>
  );
}

export default memo(BackToTopComponent);
