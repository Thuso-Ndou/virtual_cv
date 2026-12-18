import { Button } from "./ui/button";
import { ArrowDown, Github, Linkedin, Layers, Code2, Database, ExternalLink, GraduationCap, Network } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { InteractiveTerminal } from "./InteractiveTerminal";
import avatarImg from "../assets/avatar.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-[100svh] relative pt-24 sm:pt-28 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-start lg:justify-center overflow-x-clip bg-black cyber-grid"
    >
      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto space-y-8 sm:space-y-12">
        {/* Split Hero Grid: Left Narrative + Right Live Interactive Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-center">
          {/* Left Column: Core Identity & Narrative (7 cols) */}
          <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 px-3 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full bg-neutral-900 border border-neutral-800 text-[11px] sm:text-xs font-mono max-w-full">
              <span className="text-neutral-300">Data Engineer @ Wits Enterprise</span>
              <span className="text-neutral-600">/</span>
              <span className="text-white font-medium">Founder of Knolink</span>
            </div>

            {/* Avatar + Main Headline */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-4 sm:gap-6">
                <Avatar className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 border-2 border-neutral-600 ring-4 ring-neutral-900/90 shadow-2xl shrink-0">
                  <AvatarImage
                    src={avatarImg}
                    alt="Thuso Ndou"
                    className="object-cover object-top"
                  />
                  <AvatarFallback className="text-lg sm:text-xl font-bold bg-neutral-900 text-white">TN</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
                    Thuso Ndou
                  </h1>
                  <p className="text-[11px] sm:text-sm font-mono text-neutral-400 mt-1 leading-snug">
                    Data Engineering • Software Engineering • AI Systems
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1 max-w-2xl">
                <p className="text-[13px] sm:text-base text-neutral-300 leading-relaxed font-normal">
                  I build data and software systems at the intersection of data engineering, artificial intelligence, and cloud infrastructure. As a{" "}
                  <span className="text-white">Data Engineer at Wits Enterprise</span>, I work on the Dark Room projects, a Wits × merSETA partnership, building skills-mapping taxonomies with ESCO and OFO. As Founder &amp; Software Developer at{" "}
                  <a
                    href="https://knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-neutral-300 transition-colors"
                  >
                    Knolink
                  </a>
                  , I build{" "}
                  <a
                    href="https://apolemia.knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-neutral-300 transition-colors"
                  >
                    Apolemia
                  </a>{" "}
                  (a backend &amp; AI platform for Postgres, auth, storage, and RAG),{" "}
                  <a
                    href="https://soma.knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-neutral-300 transition-colors"
                  >
                    Soma
                  </a>{" "}
                  (developer IDE &amp; tooling), and{" "}
                  <a
                    href="https://hovier.knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-neutral-300 transition-colors"
                  >
                    Hovier
                  </a>{" "}
                  (generative UI planning canvas).
                </p>
                <p className="text-xs sm:text-sm text-neutral-400 font-mono">
                  BSc IT, North-West University (graduate) • BSc (Hons) Data Science, Eduvos (incomplete)
                </p>
              </div>
            </div>

            {/* CTAs & Social Connections */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
              <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <Button
                  size="default"
                  className="bg-white hover:bg-neutral-200 text-black font-bold text-xs h-11 sm:h-10 px-3 sm:px-5 rounded-xl shadow-md whitespace-nowrap"
                  onClick={() => scrollToSection("knolink")}
                >
                  <Layers className="w-3.5 h-3.5 mr-1.5 text-black shrink-0" />
                  Explore Knolink
                </Button>

                <Button
                  size="default"
                  variant="outline"
                  className="bg-neutral-900 border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800 text-white text-xs h-11 sm:h-10 px-3 sm:px-4 rounded-xl whitespace-nowrap"
                  onClick={() => scrollToSection("projects")}
                >
                  <Code2 className="w-3.5 h-3.5 mr-1.5 text-neutral-400 shrink-0" />
                  View Projects
                </Button>
              </div>

              <div className="grid grid-cols-3 sm:flex items-center gap-2 w-full sm:w-auto sm:pl-1">
                <a
                  href="https://github.com/Thuso-Ndou"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 sm:h-auto p-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 sm:text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors text-xs font-mono"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/thuso-ndou-511371251"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 sm:h-auto p-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 sm:text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors text-xs font-mono"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">LinkedIn</span>
                </a>
                <a
                  href="https://knolink.co.za"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 sm:h-auto p-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 sm:text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors text-xs font-mono"
                  title="Knolink Production"
                  aria-label="Knolink Production"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">Knolink</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Console & Sandbox (5 cols) */}
          <div className="min-w-0 lg:col-span-5 w-full">
            <InteractiveTerminal />
          </div>
        </div>

        {/* Bottom Horizontal Engineering Stat Bar */}
        <div className="pt-6 sm:pt-8 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-left">
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 transition-colors">
            <div className="flex items-center gap-2 text-white mb-1 font-mono">
              <Network className="w-4 h-4 text-neutral-400 shrink-0" />
              <span className="text-lg sm:text-xl font-bold text-white">ESCO × OFO</span>
            </div>
            <p className="text-xs font-semibold text-neutral-300">Data Engineer @ Wits Enterprise</p>
            <p className="text-[11px] text-neutral-500 font-mono">Skills Taxonomies • Wits × merSETA</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 transition-colors">
            <div className="flex items-center gap-2 text-white mb-1 font-mono">
              <Database className="w-4 h-4 text-neutral-400 shrink-0" />
              <span className="text-lg sm:text-xl font-bold text-white">AI + Cloud</span>
            </div>
            <p className="text-xs font-semibold text-neutral-300">AI &amp; Cloud Systems</p>
            <p className="text-[11px] text-neutral-500 font-mono">Azure &bull; Postgres &bull; OpenAI</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 transition-colors">
            <div className="flex items-center gap-2 text-white mb-1 font-mono">
              <GraduationCap className="w-4 h-4 text-neutral-400 shrink-0" />
              <span className="text-lg sm:text-xl font-bold text-white">BSc IT</span>
            </div>
            <p className="text-xs font-semibold text-neutral-300">North-West University</p>
            <p className="text-[11px] text-neutral-500 font-mono">+ Data Science Honours coursework</p>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="text-center pt-2">
          <button
            onClick={() => scrollToSection("knolink")}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-white transition-colors"
          >
            <span>Explore Architecture</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
