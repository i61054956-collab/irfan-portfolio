import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Terminal, Cpu, Database, Activity } from "lucide-react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import JourneySection from "./components/JourneySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);

  const preloaderSteps = [
    { text: "INITIALIZING MODULAR DESIGN SYSTEMS", icon: Activity },
    { text: "INJECTING HIGH-CONTRAST INDIGO TYPOGRAPHY", icon: Sparkles },
    { text: "ESTABLISHING OPENAI FRAMEWORKS", icon: Cpu },
    { text: "RENDERING STABLE PORTFOLIO CONTAINER", icon: Database },
  ];

  // Progressive loader steps animation
  useEffect(() => {
    if (loadingStep < preloaderSteps.length) {
      const timer = setTimeout(() => {
        setLoadingStep((prev) => prev + 1);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        setIsLoading(false);
      }, 600);
      return () => clearTimeout(finishTimer);
    }
  }, [loadingStep]);

  return (
    <div className="bg-white text-slate-800 font-sans selection:bg-indigo-600 selection:text-white antialiased overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* Cinematic Preloader Backdrop */
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 bg-slate-50 flex flex-col justify-center items-center px-6 overflow-hidden"
          >
            {/* Soft geometric grid patterns */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(99,102,241,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.06)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

            <div className="max-w-md w-full relative z-10 flex flex-col items-center">
              {/* Spinning core */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="w-16 h-16 rounded-full border-2 border-indigo-200 border-t-indigo-600 flex items-center justify-center mb-8 shadow-sm bg-white"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center border border-indigo-100">
                  <Terminal className="w-4 h-4 text-indigo-600 animate-pulse" />
                </div>
              </motion.div>

              {/* Branding Header */}
              <h2 className="font-header font-extrabold text-3xl tracking-widest text-slate-800 mb-2">
                IRF<span className="text-indigo-600">AN</span>
              </h2>
              <p className="font-mono text-[9px] text-indigo-600/70 uppercase tracking-widest mb-10">
                SYSTEM LOADER V2.0.26
              </p>

              {/* Console log box */}
              <div className="w-full bg-white rounded-2xl border border-slate-150 p-5 space-y-3 font-mono text-[10px] text-slate-400 text-left min-h-[148px] shadow-sm">
                {preloaderSteps.slice(0, loadingStep).map((step, idx) => {
                  const StepIcon = step.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-2.5 text-slate-700"
                    >
                      <span className="text-indigo-650 font-bold">[OK]</span>
                      <span className="flex-1 tracking-wide">{step.text}</span>
                      <StepIcon className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                    </motion.div>
                  );
                })}
                {loadingStep < preloaderSteps.length && (
                  <div className="flex items-center gap-2 text-indigo-600 animate-pulse font-bold">
                    <span>❯</span>
                    <span className="text-slate-400">RESOLVING CHANNEL PROTOCOLS...</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Actual Portfolio Layout */
          <motion.div
            key="portfolio-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Glowing Accent Top Decorator */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[80%] h-[300px] bg-gradient-to-b from-indigo-400/10 to-transparent blur-[120px] pointer-events-none z-0"></div>

            <Header />

            <main className="relative">
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <JourneySection />
              <ContactSection />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
