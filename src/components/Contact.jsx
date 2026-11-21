import { useState, useRef, useEffect, memo } from "react";
import { MapPin, Phone, Send, Copy, Check, MessageSquare, AlertCircle, RefreshCw, CheckCircle2, Rocket, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import Section from "./Section";
import GlassCard from "./GlassCard";
import { useToast } from "./Toast";
import { useResponsiveMotion } from "../hooks/useResponsiveMotion";
import { profile, socials } from "../data";

const appleEase = [0.16, 1, 0.3, 1];

function ContactComponent() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [launchPhase, setLaunchPhase] = useState("idle"); // "idle" | "igniting" | "launching" | "dispatched"
  const [errorMessage, setErrorMessage] = useState("");
  const { addToast } = useToast();
  const { isMobile, reducedMotion, viewport, itemVariants, cardVariants, getStaggerDelay } = useResponsiveMotion();

  // Controlled form state for real-time validation
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const formRef = useRef(null);
  const lastFormData = useRef(null);
  const launchTimers = useRef([]);

  // Clear any active timers on component unmount
  useEffect(() => {
    return () => {
      launchTimers.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Validate fields in real-time
  const validateField = (field, val) => {
    let err = "";
    const trimmed = (val || "").trim();

    if (field === "name") {
      if (!trimmed) {
        err = "Your name is required.";
      } else if (trimmed.length < 2) {
        err = "Name must be at least 2 characters.";
      }
    } else if (field === "email") {
      if (!trimmed) {
        err = "Email address is required.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        err = "Please enter a valid email address.";
      }
    } else if (field === "message") {
      if (!trimmed) {
        err = "Please enter a message.";
      } else if (trimmed.length < 10) {
        err = `Please provide more detail (${10 - trimmed.length} more characters needed).`;
      }
    }

    setErrors((prev) => ({ ...prev, [field]: err }));
    return err;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = profile.email;
        textarea.style.position = "fixed";
        textarea.style.left = "-999999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      addToast({
        message: `Copied to clipboard: ${profile.email}`,
        type: "success",
        duration: 3000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const triggerSuccessActions = () => {
    try {
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.65 },
        colors: ["#FFA116", "#f0a63a", "#fbbf24", "#34d399", "#edeae1"],
        disableForReducedMotion: true,
      });
    } catch {
      // Fallback
    }

    if (lastFormData.current) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${lastFormData.current.name}`);
      const body = encodeURIComponent(
        `${lastFormData.current.message}\n\nFrom: ${lastFormData.current.name} (${lastFormData.current.email})`
      );
      const link = document.createElement("a");
      link.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    addToast({
      message: "Message dispatched! Email client opened.",
      type: "success",
      duration: 4000,
    });
  };

  // Re-opens all form boxes so user can send another new message
  const handleResetForm = () => {
    launchTimers.current.forEach((t) => clearTimeout(t));
    launchTimers.current = [];
    setStatus("idle");
    setLaunchPhase("idle");
    setErrorMessage("");
    setValues({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
    setErrors({ name: "", email: "", message: "" });
  };

  function onSubmit(e) {
    e.preventDefault();
    if (status === "loading" || launchPhase === "igniting" || launchPhase === "launching") return;

    // Validate all fields on submit
    const errName = validateField("name", values.name);
    const errEmail = validateField("email", values.email);
    const errMessage = validateField("message", values.message);

    setTouched({ name: true, email: true, message: true });

    if (errName || errEmail || errMessage) {
      addToast({
        message: "Please fill in all required fields correctly.",
        type: "error",
        duration: 3500,
      });
      if (errName) document.getElementById("name")?.focus();
      else if (errEmail) document.getElementById("email")?.focus();
      else if (errMessage) document.getElementById("message")?.focus();
      return;
    }

    // Check if user is offline
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setStatus("error");
      setErrorMessage("Network is offline. Please check your internet connection.");
      addToast({
        message: "Network offline. Unable to dispatch.",
        type: "error",
        duration: 4000,
      });
      return;
    }

    lastFormData.current = { ...values };
    setStatus("loading");
    setErrorMessage("");

    if (reducedMotion) {
      setStatus("success");
      setLaunchPhase("dispatched");
      triggerSuccessActions();
      return;
    }

    // Step 1: 1.0 second ignition phase (billowing thruster gas, intense rumble, pre-launch pause)
    setLaunchPhase("igniting");

    const timer1 = setTimeout(() => {
      // Step 2: Smooth real rocket blastoff (smooth diagonal arc launching off-screen)
      setLaunchPhase("launching");

      const timer2 = setTimeout(() => {
        // Step 3: Success state (confetti, mailto link, and Send Again button)
        setLaunchPhase("dispatched");
        setStatus("success");
        triggerSuccessActions();
      }, 850);

      launchTimers.current.push(timer2);
    }, 1000);

    launchTimers.current.push(timer1);
  }

  const handleRetry = () => {
    if (lastFormData.current) {
      setStatus("loading");
      setLaunchPhase("igniting");
      setErrorMessage("");
      const timer = setTimeout(() => {
        setLaunchPhase("launching");
        setTimeout(() => {
          setLaunchPhase("dispatched");
          setStatus("success");
          triggerSuccessActions();
        }, 850);
      }, 1000);
      launchTimers.current.push(timer);
    }
  };

  return (
    <Section
      id="contact"
      badge="Get In Touch"
      title="Let's build something remarkable"
      subtitle="Have an engineering role, collaborative project, or idea in mind? Reach out and let's connect."
    >


      <div className="relative z-10 grid gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-8 lg:items-stretch w-full">
        {/* Left Column (5 cols): Communication Cards with Baseline Aligned with Right Box */}
        <div className="w-full min-w-0 lg:col-span-5 flex flex-col justify-between h-full space-y-4">
          <div className="space-y-4">
            {/* Quick Email Copy Tile with 3D Tilt & Glare */}
            <motion.div
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={viewport}
              variants={itemVariants}
              custom={{ delay: getStaggerDelay(0, 1) }}
            >
              <GlassCard
                tilt={true}
                glowColor="amber"
                maxTilt={6}
                className="group p-4 sm:p-5 min-w-0 transition-transform duration-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-marigold transition-colors group-hover:text-amber-300">
                    Direct Email
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-bone/70 transition-all duration-200 hover:border-marigold/60 hover:bg-amber-400/10 hover:text-white hover:scale-105 active:scale-95 shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check size={12} className="text-emerald-400 animate-scale-in" />
                        <span className="text-emerald-400 font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} className="transition-transform duration-200 group-hover:scale-110" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2.5 inline-flex min-h-[44px] items-center font-display text-sm xs:text-base sm:text-lg font-bold text-white transition-all duration-200 group-hover:text-marigold group-hover:translate-x-0.5 break-all py-1.5"
                >
                  {profile.email}
                </a>
                <p className="mt-1 text-xs text-bone/50 transition-colors group-hover:text-bone/70">
                  Click to send or use the quick form on the right.
                </p>
              </GlassCard>
            </motion.div>

            {/* Location & Details Card with 3D Tilt & Pulse Icon */}
            <motion.div
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={viewport}
              variants={itemVariants}
              custom={{ delay: getStaggerDelay(1, 1) }}
            >
              <GlassCard
                tilt={true}
                glowColor="amber"
                maxTilt={5}
                className="group p-4 sm:p-5 space-y-3 min-w-0 transition-transform duration-300"
              >
                <div className="flex items-center gap-3 text-bone/80">
                  <div className="relative grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-marigold transition-all duration-300 group-hover:scale-110 group-hover:border-marigold/50 group-hover:bg-amber-400/10 shadow-[0_0_12px_rgba(240,166,58,0.15)]">
                    <MapPin size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-bone/50 uppercase tracking-wider">Location</div>
                    <div className="text-sm font-semibold text-bone truncate transition-colors duration-200 group-hover:text-amber-200">
                      {profile.location}
                    </div>
                  </div>
                </div>

                {profile.showPhone && (
                  <div className="flex items-center gap-3 text-bone/80">
                    <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-marigold transition-all duration-300 group-hover:scale-110 group-hover:border-marigold/50 group-hover:bg-amber-400/10">
                      <Phone size={17} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-bone/50 uppercase tracking-wider">Phone</div>
                      <div className="text-sm font-semibold text-bone transition-colors duration-200 group-hover:text-amber-200">
                        {profile.phone}
                      </div>
                    </div>
                  </div>
                )}
              </GlassCard>
            </motion.div>

            {/* Social Links List with 3D Tilt & Dynamic Slide Links */}
            <motion.div
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={viewport}
              variants={itemVariants}
              custom={{ delay: getStaggerDelay(2, 1) }}
            >
              <GlassCard
                tilt={true}
                glowColor="emerald"
                maxTilt={5}
                className="p-4 sm:p-5 min-w-0 transition-transform duration-300"
              >
                <h4 className="text-xs font-semibold uppercase tracking-wider text-bone/50 mb-3">
                  Professional Networks
                </h4>
                <ul className="space-y-2.5">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex min-h-[44px] items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-sm text-bone/85 transition-all duration-300 hover:border-marigold/50 hover:bg-white/[0.06] hover:translate-x-1 hover:text-white hover:shadow-[0_4px_16px_rgba(240,166,58,0.15)] active:scale-[0.98]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon size={16} className="shrink-0 text-marigold transition-transform duration-300 group-hover:scale-115" />
                          <span className="font-medium text-bone/90 group-hover:text-white transition-colors truncate">
                            {label === "Email" ? "Email Directly" : label}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-bone/45 group-hover:text-marigold transition-colors shrink-0">
                          <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity font-mono">Connect</span>
                          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          </div>

          {/* Typically responds badge - Perfectly aligned baseline with the right mailbox card */}
          <motion.div
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewport}
            variants={itemVariants}
            custom={{ delay: getStaggerDelay(3, 1) }}
            className="group flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:shadow-[0_0_20px_rgba(52,211,153,0.2)] mt-auto"
          >
            <span className="relative flex size-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate font-medium transition-colors group-hover:text-emerald-200">
              Typically responds within 24 hours
            </span>
          </motion.div>
        </div>

        {/* Right Column (7 cols): Glass Form with Rocket Dispatch & Success View */}
        <motion.div
          className="w-full min-w-0 lg:col-span-7 flex flex-col h-full"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={cardVariants}
          custom={{ delay: isMobile ? 0.06 : 0.12 }}
        >
          <GlassCard
            tilt={false}
            elevated={true}
            glowColor="amber"
            overflowVisible={true}
            className="p-5 sm:p-7 md:p-8 min-w-0 relative transition-all duration-300 h-full flex flex-col justify-between"
          >
            {/* Header */}
            <div className="mb-5 flex items-center gap-3.5 border-b border-white/10 pb-4">
              <div className="relative grid size-10 place-items-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-marigold shadow-[0_0_15px_rgba(240,166,58,0.25)] transition-transform duration-300 hover:scale-105">
                <MessageSquare size={19} className="relative z-10" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-bone/50">
                  Pre-fills your default email client with your message
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                /* Success State with Send Again Button to Re-Open Boxes */
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -15 }}
                  transition={{ duration: 0.35, ease: appleEase }}
                  className="flex-1 flex flex-col items-center justify-center text-center py-6 sm:py-8 px-2 sm:px-4"
                >
                  {/* Glowing Animated Celebration Checkmark */}
                  <div className="relative mb-4 grid size-14 place-items-center rounded-2xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.35)] animate-scale-in">
                    <CheckCircle2 size={34} className="text-emerald-400" />
                    <span className="absolute -top-1 -right-1 flex size-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex size-3 rounded-full bg-emerald-400" />
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    Message Dispatched!
                  </h3>

                  <p className="mt-2.5 max-w-md text-sm text-bone/70 leading-relaxed">
                    Thank you for reaching out, <span className="font-semibold text-marigold">{lastFormData.current?.name || "friend"}</span>! Your email client has been prepared with your message. I typically respond within 24 hours.
                  </p>

                  {/* Send Again Action Button to reopen all form input boxes */}
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="group inline-flex items-center justify-center gap-2 rounded-full py-3 px-7 text-sm font-semibold glass-btn-primary text-ink shadow-[0_0_25px_rgba(240,166,58,0.4)] hover:brightness-110 active:scale-95 transition-all duration-200 w-full sm:w-auto"
                    >
                      <RefreshCw size={14} className="transition-transform duration-500 group-hover:rotate-180" />
                      <span>Send Again</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Active Form View */
                <motion.form
                  key="form-container"
                  ref={formRef}
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1 flex flex-col justify-between space-y-4"
                >
                  {/* Error Message with Retry Action */}
                  {status === "error" && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300 backdrop-blur-md animate-fade">
                      <div className="flex items-center gap-2">
                        <AlertCircle size={14} className="shrink-0 text-rose-400" />
                        <span>{errorMessage || "Unable to dispatch message. Please check connection."}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="inline-flex items-center gap-1 font-semibold text-rose-200 underline underline-offset-2 hover:text-white transition-colors"
                      >
                        <RefreshCw size={11} /> Retry
                      </button>
                    </div>
                  )}

                  {/* Name Field (Empty Placeholder) */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-bone/70">
                        Your Name <span className="text-marigold">*</span>
                      </label>
                      {touched.name && !errors.name && (
                        <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 animate-scale-in">
                          <CheckCircle2 size={12} /> Valid
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={launchPhase === "igniting" || launchPhase === "launching"}
                        autoComplete="name"
                        aria-invalid={touched.name && !!errors.name}
                        aria-describedby={touched.name && errors.name ? "name-error" : undefined}
                        placeholder=""
                        className={`glass-input w-full rounded-xl px-4 py-3 text-base sm:text-sm placeholder:text-bone/40 disabled:opacity-60 transition-all duration-200 focus:ring-2 focus:ring-marigold/30 focus:border-marigold/70 focus:bg-white/[0.05] focus:shadow-[0_0_18px_rgba(240,166,58,0.2)] ${
                          touched.name && errors.name
                            ? "border-rose-500/70 bg-rose-950/20 text-white focus:border-rose-400"
                            : touched.name && !errors.name
                            ? "border-emerald-500/40 focus:border-emerald-400"
                            : ""
                        }`}
                      />
                    </div>
                    {touched.name && errors.name && (
                      <p id="name-error" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-400 animate-fade">
                        <AlertCircle size={12} className="shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Field (Empty Placeholder as Requested) */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-bone/70">
                        Your Email <span className="text-marigold">*</span>
                      </label>
                      {touched.email && !errors.email && (
                        <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 animate-scale-in">
                          <CheckCircle2 size={12} /> Valid
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={launchPhase === "igniting" || launchPhase === "launching"}
                        autoComplete="email"
                        aria-invalid={touched.email && !!errors.email}
                        aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                        placeholder=""
                        className={`glass-input w-full rounded-xl px-4 py-3 text-base sm:text-sm placeholder:text-bone/40 disabled:opacity-60 transition-all duration-200 focus:ring-2 focus:ring-marigold/30 focus:border-marigold/70 focus:bg-white/[0.05] focus:shadow-[0_0_18px_rgba(240,166,58,0.2)] ${
                          touched.email && errors.email
                            ? "border-rose-500/70 bg-rose-950/20 text-white focus:border-rose-400"
                            : touched.email && !errors.email
                            ? "border-emerald-500/40 focus:border-emerald-400"
                            : ""
                        }`}
                      />
                    </div>
                    {touched.email && errors.email && (
                      <p id="email-error" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-400 animate-fade">
                        <AlertCircle size={12} className="shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Message Field (No character counter in top right) */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-bone/70">
                        Message <span className="text-marigold">*</span>
                      </label>
                      {touched.message && !errors.message && (
                        <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 animate-scale-in">
                          <CheckCircle2 size={12} /> Valid
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={values.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={launchPhase === "igniting" || launchPhase === "launching"}
                        aria-invalid={touched.message && !!errors.message}
                        aria-describedby={touched.message && errors.message ? "message-error" : undefined}
                        placeholder="Tell me about your role, project, or collaboration idea..."
                        className={`glass-input w-full rounded-xl px-4 py-3 text-base sm:text-sm placeholder:text-bone/40 resize-y disabled:opacity-60 transition-all duration-200 focus:ring-2 focus:ring-marigold/30 focus:border-marigold/70 focus:bg-white/[0.05] focus:shadow-[0_0_18px_rgba(240,166,58,0.2)] ${
                          touched.message && errors.message
                            ? "border-rose-500/70 bg-rose-950/20 text-white focus:border-rose-400"
                            : touched.message && !errors.message
                            ? "border-emerald-500/40 focus:border-emerald-400"
                            : ""
                        }`}
                      />
                    </div>
                    {touched.message && errors.message && (
                      <p id="message-error" role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-400 animate-fade">
                        <AlertCircle size={12} className="shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button with 1-Sec Gas Ignition & Smooth Diagonal Blastoff */}
                  <div className="relative pt-1 min-h-[54px] flex items-center">
                    <div
                      className={`relative inline-flex items-center w-full sm:w-auto ${
                        launchPhase === "igniting"
                          ? "animate-rocket-ignite"
                          : launchPhase === "launching"
                          ? "animate-rocket-blastoff pointer-events-none"
                          : ""
                      }`}
                    >
                      {/* Thruster Flame & Gas Exhaust Emitter during ignition and blastoff */}
                      {(launchPhase === "igniting" || launchPhase === "launching") && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-12 top-1/2 -translate-y-1/2 z-0 flex items-center"
                        >
                          {/* Flame Plasma Cone */}
                          <div className="relative h-7 w-14 -scale-x-100 animate-thruster-pulse">
                            <svg viewBox="0 0 56 28" fill="none" className="h-full w-full drop-shadow-[0_0_14px_rgba(245,158,11,1)]">
                              <path d="M0 14 Q28 0 56 6 Q38 14 56 22 Q28 28 0 14 Z" fill="url(#thrusterGrad)" />
                              <path d="M10 14 Q32 5 48 9 Q35 14 48 19 Q32 23 10 14 Z" fill="#ffffff" opacity="0.9" />
                              <defs>
                                <linearGradient id="thrusterGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                                  <stop offset="0%" stopColor="#ffffff" />
                                  <stop offset="25%" stopColor="#fbbf24" />
                                  <stop offset="60%" stopColor="#f97316" />
                                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                            </svg>
                          </div>
                          {/* Drifting Gas Clouds & Embers */}
                          <span className="absolute -left-3 size-2.5 rounded-full bg-amber-400 blur-[1px] animate-spark-1" />
                          <span className="absolute -left-5 top-0 size-2 rounded-full bg-orange-400 blur-[1px] animate-spark-2" />
                          <span className="absolute -left-4 -bottom-1 size-3 rounded-full bg-amber-200 blur-[2px] animate-spark-3" />
                          <div className="absolute -left-8 top-1/2 -translate-y-1/2 size-12 rounded-full bg-gradient-to-l from-amber-500/40 via-orange-500/25 to-transparent blur-md animate-pulse" />
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={launchPhase === "igniting" || launchPhase === "launching"}
                        className={`group relative z-10 inline-flex items-center justify-center gap-2 rounded-full py-3 px-7 text-sm font-semibold transition-all duration-200 active:scale-95 disabled:pointer-events-none glass-btn-primary text-ink w-full sm:w-auto ${
                          launchPhase === "igniting" || launchPhase === "launching"
                            ? "rocket-launching-aura cursor-wait"
                            : "hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(240,166,58,0.45)]"
                        }`}
                      >
                        {launchPhase === "igniting" ? (
                          <>
                            <Rocket size={15} className="relative z-10 text-ink rotate-45 animate-pulse" />
                            <span className="relative z-10 text-ink font-semibold">Igniting...</span>
                          </>
                        ) : launchPhase === "launching" ? (
                          <>
                            <Rocket size={15} className="relative z-10 text-ink rotate-45" />
                            <span className="relative z-10 text-ink font-semibold">Blasting Off!</span>
                          </>
                        ) : (
                          <>
                            <Send size={15} className="relative z-10 text-ink transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                            <span className="relative z-10 text-ink font-semibold">Send Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}

export default memo(ContactComponent);
