import { motion } from "motion/react";
import { User, Cpu, Code2, Globe2, Sparkles, Binary } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function AboutSection() {
  const interests = [
    {
      title: "Computer Science",
      subtitle: "University Core Focus",
      desc: "Comprehensive structure in algorithm foundations, relational database configurations, and fundamental computational logic.",
      icon: Binary,
      color: "from-indigo-100/40 to-indigo-50/10",
    },
    {
      title: "Artificial Intelligence",
      subtitle: "Next-Gen Platforms",
      desc: "In-depth specialization with agent workflows, advanced model prompts, instant token contexts, and automated model interactions.",
      icon: Cpu,
      color: "from-violet-100/40 to-violet-50/10",
    },
    {
      title: "Web Technologies",
      subtitle: "Interactive Frameworks",
      desc: "Delivering modern reactive client portals using rapid styles, fluid user transitions, and robust SPA structures.",
      icon: Globe2,
      color: "from-sky-100/40 to-sky-50/10",
    },
    {
      title: "Client Customization",
      subtitle: "Bespoke Action Delivery",
      desc: "No locked rates or copy-pasted parameters. Every visual structure is built according to direct desires with highly flexible pricing.",
      icon: Sparkles,
      color: "from-indigo-100/40 to-slate-50/10",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white border-t border-b border-slate-100">
      {/* Background Ornaments */}
      <div className="absolute top-[30%] -right-20 w-80 h-80 rounded-full bg-indigo-150/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700 text-xs font-mono tracking-widest uppercase mb-4">
            <User className="w-3 h-3 text-indigo-500" /> Professional Identity
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Who Is <span className="text-indigo-600">IRFAN</span>?
          </h2>
          <div className="h-1 w-20 bg-indigo-600 mt-4 rounded-full"></div>
        </div>

        {/* Narrative & Graphic Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Text narrative */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl md:text-3xl font-header font-bold text-slate-800 tracking-tight">
              A Computer Science Student focused on the convergence of digital aesthetics and system intelligence.
            </h3>
            
            {PERSONAL_INFO.aboutDetailed.map((paragraph, idx) => (
              <p key={idx} className="text-slate-600 text-base md:text-lg leading-relaxed font-sans">
                {paragraph}
              </p>
            ))}

            {/* Quote Block */}
            <div className="p-6 rounded-2xl border-l-[3px] border-indigo-600 bg-indigo-50/40 backdrop-blur-md">
              <p className="font-header italic text-indigo-900 text-sm md:text-base leading-relaxed">
                "Computers should not just crunch equations; they must respond with elegant movement and dynamic grace. That is what divides utility developers from creative engineers."
              </p>
            </div>
          </div>

          {/* Generated Premium Image Graphic Block */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-panel rounded-3xl overflow-hidden p-3 aspect-square max-w-md mx-auto shadow-sm">
              <div className="w-full h-full rounded-2xl overflow-hidden relative border border-slate-100">
                <img
                  src="/src/assets/images/spatial_ai_grid_1780138170984.png"
                  alt="Spatial AI and Neural Grid Concept"
                  className="w-full h-full object-cover brightness-95 hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <h4 className="font-header font-bold text-white text-lg flex items-center gap-2">
                       Irfan's Space <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                     </h4>
                    <p className="text-xs text-indigo-300 font-mono mt-1">
                      ESTABLISHED 2026 / ASIA-PACIFIC
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Interests */}
        <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-8">
          Core Vectors Of Interest & Aptitude
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, i) => {
            const IconComponent = interest.icon;
            return (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group p-6 rounded-2xl glass-panel hover:border-indigo-300/50 hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${interest.color} flex items-center justify-center text-indigo-650 group-hover:text-indigo-600 transition-colors duration-300 mb-6 border border-indigo-100/30`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="font-mono text-[10.5px] text-indigo-600 font-bold uppercase tracking-widest leading-none mb-1">
                  {interest.subtitle}
                </div>
                <h4 className="font-header font-bold text-lg text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors duration-200">
                  {interest.title}
                </h4>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  {interest.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
