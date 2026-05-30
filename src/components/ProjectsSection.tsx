import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Sparkles, ArrowRight, X, Heart, Laptop, ShieldCheck } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [likedProjects, setLikedProjects] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedProjects(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleProjectClick = (project: Project) => {
    if (project.projectUrl && project.projectUrl !== "#") {
      window.open(project.projectUrl, "_blank");
    } else {
      setSelectedProject(project);
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white border-b border-slate-100">
      {/* Decorative Orbs */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-indigo-100/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-violet-100/15 blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col items-start font-header">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700 text-xs font-mono tracking-widest uppercase mb-4">
              <Laptop className="w-3.5 h-3.5 text-indigo-550" /> Engineering Showcase
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
              Selected <span className="text-indigo-650">Creations</span>
            </h2>
            <div className="h-1 w-20 bg-indigo-600 mt-4 rounded-full"></div>
          </div>
          <p className="text-slate-500 text-sm md:text-base max-w-md font-sans leading-relaxed">
            A selective visual window into truthful live platforms built directly to client desires and custom performance parameters.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => {
            const hasLiked = likedProjects[project.id];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => handleProjectClick(project)}
                className="group cursor-pointer relative rounded-3xl overflow-hidden glass-panel border border-slate-100 hover:border-indigo-200 transition-all duration-500 flex flex-col justify-between hover:shadow-md"
              >
                {/* Image Wrap */}
                <div className="relative aspect-video overflow-hidden border-b border-slate-100">
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors duration-500 z-10"></div>
                  <img
                    src={project.imageSrc}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-all duration-700 brightness-95 group-hover:brightness-100"
                  />
                  {/* Decorative Project Tags overlay */}
                  <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-1">
                    <span className="font-mono text-[9px] px-2.5 py-1 rounded-md bg-white/95 text-indigo-600 border border-indigo-150 backdrop-blur-md shadow-sm">
                      {project.subtitle}
                    </span>
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={(e) => toggleLike(project.id, e)}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 border border-slate-100 text-slate-400 hover:text-indigo-600 backdrop-blur-md transition-colors duration-200 shadow-sm"
                    aria-label={`Like ${project.title}`}
                  >
                    <Heart className={`w-4 h-4 ${hasLiked ? "fill-indigo-600 text-indigo-600" : ""}`} />
                  </button>
                </div>

                {/* Body Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-header font-bold text-2xl text-slate-800 group-hover:text-indigo-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-500 line-clamp-3 font-sans leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Metas */}
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    {/* Project stats overview */}
                    <div className="space-y-2 mb-6">
                      {project.stats?.slice(0, 2).map((st, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[11px] font-mono">
                          <span className="text-slate-400">{st.label}</span>
                          <span className="text-indigo-600 font-medium">{st.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 max-w-[70%]">
                        {project.tags.slice(0, 2).map((tg) => (
                          <span
                            key={tg}
                            className="text-[9.5px] font-mono text-slate-550 px-2 py-0.5 rounded bg-slate-50 border border-slate-100"
                          >
                            {tg}
                          </span>
                        ))}
                      </div>

                      {/* Action trigger */}
                      <span className="font-mono text-xs text-indigo-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                        {project.projectUrl && project.projectUrl !== "#" ? "Launch ↗" : "View →"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal for In-depth Project Inspection */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              ></motion.div>

              {/* Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative w-full max-w-4xl bg-white border border-slate-150 rounded-3xl overflow-hidden z-10 shadow-xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
              >
                {/* Visual Half */}
                <div className="w-full md:w-1/2 relative min-h-[250px] md:min-h-full">
                  <img
                    src={selectedProject.imageSrc}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900 md:from-transparent to-slate-900/30 md:to-transparent"></div>
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="font-mono text-xs text-indigo-100 tracking-wider font-semibold uppercase block mb-1">
                      {selectedProject.subtitle}
                    </span>
                    <h3 className="font-display font-extrabold text-3xl text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 left-4 z-30 p-2.5 rounded-full bg-white/90 border border-slate-100 text-slate-550 hover:text-indigo-600 transition-colors duration-200 block md:hidden"
                    aria-label="Close modal dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Specs Half */}
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-between bg-[#fafafa]">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 z-30 p-2.5 rounded-full bg-slate-100 border border-slate-200/50 text-slate-400 hover:text-slate-800 transition-colors duration-200 hidden md:block"
                    aria-label="Close modal dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="space-y-6">
                    <div>
                      <div className="font-mono text-[10px] text-indigo-600 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-indigo-500 animate-spin" style={{ animationDuration: '6s' }} /> Advanced Architecture Spec
                      </div>
                      <h4 className="font-header font-bold text-slate-800 text-lg">Project Paradigm</h4>
                      <p className="text-sm text-slate-500 font-sans mt-2 leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* High-Fidelity Specs Block */}
                    <div>
                      <h5 className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-3">
                        Project Performance Vectors
                      </h5>
                      <div className="bg-white rounded-2xl border border-slate-150 p-4 space-y-3 shadow-sm">
                        {selectedProject.stats?.map((stat, sIdx) => (
                           <div key={sIdx} className="flex justify-between items-center text-xs font-mono">
                            <span className="text-slate-400">{stat.label}</span>
                            <span className="text-indigo-650 font-medium">{stat.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tag Cloud */}
                    <div>
                      <h5 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-2">Developed Stack</h5>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] px-2.5 py-1 rounded bg-indigo-50 text-indigo-750 border border-indigo-100/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Links Row */}
                  <div className="mt-8 pt-6 border-t border-slate-150 flex gap-4">
                    <a
                      href={selectedProject.projectUrl || "#"}
                      className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-header font-bold text-sm tracking-wide text-center uppercase transition-all duration-300 hover:shadow-[0_4px_15px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Launch Concept <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={selectedProject.githubUrl || "#"}
                      className="p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-all duration-300 flex items-center justify-center bg-white shadow-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source code on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
