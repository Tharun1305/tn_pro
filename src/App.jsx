import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AmbientBackground from "./components/AmbientBackground";
import ScrollProgressBar from "./components/ScrollProgressBar";
import LiquidGlassThemeOverlay from "./components/LiquidGlassThemeOverlay";
import FullPageLoader from "./components/FullPageLoader";
import BackToTop from "./components/BackToTop";
import { ToastProvider } from "./components/Toast";
import { ThemeProvider } from "./context/ThemeContext";
import { experience } from "./data";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="relative min-h-screen min-h-[100dvh] w-full max-w-full overflow-x-clip selection:bg-amber-500/30 selection:text-white">
          {/* 1. Full-Page Initial Website Loader (TN. monogram + liquid progress) */}
          <FullPageLoader />

          {/* 2. Top-Page Reading Scroll Progress Indicator */}
          <ScrollProgressBar />

          {/* 3. iOS-Inspired Full-Screen Liquid Glass Theme Transition Wave */}
          <LiquidGlassThemeOverlay />

          {/* Accessible skip link */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-marigold focus:px-5 focus:py-2.5 focus:font-semibold focus:text-ink focus:shadow-2xl focus:outline-none"
          >
            Skip to content
          </a>

          {/* Atmospheric Liquid Glass Lighting & Starfield Canvas */}
          <AmbientBackground />

          {/* VisionOS Floating Navigation Bar */}
          <Navbar />

          {/* Main Content Sections */}
          <main id="main" tabIndex="-1" className="relative z-10 focus:outline-none">
            <Hero />
            <About />
            <Skills />
            <Projects />
            {experience.length > 0 && <Experience />}
            <Education />
            <Achievements />
            <Contact />
          </main>

          {/* Floating Quick Scroll to Top */}
          <BackToTop />

          {/* Liquid Glass Footer */}
          <Footer />
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}
