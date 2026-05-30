import { motion } from "motion/react";
import { ArrowRight, Cpu, Sparkles, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function HeroSection() {
  const letters = Array.from(PERSONAL_INFO.name);

  // Stagger configurations for letter reveal
  const containerVars = {
    before: {},
    after: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };

  const letterVars = {
    before: { opacity: 0, y: 80, scale: 0.8 },
    after: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#fafafa] px-6 pt-24 pb-12"
    >
      {/* Cinematic Ambient Background Blurs (Bright Theme) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[15%] left-[20%] w-72 md:w-[600px] h-72 md:h-[600px] rounded-full bg-indigo-100/40 blur-[100px] md:blur-[220px] animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] right-[15%] w-60 md:w-[500px] h-60 md:h-[500px] rounded-full bg-violet-100/30 blur-[80px] md:blur-[180px]"></div>
        {/* Subtle geometric grid lines */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(0,0,0,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.8)_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px]"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-100 bg-indigo-50/60 text-indigo-600 text-xs font-mono tracking-widest uppercase mb-8 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          Portfolio Conceptualized For 2026
        </motion.div>

        {/* Large Cinematic Header */}
        <motion.div
          variants={containerVars}
          initial="before"
          animate="after"
          className="flex justify-center select-none"
        >
          {letters.map((char, index) => (
            <motion.h1
              key={index}
              variants={letterVars}
              className="text-7xl sm:text-8xl md:text-[10rem] font-display font-extrabold tracking-tighter text-slate-900 hover:text-indigo-600 transition-colors duration-300 drop-shadow-[0_4px_24px_rgba(99,102,241,0.06)] scroll-m-20"
            >
              {char}
            </motion.h1>
          ))}
        </motion.div>

        {/* Dynamic Subtitle */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-6 text-lg sm:text-2xl font-header font-medium tracking-widest text-indigo-600"
        >
          {PERSONAL_INFO.title}
        </motion.h2>

        {/* Description Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-slate-650 font-sans leading-relaxed text-center"
        >
          {PERSONAL_INFO.tagline}. {PERSONAL_INFO.description}
        </motion.p>

        {/* Futuristic Interactive CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 relative z-20 w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-750 font-header font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            Explore Projects <ArrowRight className="w-4 h-4 text-white" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-header font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
          >
            Get In Touch <Terminal className="w-4 h-4 text-indigo-600" />
          </a>
        </motion.div>

        {/* High-Fidelity Stats Counter Blocks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-20 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {PERSONAL_INFO.stats.map((stat, i) => (
            <div
              key={i}
              className="glass-panel p-6 rounded-2xl border border-slate-100 flex flex-col justify-center items-center hover:border-indigo-200 transition-all duration-300 shadow-sm"
            >
              <div className="font-display font-extrabold text-2xl md:text-3xl text-gradient-accent">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-[10px] text-slate-550 uppercase tracking-widest text-center leading-normal">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Futuristic Scroll Indicator Accent */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 invisible md:visible"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-indigo-500 to-transparent"></div>
        <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase">
          SCROLL
        </span>
      </motion.div>
    </section>
  );
}
