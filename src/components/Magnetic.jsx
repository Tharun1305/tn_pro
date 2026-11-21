import { useRef, useEffect, memo } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

function MagneticComponent({
  children,
  strength = 0.25, // Pull factor
  radius = 60,     // Proximity activation radius in px
  className = "",
  as: Component = "div",
  ...props
}) {
  const ref = useRef(null);
  const rafId = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    // Skip entirely on non-hover / touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let isActive = false;

    const applyTransform = () => {
      rafId.current = null;
      if (!el) return;
      if (isActive) {
        el.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
      } else {
        el.style.transform = "translate3d(0px, 0px, 0)";
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance < radius + Math.max(rect.width, rect.height) / 2) {
        targetX = deltaX * strength;
        targetY = deltaY * strength;
        if (!isActive) {
          isActive = true;
          el.style.transition = "transform 0.12s ease-out";
        }
        if (!rafId.current) {
          rafId.current = requestAnimationFrame(applyTransform);
        }
      } else if (isActive) {
        onPointerLeave();
      }
    };

    const onPointerLeave = () => {
      if (!isActive) return;
      isActive = false;
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
      el.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "translate3d(0px, 0px, 0)";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      window.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [strength, radius, reducedMotion]);

  return (
    <Component
      ref={ref}
      className={`inline-block will-change-transform ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export default memo(MagneticComponent);
