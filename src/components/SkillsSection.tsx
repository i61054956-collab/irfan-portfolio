import { useState } from "react";
import { motion } from "motion/react";
import { 
  Code2, 
  FileJson, 
  Cpu, 
  Compass, 
  Layers, 
  Sparkles, 
  Laptop, 
  Terminal, 
  Settings, 
  Info 
} from "lucide-react";
import { SKILLS } from "../data";

// Custom Icon Map matching data.ts
const iconMap: Record<string, any> = {
  Code2,
  FileJson,
  Cpu,
  Compass,
  Layers,
  Sparkles
};

export default function SkillsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Expanded toolkits mapping for additional high-fidelity visuals
  const toolkits: Record<string, string[]> = {
    "Web Development": ["TypeScript", "React 19", "TailwindCSS v4", "Vite Engine", "Custom Contexts", "Mobile-First UI"],
    "Python Automation": ["Custom APIs", "FastAPI setup", "Scraping scripts", "Task triggers", "System utilities"],
    "AI Platform Integration": ["OpenAI Assist", "Gemini API", "Prompt Pipelines", "Adaptive Context", "Chaining Models"],
    "UI Design": ["Spacious Margins", "Clean Bento Grids", "Glass Panels", "Smooth animations", "Responsive logic"],
    "Problem Solving": ["Precise debugging", "Iterative logic flows", "Data structures", "Operational pathways"],
    "Client Customized Solutions": ["Budget Tailored", "Varied charges", "Dynamic requirements", "Custom features"]
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-50 border-b border-slate-150">
      {/* Decorative cyber grids and glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(99,102,241,0.03),transparent)] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700 text-xs font-mono tracking-widest uppercase mb-4">
            <Cpu className="w-3.5 h-3.5 text-indigo-550" /> Capabilities Deck
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Premium <span className="text-indigo-650">Skill Arc</span>
          </h2>
          <div className="h-1 w-20 bg-indigo-600 mt-4 rounded-full"></div>
          <p className="text-slate-500 mt-4 text-sm md:text-base max-w-xl">
            A breakdown of core systems, logic ecosystems, and aesthetic concepts engineered to performance-ready specifications.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, index) => {
            const IconComp = iconMap[skill.iconName] || Code2;
            const isHovered = hoveredIndex === index;
            const relatedTools = toolkits[skill.name] || [];

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative rounded-2xl glass-panel p-6 border border-slate-100 hover:border-indigo-200 transition-all duration-500 hover:shadow-md"
              >
                {/* Background active accent element */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Top block */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100/50 text-indigo-650 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-sm">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-sm text-indigo-650 font-semibold tracking-wider">
                        {skill.percentage}%
                      </span>
                    </div>

                    {/* Meta info */}
                    <span className="font-mono text-[9px] text-slate-400 tracking-widest uppercase">
                      {skill.category}
                    </span>
                    <h3 className="font-header font-bold text-xl text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors duration-200">
                      {skill.name}
                    </h3>
                    <p className="mt-3 text-xs md:text-sm text-slate-550 leading-relaxed font-sans">
                      {skill.description}
                    </p>
                  </div>

                  {/* Meter layout and related badges */}
                  <div className="mt-6">
                    {/* Progress slider line */}
                    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mb-5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-indigo-600 to-indigo-450"
                      ></motion.div>
                    </div>

                    {/* Tech Badges Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {relatedTools.map((tool) => (
                        <span 
                          key={tool}
                          className="font-mono text-[9.5px] px-2 py-0.5 rounded-md bg-white border border-slate-100 text-slate-500 group-hover:text-indigo-750 group-hover:border-indigo-100 transition-all duration-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Visual Deck Terminal Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-panel rounded-2xl border border-slate-150 p-5 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-50/70 flex items-center justify-center text-indigo-600 border border-indigo-100">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-header font-semibold text-slate-800 text-sm">
                Commitment to Constant Growth
              </h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Currently specializing in advanced OpenAI Assistant API actions and streamlined client styling schemas.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-indigo-700 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping"></span>
            ACTIVE RESUME & SKILL MATRIX UPDATED FOR 2026
          </div>
        </motion.div>

      </div>
    </section>
  );
}
