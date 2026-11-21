import { useEffect, useRef, useState, useCallback, memo } from "react";
import { Play, RotateCcw, Volume2, VolumeX, Wifi, WifiOff, Trophy, Flame } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

/**
 * 100% Offline Web Audio Arcade Sound Synthesizer
 * Generates retro arcade beeps dynamically with Zero external files or network requests.
 */
class SoundFx {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  jump() {
    if (!this.enabled || !this.ctx) return;
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.09);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch {
      // AudioContext error suppressed
    }
  }

  milestone() {
    if (!this.enabled || !this.ctx) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      // High bright two-tone chime
      [587.33, 880].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.15, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.14);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.14);
      });
    } catch {
      // AudioContext error suppressed
    }
  }

  hit() {
    if (!this.enabled || !this.ctx) return;
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.22);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch {
      // AudioContext error suppressed
    }
  }
}

const sound = new SoundFx();

function DinoRunnerComponent() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const animFrameRef = useRef(null);

  const { theme } = useTheme();
  const isLight = theme === "light";

  // Game UI state (low-frequency state for overlays)
  const [gameState, setGameState] = useState("idle"); // "idle" | "playing" | "gameover"
  const [highScore, setHighScore] = useState(() => {
    try {
      return parseInt(localStorage.getItem("cyber_dino_highscore") || "0", 10) || 0;
    } catch {
      return 0;
    }
  });
  const [currentScoreDisplay, setCurrentScoreDisplay] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);

  // High performance game state stored in mutable refs (avoids React re-renders during 60/120Hz loop)
  const gameRef = useRef({
    state: "idle",
    score: 0,
    distance: 0,
    speed: 340, // pixels per second
    lastTime: 0,
    nextMilestone: 100,
    // Dino physics
    dino: {
      x: 65,
      y: 0, // relative to ground: 0 = on ground, >0 = in air
      vy: 0,
      width: 44,
      height: 48,
      duckWidth: 56,
      duckHeight: 28,
      isGrounded: true,
      isDucking: false,
      legStep: 0,
      legTimer: 0,
    },
    // Obstacles
    obstacles: [],
    spawnTimer: 1.2,
    // Particles
    particles: [],
    // Parallax background items
    stars: [],
    clouds: [],
    groundOffset: 0,
    // Canvas dimensions
    width: 600,
    height: 320,
    groundY: 260,
  });

  // Online / Offline listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Mute toggle
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      sound.enabled = !next;
      return next;
    });
  }, []);

  // Jump Action
  const triggerJump = useCallback(() => {
    sound.init();
    const g = gameRef.current;
    if (g.state === "idle" || g.state === "gameover") {
      startGame();
      return;
    }
    if (g.state === "playing" && g.dino.isGrounded && !g.dino.isDucking) {
      g.dino.vy = 680; // Jump velocity upward
      g.dino.isGrounded = false;
      sound.jump();

      // Emit jump dust particles
      for (let i = 0; i < 6; i++) {
        g.particles.push({
          x: g.dino.x + 10 + Math.random() * 20,
          y: g.groundY - 2,
          vx: (Math.random() - 0.7) * 90,
          vy: -Math.random() * 80 - 20,
          size: Math.random() * 3 + 2,
          color: isLight ? "#059669" : "#34d399",
          alpha: 0.8,
          life: 0.35,
        });
      }
    }
  }, [isLight]);

  // Duck Action
  const setDucking = useCallback((isDuck) => {
    const g = gameRef.current;
    if (g.state === "playing") {
      g.dino.isDucking = isDuck;
    }
  }, []);

  // Start / Restart Game
  const startGame = useCallback(() => {
    sound.init();
    const g = gameRef.current;
    g.state = "playing";
    g.score = 0;
    g.distance = 0;
    g.speed = 340;
    g.nextMilestone = 100;
    g.dino.y = 0;
    g.dino.vy = 0;
    g.dino.isGrounded = true;
    g.dino.isDucking = false;
    g.obstacles = [];
    g.particles = [];
    g.spawnTimer = 1.5;
    g.lastTime = performance.now();
    setGameState("playing");
    setCurrentScoreDisplay(0);
  }, []);

  // Setup Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Avoid hijacking if user is typing inside an input/textarea
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        triggerJump();
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        setDucking(true);
      } else if (e.code === "Enter") {
        if (gameRef.current.state !== "playing") {
          e.preventDefault();
          startGame();
        }
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === "ArrowDown") {
        setDucking(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [triggerJump, setDucking, startGame]);

  // Main Canvas Setup and Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animId;

    // Responsive Canvas Resize & Orientation Handling
    const resizeCanvas = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height);
      if (w <= 0 || h <= 0) return;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = gameRef.current;
      const oldGroundY = g.groundY;
      const newGroundY = Math.floor(h - 38);
      const deltaGroundY = newGroundY - oldGroundY;

      // Adjust existing obstacle positions when groundY shifts due to resize or orientation change
      if (deltaGroundY !== 0 && oldGroundY > 0 && g.obstacles.length > 0) {
        g.obstacles.forEach((obs) => {
          obs.y += deltaGroundY;
        });
      }

      g.width = w;
      g.height = h;
      g.groundY = newGroundY;

      // Dynamically position Dino based on screen width for fair mobile reaction time
      g.dino.x = w < 440 ? Math.max(28, Math.floor(w * 0.12)) : 65;

      // Initialize ambient star particles if empty
      if (g.stars.length === 0) {
        g.stars = Array.from({ length: 28 }, () => ({
          x: Math.random() * w,
          y: Math.random() * (h - 100),
          size: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.5 + 0.2,
          speed: Math.random() * 15 + 10,
        }));
        g.clouds = Array.from({ length: 4 }, (_, i) => ({
          x: (w / 4) * i + Math.random() * 80,
          y: 40 + Math.random() * 60,
          width: 60 + Math.random() * 40,
          speed: 12 + Math.random() * 10,
        }));
      }
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("orientationchange", resizeCanvas, { passive: true });

    let isVisible = true;

    // ==========================================
    // Drawing Helpers
    // ==========================================

    // Cyber T-Rex Character Drawing
    const drawDino = (x, y, isDucking, isGrounded, legStep) => {
      ctx.save();
      ctx.translate(x, y);

      const mainGreen = isLight ? "#047857" : "#10b981";
      const lightGreen = isLight ? "#059669" : "#34d399";
      const darkGreen = isLight ? "#064e3b" : "#062817";
      const eyeColor = isLight ? "#b45309" : "#f0a63a";

      if (isDucking) {
        // --- DUCKING CYBER DINO (Crouched Low Streamlined Stance) ---
        // Shadow underneath
        ctx.fillStyle = isLight ? "rgba(0,0,0,0.12)" : "rgba(0,0,0,0.35)";
        ctx.beginPath();
        ctx.ellipse(26, 0, 26, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crouched Body & Tail
        ctx.fillStyle = darkGreen;
        ctx.strokeStyle = lightGreen;
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(8, -18);
        ctx.lineTo(44, -18);
        ctx.lineTo(54, -12);
        ctx.lineTo(54, -6);
        ctx.lineTo(46, 0);
        ctx.lineTo(12, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cyber Visor / Eye
        ctx.fillStyle = eyeColor;
        ctx.shadowColor = eyeColor;
        ctx.shadowBlur = isLight ? 0 : 8;
        ctx.fillRect(40, -15, 8, 3);
        ctx.shadowBlur = 0;

        // Legs (scuttling crawl)
        ctx.fillStyle = mainGreen;
        if (legStep === 0) {
          ctx.fillRect(16, -4, 8, 5);
          ctx.fillRect(32, -4, 7, 5);
        } else {
          ctx.fillRect(20, -4, 7, 5);
          ctx.fillRect(28, -4, 8, 5);
        }
      } else {
        // --- STANDING / RUNNING CYBER T-REX ---
        // Shadow underneath
        ctx.fillStyle = isLight ? "rgba(0,0,0,0.14)" : "rgba(0,0,0,0.4)";
        ctx.beginPath();
        ctx.ellipse(20, 0, isGrounded ? 18 : 12, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tail
        ctx.fillStyle = darkGreen;
        ctx.strokeStyle = lightGreen;
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(-6, -26);
        ctx.lineTo(10, -28);
        ctx.lineTo(12, -18);
        ctx.lineTo(-4, -20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Torso / Main Body
        ctx.beginPath();
        ctx.moveTo(4, -36);
        ctx.lineTo(26, -36);
        ctx.lineTo(28, -20);
        ctx.lineTo(24, -14);
        ctx.lineTo(8, -14);
        ctx.lineTo(4, -26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Head & Snout
        ctx.beginPath();
        ctx.moveTo(18, -46);
        ctx.lineTo(40, -46);
        ctx.lineTo(42, -34);
        ctx.lineTo(34, -34);
        ctx.lineTo(34, -30);
        ctx.lineTo(20, -30);
        ctx.lineTo(18, -36);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cyber Visor / Eye
        ctx.fillStyle = eyeColor;
        ctx.shadowColor = eyeColor;
        ctx.shadowBlur = isLight ? 0 : 8;
        ctx.fillRect(30, -42, 7, 3);
        ctx.shadowBlur = 0;

        // Little cyber-forearm
        ctx.fillStyle = lightGreen;
        ctx.fillRect(26, -26, 6, 2.5);
        ctx.fillRect(30, -24, 2, 4);

        // Robotic Legs
        ctx.fillStyle = mainGreen;
        ctx.strokeStyle = lightGreen;
        ctx.lineWidth = 1.5;

        if (!isGrounded) {
          // Jumping pose (tucked aerodynamic legs)
          ctx.fillRect(8, -14, 5, 8);
          ctx.fillRect(11, -7, 6, 3);
          ctx.fillRect(18, -14, 5, 7);
          ctx.fillRect(21, -8, 6, 3);
        } else if (legStep === 0) {
          // Running Frame A: Left leg forward, Right leg back
          ctx.fillRect(8, -14, 4.5, 14);
          ctx.fillRect(8, -1, 7, 2.5);
          ctx.fillRect(20, -14, 4.5, 10);
          ctx.fillRect(22, -5, 6, 2.5);
        } else {
          // Running Frame B: Left leg back, Right leg forward
          ctx.fillRect(8, -14, 4.5, 10);
          ctx.fillRect(6, -5, 6, 2.5);
          ctx.fillRect(18, -14, 4.5, 14);
          ctx.fillRect(18, -1, 7, 2.5);
        }

        // Spine Neon Micro-Plates
        ctx.fillStyle = isLight ? "#059669" : "#34d399";
        ctx.fillRect(10, -38, 3, 2);
        ctx.fillRect(16, -38, 3, 2);
        ctx.fillRect(2, -28, 3, 2);
      }

      ctx.restore();
    };

    // Obstacle Drawing: Holographic Cacti & Flying Drones
    const drawObstacle = (obs) => {
      ctx.save();
      ctx.translate(obs.x, obs.y);

      const amberNeon = isLight ? "#d97706" : "#f59e0b";
      const amberGlow = isLight ? "#b45309" : "#fbbf24";
      const darkAmber = isLight ? "#fef3c7" : "#1c1308";

      if (obs.type.startsWith("cactus")) {
        // Holographic Cyber-Cactus
        ctx.fillStyle = darkAmber;
        ctx.strokeStyle = amberNeon;
        ctx.lineWidth = 2;
        ctx.shadowColor = isLight ? "transparent" : amberGlow;
        ctx.shadowBlur = isLight ? 0 : 8;

        if (obs.type === "cactus_small") {
          // Single medium cactus
          ctx.strokeRect(0, -obs.height, obs.width, obs.height);
          ctx.fillRect(0, -obs.height, obs.width, obs.height);
          // Left branch
          ctx.strokeRect(-6, -obs.height * 0.7, 6, 4);
          ctx.strokeRect(-6, -obs.height * 0.85, 4, obs.height * 0.2);
          // Right branch
          ctx.strokeRect(obs.width, -obs.height * 0.55, 6, 4);
          ctx.strokeRect(obs.width + 2, -obs.height * 0.72, 4, obs.height * 0.22);
        } else if (obs.type === "cactus_tall") {
          // Single tall cyber pillar
          ctx.strokeRect(0, -obs.height, obs.width, obs.height);
          ctx.fillRect(0, -obs.height, obs.width, obs.height);
          // Multiple branches
          ctx.strokeRect(-7, -obs.height * 0.65, 7, 5);
          ctx.strokeRect(-7, -obs.height * 0.82, 4, obs.height * 0.2);
          ctx.strokeRect(obs.width, -obs.height * 0.45, 7, 5);
          ctx.strokeRect(obs.width + 3, -obs.height * 0.62, 4, obs.height * 0.2);
        } else {
          // Double cluster
          ctx.strokeRect(0, -obs.height * 0.85, obs.width * 0.45, obs.height * 0.85);
          ctx.fillRect(0, -obs.height * 0.85, obs.width * 0.45, obs.height * 0.85);
          ctx.strokeRect(obs.width * 0.55, -obs.height, obs.width * 0.45, obs.height);
          ctx.fillRect(obs.width * 0.55, -obs.height, obs.width * 0.45, obs.height);
        }

        // Inner glowing core line
        ctx.fillStyle = amberGlow;
        ctx.fillRect(obs.width / 2 - 1, -obs.height + 4, 2, obs.height - 8);
      } else if (obs.type === "drone") {
        // Flying Cyber-Pterodactyl / Drone
        ctx.fillStyle = isLight ? "#ea580c" : "#ff5722";
        ctx.strokeStyle = amberGlow;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = amberGlow;
        ctx.shadowBlur = isLight ? 0 : 10;

        // Drone central chassis
        ctx.beginPath();
        ctx.ellipse(18, 0, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Flapping wings
        const wingY = Math.sin(obs.animPhase) * 10;
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(18, -12 + wingY);
        ctx.lineTo(28, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Scanner eye
        ctx.fillStyle = isLight ? "#0a130e" : "#ffffff";
        ctx.fillRect(28, -2, 5, 4);
      }

      ctx.restore();
    };

    // ==========================================
    // Game Loop (Delta-Time Driven for 60/120/144Hz)
    // ==========================================

    let lastTime = performance.now();
    let scoreSyncCounter = 0;

    const gameLoop = (currentTime) => {
      if (!isVisible) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(gameLoop);

      const dt = Math.min((currentTime - lastTime) / 1000, 0.08); // Clamp to avoid huge frame spikes
      lastTime = currentTime;

      const g = gameRef.current;
      const w = g.width;
      const h = g.height;
      const groundY = g.groundY;

      // 1. CLEAR & DRAW BACKGROUND
      // Liquid Dark / Light Theme Background Gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      if (isLight) {
        bgGrad.addColorStop(0, "#f4f6f5");
        bgGrad.addColorStop(0.65, "#eef2ef");
        bgGrad.addColorStop(1, "#e2e7e4");
      } else {
        bgGrad.addColorStop(0, "#080e0a");
        bgGrad.addColorStop(0.55, "#0b1510");
        bgGrad.addColorStop(1, "#0d1a13");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Stars / Particle Nebulae
      ctx.fillStyle = isLight ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.45)";
      g.stars.forEach((star) => {
        if (g.state === "playing") {
          star.x -= star.speed * dt;
          if (star.x < 0) star.x = w + 10;
        }
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // Parallax Distant Cyber Clouds
      ctx.fillStyle = isLight ? "rgba(0,0,0,0.03)" : "rgba(52,211,153,0.04)";
      g.clouds.forEach((cloud) => {
        if (g.state === "playing") {
          cloud.x -= cloud.speed * dt;
          if (cloud.x < -cloud.width) cloud.x = w + 20;
        }
        ctx.beginPath();
        ctx.roundRect(cloud.x, cloud.y, cloud.width, 16, 8);
        ctx.fill();
      });

      // 2. SCROLLING GROUND
      if (g.state === "playing") {
        g.groundOffset = (g.groundOffset + g.speed * dt) % 36;
      }

      // Neon Ground Line
      ctx.save();
      ctx.strokeStyle = isLight ? "#059669" : "#10b981";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = isLight ? "transparent" : "#34d399";
      ctx.shadowBlur = isLight ? 0 : 8;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();
      ctx.restore();

      // Dashed grid beneath ground
      ctx.strokeStyle = isLight ? "rgba(0,0,0,0.08)" : "rgba(52,211,153,0.12)";
      ctx.lineWidth = 1;
      for (let gx = -g.groundOffset; gx < w; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, groundY + 4);
        ctx.lineTo(gx + 12, groundY + 4);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(gx + 10, groundY + 12);
        ctx.lineTo(gx + 22, groundY + 12);
        ctx.stroke();
      }

      // 3. UPDATE & DRAW PARTICLES
      for (let i = g.particles.length - 1; i >= 0; i--) {
        const p = g.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        p.alpha = Math.max(0, p.life * 2);

        if (p.life <= 0) {
          g.particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. GAME PLAYING LOGIC
      if (g.state === "playing") {
        // Distance & Score
        g.distance += g.speed * dt;
        g.score = Math.floor(g.distance / 12);

        // Milestone chime every 100 points
        if (g.score >= g.nextMilestone) {
          sound.milestone();
          g.nextMilestone += 100;
        }

        // Speed ramp up smoothly
        g.speed = 340 + Math.min(g.score * 0.45, 360);

        // Sync score with React state throttled to ~10Hz
        scoreSyncCounter++;
        if (scoreSyncCounter % 6 === 0) {
          setCurrentScoreDisplay(g.score);
        }

        // Dino Physics
        const dino = g.dino;
        if (!dino.isGrounded) {
          // In the air
          dino.y += dino.vy * dt;
          dino.vy -= 1850 * dt; // Gravity
          if (dino.y <= 0) {
            dino.y = 0;
            dino.vy = 0;
            dino.isGrounded = true;

            // Landing dust
            for (let i = 0; i < 4; i++) {
              g.particles.push({
                x: dino.x + Math.random() * 24,
                y: groundY - 2,
                vx: (Math.random() - 0.5) * 80,
                vy: -Math.random() * 40,
                size: Math.random() * 2.5 + 1.5,
                color: isLight ? "#059669" : "#34d399",
                alpha: 0.6,
                life: 0.25,
              });
            }
          }
        } else {
          // Running leg animation
          dino.legTimer += dt;
          if (dino.legTimer > 0.085) {
            dino.legTimer = 0;
            dino.legStep = dino.legStep === 0 ? 1 : 0;

            // Running footstep dust
            if (Math.random() > 0.4) {
              g.particles.push({
                x: dino.x + 2,
                y: groundY - 2,
                vx: -Math.random() * 60 - 20,
                vy: -Math.random() * 20,
                size: Math.random() * 2 + 1,
                color: isLight ? "rgba(0,0,0,0.15)" : "rgba(52,211,153,0.3)",
                alpha: 0.5,
                life: 0.22,
              });
            }
          }
        }

        // Obstacle Spawning
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          // Determine obstacle type
          const rand = Math.random();
          let type = "cactus_small";
          let obsW = 22;
          let obsH = 38;
          let obsY = groundY;

          // Introduce flying cyber-drones after score 140
          if (g.score > 140 && rand > 0.68) {
            type = "drone";
            obsW = 34;
            obsH = 18;
            // High or low drone (low requires ducking under!)
            const isLow = Math.random() > 0.45;
            obsY = isLow ? groundY - 26 : groundY - 60;
          } else if (rand > 0.4) {
            type = "cactus_tall";
            obsW = 26;
            obsH = 48;
          } else if (rand > 0.2) {
            type = "cactus_double";
            obsW = 44;
            obsH = 42;
          }

          g.obstacles.push({
            type,
            x: w + 20,
            y: obsY,
            width: obsW,
            height: obsH,
            animPhase: 0,
          });

          // Next spawn time based on speed with randomized gap
          const minGap = 240 / g.speed;
          const varGap = (Math.random() * 280) / g.speed;
          g.spawnTimer = minGap + varGap + 0.35;
        }

        // Obstacles Movement & Collision Detection
        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const obs = g.obstacles[i];
          obs.x -= g.speed * dt;
          obs.animPhase = (obs.animPhase || 0) + dt * 8;

          // Remove off-screen obstacles
          if (obs.x < -obs.width - 20) {
            g.obstacles.splice(i, 1);
            continue;
          }

          // Compute accurate, fair collision bounds
          const currentDinoW = dino.isDucking ? dino.duckWidth : dino.width;
          const currentDinoH = dino.isDucking ? dino.duckHeight : dino.height;

          // Dino Hitbox (with 4px forgiveness margin for great player feel)
          const dinoLeft = dino.x + 6;
          const dinoRight = dino.x + currentDinoW - 6;
          const dinoBottom = groundY - dino.y;
          const dinoTop = groundY - dino.y - currentDinoH + 4;

          // Obstacle Hitbox
          const obsLeft = obs.x + 4;
          const obsRight = obs.x + obs.width - 4;
          const obsBottom = obs.y;
          const obsTop = obs.y - obs.height;

          // Collision Check
          const hasCollision =
            dinoRight > obsLeft &&
            dinoLeft < obsRight &&
            dinoBottom > obsTop &&
            dinoTop < obsBottom;

          if (hasCollision) {
            // TRIGGER GAME OVER
            sound.hit();
            g.state = "gameover";
            setGameState("gameover");
            setCurrentScoreDisplay(g.score);

            // Update High Score
            if (g.score > highScore) {
              setHighScore(g.score);
              try {
                localStorage.setItem("cyber_dino_highscore", String(g.score));
              } catch {
                // localStorage failover
              }
            }

            // Explosion Particles
            for (let p = 0; p < 24; p++) {
              const angle = Math.random() * Math.PI * 2;
              const spd = Math.random() * 160 + 40;
              g.particles.push({
                x: dino.x + 20,
                y: groundY - dino.y - 20,
                vx: Math.cos(angle) * spd,
                vy: Math.sin(angle) * spd,
                size: Math.random() * 4 + 2,
                color: Math.random() > 0.5 ? "#f59e0b" : "#ef4444",
                alpha: 1,
                life: 0.55,
              });
            }
            break;
          }
        }
      }

      // 5. DRAW OBSTACLES
      g.obstacles.forEach(drawObstacle);

      // 6. DRAW DINOSAUR
      const dinoCurrentY = groundY - g.dino.y;
      drawDino(g.dino.x, dinoCurrentY, g.dino.isDucking, g.dino.isGrounded, g.dino.legStep);

      // 7. IN-GAME MINIMAL SCORE DISPLAY ON CANVAS (HUD)
      ctx.save();
      const scoreStr = String(g.score).padStart(5, "0");
      ctx.font = '600 13px "JetBrains Mono", monospace';
      const textMetrics = ctx.measureText(scoreStr);
      const textW = textMetrics.width;

      // High-contrast translucent backing pill for light & dark mode readability
      ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.85)" : "rgba(7, 12, 10, 0.7)";
      ctx.strokeStyle = isLight ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      const pillX = w - textW - 28;
      const pillY = 16;
      const pillW = textW + 16;
      const pillH = 22;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, 6);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(pillX, pillY, pillW, pillH);
      }

      // Current Score
      ctx.textAlign = "right";
      ctx.fillStyle = isLight ? "#b45309" : "#f0a63a";
      ctx.fillText(scoreStr, w - 20, 32);
      ctx.restore();
    };

    let io;
    if (typeof window !== "undefined" && "IntersectionObserver" in window && containerRef.current) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const visible = Boolean(entry && entry.isIntersecting);
          if (visible !== isVisible) {
            isVisible = visible;
            if (isVisible && !animId) {
              lastTime = performance.now();
              animId = requestAnimationFrame(gameLoop);
            }
          }
        },
        { threshold: 0.05 }
      );
      io.observe(containerRef.current);
    }

    animId = requestAnimationFrame(gameLoop);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      window.removeEventListener("orientationchange", resizeCanvas);
    };
  }, [highScore, isLight]);

  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-1 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl contain-paint w-full min-w-0"
    >
      {/* Top Glass Arcade Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 sm:px-5 py-2.5 sm:py-3.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex size-2 shrink-0">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                gameState === "playing" ? "bg-emerald-400" : "bg-marigold"
              }`}
            />
            <span
              className={`relative inline-flex size-2 rounded-full ${
                gameState === "playing" ? "bg-emerald-500" : "bg-marigold"
              }`}
            />
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-bone/90 truncate">
            Cyber Dino
          </span>

          {/* Offline / Online Connectivity Indicator Badge */}
          <span
            className={`hidden xs:inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs font-medium border ${
              isOnline
                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                : "border-amber-500/30 bg-amber-500/15 text-amber-300"
            }`}
          >
            {isOnline ? <Wifi size={11} /> : <WifiOff size={11} />}
            <span>{isOnline ? "Online" : "Offline Ready"}</span>
          </span>
        </div>

        {/* Right Arcade Header Controls */}
        <div className="flex items-center gap-2">
          {/* Audio Mute Toggle */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            className="grid size-11 place-items-center rounded-lg border border-white/10 bg-black/40 text-bone/70 hover:text-white active:scale-90 transition"
          >
            {isMuted ? <VolumeX size={14} className="text-bone/40" /> : <Volume2 size={14} className="text-marigold" />}
          </button>

          {/* High Score Pill */}
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-xs font-mono text-bone/80 backdrop-blur-md">
            <Trophy size={11} className="text-marigold shrink-0" />
            <span className="text-bone/50">BEST:</span>
            <span className="font-semibold text-marigold">{String(highScore).padStart(4, "0")}</span>
          </div>
        </div>
      </div>

      {/* Main Canvas Game Surface */}
      <div
        ref={containerRef}
        className={`relative h-[220px] xs:h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px] xl:h-[450px] w-full cursor-pointer select-none overflow-hidden ${
          gameState === "playing" ? "touch-none" : "touch-pan-y"
        }`}
        onClick={triggerJump}
        onTouchStart={() => {
          if (gameState === "playing") {
            triggerJump();
          }
        }}
        tabIndex={0}
        role="application"
        aria-label="Offline Cyber Dinosaur Runner Game"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* --- OVERLAY: INITIAL START STATE --- */}
        {gameState === "idle" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 text-center">
            <div className="animate-bounce mb-3 grid size-12 place-items-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.35)]">
              <Play size={22} className="ml-0.5" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              CYBER DINO RUNNER
            </h3>

            <button
              type="button"
              onTouchStart={(e) => {
                e.stopPropagation();
                startGame();
              }}
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-marigold/60 bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-2.5 text-xs sm:text-sm font-semibold text-ink shadow-[0_0_20px_rgba(240,166,58,0.4)] transition hover:brightness-110 active:scale-95"
            >
              <Play size={14} className="fill-current" />
              <span>START GAME</span>
            </button>

            <div className="mt-3 flex items-center gap-3 font-mono text-xs text-bone/60">
              <span className="hidden sm:inline">SPACE / TAP TO JUMP • ↓ TO DOWN</span>
              <span className="sm:hidden">TAP CANVAS OR JUMP BUTTON TO PLAY</span>
            </div>
          </div>
        )}

        {/* --- OVERLAY: GAME OVER STATE --- */}
        {gameState === "gameover" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/65 backdrop-blur-[3px] p-4 text-center animate-fade-in">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-mono font-semibold text-amber-400">
              <RotateCcw size={12} />
              TRY AGAIN
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              GAME OVER
            </h3>

            <div className="mt-3 flex items-center gap-5 rounded-xl border border-white/10 bg-black/50 px-4 py-2 font-mono text-xs">
              <div>
                <div className="text-xs text-bone/50 uppercase">Score</div>
                <div className="text-base font-bold text-marigold">{currentScoreDisplay}</div>
              </div>
              <div className="h-6 w-[1px] bg-white/15" />
              <div>
                <div className="text-xs text-bone/50 uppercase">Best</div>
                <div className="text-base font-bold text-emerald-400">{highScore}</div>
              </div>
            </div>

            <button
              type="button"
              onTouchStart={(e) => {
                e.stopPropagation();
                startGame();
              }}
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-marigold/60 bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-2.5 text-xs sm:text-sm font-semibold text-ink shadow-[0_0_20px_rgba(240,166,58,0.45)] transition hover:brightness-110 active:scale-95"
            >
              <RotateCcw size={14} />
              <span>PLAY AGAIN</span>
            </button>

            <span className="mt-2.5 font-mono text-xs text-bone/60">
              <span className="hidden sm:inline">Press SPACE or Enter to restart</span>
              <span className="sm:hidden">Tap Play Again to restart</span>
            </span>
          </div>
        )}
      </div>

      {/* Glass Bottom Control & Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/35 px-3.5 sm:px-5 py-2.5 sm:py-3 text-xs">
        {/* Controls Hint (Desktop) */}
        <div className="hidden sm:flex items-center gap-2 sm:gap-3 font-mono text-xs text-bone/70">
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-xs text-white">SPACE</kbd>
            <span className="text-bone/50">/</span>
            <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-xs text-white">↑</kbd>
            <span>Jump</span>
          </span>
          <span className="text-bone/30">•</span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-xs text-white">↓</kbd>
            <span>Down</span>
          </span>
        </div>

        {/* Mobile Full-Width Ergonomic Touch Action Bar */}
        <div className="flex items-center justify-between gap-2.5 w-full sm:hidden">
          {/* Down / Duck Touch Button */}
          <button
            type="button"
            aria-label="Duck under flying obstacles"
            onTouchStart={() => setDucking(true)}
            onTouchEnd={() => setDucking(false)}
            onMouseDown={() => setDucking(true)}
            onMouseUp={() => setDucking(false)}
            className="flex-1 min-h-[48px] flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-bone shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] active:bg-white/25 active:scale-[0.97] transition-all touch-manipulation select-none"
          >
            <span className="text-sm">↓</span>
            <span>DUCK</span>
          </button>

          {/* Jump Touch Button (High-Contrast Neon Glow) */}
          <button
            type="button"
            aria-label="Jump over obstacles"
            onTouchStart={() => triggerJump()}
            onClick={(e) => {
              e.preventDefault();
              triggerJump();
            }}
            className="flex-1 min-h-[48px] flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/50 bg-gradient-to-r from-emerald-500/30 to-emerald-600/30 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.3),inset_0_1px_1px_rgba(255,255,255,0.2)] active:bg-emerald-500/40 active:scale-[0.97] transition-all touch-manipulation select-none"
          >
            <span className="text-sm">↑</span>
            <span>JUMP</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(DinoRunnerComponent);