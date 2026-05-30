import { useState } from "react";
import { motion } from "motion/react";
import { Terminal, Globe, Award, Zap, Compass, Star } from "lucide-react";
import { TIMELINE } from "../data";

// Type-safe map for timeline achievements
const iconMap: Record<string, any> = {
  Terminal,
  Globe,
  ShieldAlert: Award, // Mapping ShieldAlert to an Award template for a look of high-achievement
  Zap,
};

export default function JourneySection() {
  const [activeIndex, setActiveIndex] = useState<number>(2); // Set current active milestone (Mastering AI Platforms)

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-white border-b border-slate-100">
      {/* Absolute Grid overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_30%,rgba(99,102,241,0.02),transparent)] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20 font-header">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700 text-xs font-mono tracking-widest uppercase mb-4">
            <Compass className="w-3.5 h-3.5 text-indigo-500 animate-spin" style={{ animationDuration: '8s' }} /> Architectural History
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            The Digital <span className="text-indigo-650">Journey</span>
          </h2>
          <div className="h-1 w-20 bg-indigo-600 mt-4 rounded-full"></div>
          <p className="text-slate-500 mt-4 text-sm md:text-base max-w-xl">
            A linear progression detailing the milestones, breakthroughs, and technology transitions shaping Irfan's skillset.
          </p>
        </div>

        {/* Timeline Path Structure */}
        <div className="relative">
          {/* Vertical central glowing baseline axis */}
          <div className="absolute left-6 md:left-1/2 top-2 bottom-2 w-[2px] bg-slate-100 pointer-events-none transform -translate-x-1/2">
            <div className="h-full w-full bg-gradient-to-b from-indigo-500 via-indigo-600 to-transparent opacity-40"></div>
          </div>

          <div className="space-y-12 md:space-y-16">
            {TIMELINE.map((event, index) => {
              const IconComponent = iconMap[event.iconName] || Star;
              const isEven = index % 2 === 0;
              const isActive = index === activeIndex;

              return (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex flex-col md:flex-row items-start md:items-center cursor-pointer group ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Milestones Dot Anchor */}
                  <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
                    <div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
                        isActive 
                          ? "bg-indigo-650 text-white border-transparent shadow-[0_4px_15px_rgba(99,102,241,0.3)] rotate-12 scale-110" 
                          : "bg-slate-50 text-slate-400 border-slate-200 group-hover:border-indigo-300 group-hover:text-indigo-605"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Spacer for asymmetry on Desktop */}
                  <div className="hidden md:block md:w-1/2"></div>

                  {/* Content card on alternate sides */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-10">
                    <div 
                      className={`relative p-6 md:p-8 rounded-2xl border transition-all duration-500 glass-panel hover:shadow-md ${
                        isActive 
                          ? "border-indigo-200 bg-indigo-50/25" 
                          : "border-slate-100 hover:border-slate-200 bg-white/70"
                      }`}
                    >
                      {/* Interactive glowing strip on item active */}
                      {isActive && (
                        <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-indigo-600 to-indigo-400 rounded-l-2xl"></div>
                      )}

                      <span className={`font-mono text-xs font-bold leading-none tracking-widest uppercase ${
                        isActive ? "text-indigo-600" : "text-slate-400"
                      }`}>
                        {event.year}
                      </span>
                      <h3 className="font-header font-bold text-xl md:text-2xl text-slate-900 mt-1 group-hover:text-indigo-605 transition-colors duration-200">
                        {event.title}
                      </h3>
                      <p className="mt-3 text-xs md:text-sm text-slate-500 leading-relaxed font-sans">
                        {event.description}
                      </p>

                      {/* Display a special dynamic state badge */}
                      {isActive && (
                        <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-50 border border-indigo-100 text-[9.5px] font-mono text-indigo-700 uppercase tracking-widest animate-pulse">
                          Active Phase Focus
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing micro-statement */}
        <div className="mt-20 text-center flex flex-col items-center">
          <div className="h-[40px] w-[1px] bg-gradient-to-b from-indigo-550 to-transparent"></div>
          <p className="font-mono text-xs text-slate-400 tracking-wider uppercase mt-4">
            Next Level Commenced — What follows is future expansion.
          </p>
        </div>

      </div>
    </section>
  );
}
