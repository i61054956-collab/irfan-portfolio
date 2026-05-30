import { ArrowUp, Sparkles, Code } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-150 py-16 relative overflow-hidden">
      {/* Background soft glow lines */}
      <div className="absolute bottom-0 inset-x-0 h-[100px] bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 font-header">
        
        {/* Top block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-slate-150">
          <div>
            <a
              href="#"
              className="font-header font-extrabold text-2xl tracking-widest text-slate-800 block"
            >
              IRF<span className="text-indigo-650">AN</span>
            </a>
            <p className="text-xs text-slate-500 font-sans mt-2 max-w-sm leading-relaxed">
              Designing polished web platforms, custom AI integrations, and digital interactive systems directly to client desires.
            </p>
          </div>

          <div className="flex flex-wrap gap-8">
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block">Navigation</span>
              <ul className="space-y-1 text-sm text-slate-550 font-sans">
                <li><a href="#about" className="hover:text-indigo-600 transition-colors">About</a></li>
                <li><a href="#skills" className="hover:text-indigo-600 transition-colors">Skills</a></li>
                <li><a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a></li>
                <li><a href="#journey" className="hover:text-indigo-600 transition-colors">Journey</a></li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block">Operational Core</span>
              <ul className="space-y-1 text-sm text-slate-550 font-sans">
                <li><a href="#contact" className="hover:text-indigo-600 transition-colors">Direct Portal</a></li>
                <li><a href="mailto:i61054956@gmail.com" className="hover:text-indigo-600 transition-colors">Inquiries</a></li>
                <li className="text-slate-400">Time: India/Asia</li>
                <li className="text-slate-400">Status: Active</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom block */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-12">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <span className="font-sans text-xs text-slate-450">
              &copy; {currentYear !== 2026 ? "2026 - " + currentYear : "2026"} IRFAN. All Rights Reserved.
            </span>
            <span className="font-mono text-[9px] text-slate-400 tracking-wider uppercase flex items-center gap-1">
              <Code className="w-3 h-3 text-indigo-600" /> COMPILER ACTIVE ON VITE + REACT
            </span>
          </div>

          {/* Back to top anchor */}
          <button
            onClick={scrollToTop}
            className="group p-3 rounded-xl border border-slate-200 hover:border-indigo-300 bg-white text-slate-500 hover:text-indigo-600 hover:shadow-sm transition-all duration-300 flex items-center justify-center gap-2"
            aria-label="Back to top"
          >
            <span className="font-mono text-[10px] uppercase font-semibold tracking-wider">Top of Grid</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
