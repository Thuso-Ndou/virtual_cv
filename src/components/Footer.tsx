import { Github, Linkedin, ExternalLink, ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-neutral-800 py-12 px-4 sm:px-6 lg:px-8 text-xs font-mono text-neutral-400">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-1.5">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-white font-bold font-display text-base">
              <span>Thuso Ndou</span>
              <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">
                Data Engineer & Founder
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Data Engineer @ Wits Enterprise • Founder of <a href="https://knolink.co.za" target="_blank" rel="noopener noreferrer" className="text-white hover:text-neutral-300 underline font-medium">Knolink</a> • BSc IT @ NWU.
            </p>
          </div>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Thuso-Ndou"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/thuso-ndou-511371251"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
              title="Scroll to Top"
              aria-label="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Thuso Ndou. Engineered with React, TypeScript & Tailwind CSS.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1.5">
            <a href="https://knolink.co.za" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              knolink.co.za
            </a>
            <span>•</span>
            <a href="mailto:thuso@knolink.co.za" className="text-white hover:underline transition-colors">
              thuso@knolink.co.za
            </a>
            <span>•</span>
            <a href="mailto:thusondou30@gmail.com" className="hover:text-white transition-colors">
              thusondou30@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
