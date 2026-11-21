import { useEffect, memo } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

/**
 * Full-screen rocket animation that swoops across the entire viewport:
 * Starts at the send button / bottom, swoops right, banks left, swoops right,
 * and hyper-accelerates off the top edge of the screen before disappearing.
 */
function ScreenRocketComponent({ onComplete, reducedMotion = false }) {
  useEffect(() => {
    if (reducedMotion) {
      const timer = setTimeout(onComplete, 350);
      return () => clearTimeout(timer);
    }
  }, [reducedMotion, onComplete]);

  if (reducedMotion || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className="absolute left-1/2 bottom-16 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        initial={{
          x: 0,
          y: 0,
          rotate: -15,
          scale: 0.85,
          opacity: 0,
        }}
        animate={{
          x: [
            0,
            "min(36vw, 340px)",
            "max(-36vw, -340px)",
            "min(26vw, 260px)",
            "min(60vw, 600px)",
          ],
          y: [
            0,
            "-24vh",
            "-48vh",
            "-70vh",
            "-125vh",
          ],
          rotate: [
            -15,
            30,
            -48,
            24,
            -15,
          ],
          scale: [0.85, 1.1, 1.25, 1.35, 1.5],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{
          duration: 2.3,
          times: [0, 0.28, 0.58, 0.82, 1],
          ease: "easeInOut",
        }}
        onAnimationComplete={onComplete}
      >
        <div className="relative flex flex-col items-center">
          {/* Ambient Rocket Plasma Glow Aura */}
          <div className="absolute -inset-6 rounded-full bg-amber-500/35 blur-xl animate-pulse pointer-events-none" />

          {/* High-Fidelity Futuristic Rocket Vector Body */}
          <svg
            width="72"
            height="110"
            viewBox="0 0 72 110"
            fill="none"
            className="relative z-20 drop-shadow-[0_8px_25px_rgba(240,166,58,0.7)]"
          >
            <defs>
              <linearGradient id="rocketBodyGrad" x1="16" y1="0" x2="56" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#f4ede0" />
                <stop offset="100%" stopColor="#d5cfbe" />
              </linearGradient>
              <linearGradient id="noseConeGrad" x1="36" y1="0" x2="36" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFA116" />
                <stop offset="60%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="wingGrad" x1="0" y1="40" x2="72" y2="75" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <linearGradient id="windowGrad" x1="36" y1="30" x2="36" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>

            {/* Left Delta Fin */}
            <path
              d="M20 54 L6 74 C4 77 7 81 11 80 L20 74 Z"
              fill="url(#wingGrad)"
              stroke="#78350f"
              strokeWidth="1"
            />
            {/* Right Delta Fin */}
            <path
              d="M52 54 L66 74 C68 77 65 81 61 80 L52 74 Z"
              fill="url(#wingGrad)"
              stroke="#78350f"
              strokeWidth="1"
            />

            {/* Aerodynamic Fuselage */}
            <path
              d="M36 6 C28 20 20 42 20 72 L52 72 C52 42 44 20 36 6 Z"
              fill="url(#rocketBodyGrad)"
              stroke="#a8a29e"
              strokeWidth="1.2"
            />

            {/* High-Gloss Nosecone */}
            <path
              d="M36 6 C31 16 26 26 24 32 L48 32 C46 26 41 16 36 6 Z"
              fill="url(#noseConeGrad)"
            />

            {/* Center Stabilizer Spine */}
            <path
              d="M35 32 L37 32 L37 72 L35 72 Z"
              fill="#fbbf24"
              opacity="0.8"
            />

            {/* Circular Holographic Cockpit Window */}
            <circle
              cx="36"
              cy="43"
              r="7.5"
              fill="url(#windowGrad)"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {/* Specular Glint in Cockpit Window */}
            <circle cx="34" cy="41" r="2.2" fill="#ffffff" opacity="0.85" />

            {/* Rocket Engine Nozzle Chamber */}
            <path
              d="M28 72 L44 72 L47 79 L25 79 Z"
              fill="#27272a"
              stroke="#52525b"
              strokeWidth="1"
            />
          </svg>

          {/* Dynamic Multi-Stage Billowing Jet Flame */}
          <div className="relative -mt-8 flex flex-col items-center pointer-events-none">
            <svg
              width="44"
              height="75"
              viewBox="0 0 44 75"
              fill="none"
              className="animate-thruster-pulse filter drop-shadow-[0_0_16px_rgba(245,158,11,0.95)]"
            >
              <defs>
                <linearGradient id="outerFlame" x1="22" y1="0" x2="22" y2="75" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="20%" stopColor="#fde047" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#f97316" stopOpacity="0.9" />
                  <stop offset="85%" stopColor="#ef4444" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="innerCore" x1="22" y1="0" x2="22" y2="45" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="50%" stopColor="#fef08a" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Billowing Outer Flame */}
              <path
                d="M12 0 C12 25 0 45 22 75 C44 45 32 25 32 0 Z"
                fill="url(#outerFlame)"
              />
              {/* White-Hot High-Velocity Inner Core */}
              <path
                d="M16 0 C16 15 8 28 22 45 C36 28 28 15 28 0 Z"
                fill="url(#innerCore)"
              />
            </svg>

            {/* Glowing Embers Flying Backwards in Wake */}
            <div className="absolute top-8 -left-3 size-2 rounded-full bg-yellow-200 animate-spark-1 shadow-[0_0_10px_#fef08a]" />
            <div className="absolute top-12 left-2 size-2.5 rounded-full bg-orange-400 animate-spark-2 shadow-[0_0_12px_#fb923c]" />
            <div className="absolute top-16 right-0 size-2 rounded-full bg-rose-400 animate-spark-3 shadow-[0_0_10px_#f43f5e]" />
            <div className="absolute top-22 -left-1 size-1.5 rounded-full bg-amber-300 animate-spark-1 shadow-[0_0_8px_#fde047]" />
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

export default memo(ScreenRocketComponent);
