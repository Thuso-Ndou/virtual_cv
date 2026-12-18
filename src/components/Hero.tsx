import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Terminal } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { InteractiveTerminal } from "./InteractiveTerminal";
import { WordReveal, Reveal } from "./ui/motion";
import avatarImg from "../assets/avatar.jpg";

function useSastClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-ZA", {
        timeZone: "Africa/Johannesburg",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

const Hero = () => {
  const sastTime = useSastClock();

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-[100svh] relative pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-x-clip bg-black"
    >
      {/* Subtle overhead ambient light — depth without a grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(255, 255, 255, 0.055), transparent 72%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between gap-10 sm:gap-12">
        {/* Top Engineering Telemetry Bar */}
        <Reveal
          immediate
          delay={20}
          y={10}
          className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-800/80 text-[11px] font-mono text-neutral-500"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-neutral-600">00</span>
            <span className="text-neutral-700">/</span>
            <span className="text-neutral-300 tracking-wider uppercase">Systems Engineer</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 ml-2 pl-3 border-l border-neutral-800 text-neutral-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Wits Enterprise &bull; Knolink</span>
            </span>
          </div>

          <div className="flex items-center gap-3 tabular-nums">
            <span className="hidden md:inline text-neutral-500">GAUTENG, ZA</span>
            <span className="hidden md:inline text-neutral-700">/</span>
            <span className="text-neutral-300">
              {sastTime ? `${sastTime} SAST` : "UTC+2"}
            </span>
          </div>
        </Reveal>

        {/* Main Asymmetric Engineering Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto">
          {/* Left Column: Architectural Identity & Spec Sheet (7 cols) */}
          <div className="min-w-0 lg:col-span-7 space-y-6 sm:space-y-7 text-left">
            {/* Compact Identity Lockup */}
            <Reveal immediate delay={70} y={12} className="flex items-center gap-4">
              <Avatar className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-neutral-700 ring-2 ring-neutral-900 shadow-2xl shrink-0">
                <AvatarImage
                  src={avatarImg}
                  alt="Thuso Ndou"
                  className="object-cover object-top"
                />
                <AvatarFallback className="rounded-2xl text-base font-bold bg-neutral-900 text-white">
                  TN
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-display font-bold text-white tracking-tight">
                  Thuso Ndou
                </p>
                <p className="text-[11px] sm:text-xs font-mono text-neutral-400 truncate">
                  Data Engineering &middot; Software Engineering &middot; AI Systems
                </p>
              </div>
            </Reveal>

            {/* Primary Architectural Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-display font-bold tracking-[-0.03em] leading-[1.06] text-white">
                <WordReveal
                  text="Engineering data pipelines, cloud platforms & AI systems."
                  immediate
                  delay={110}
                  stagger={50}
                />
              </h1>

              <Reveal immediate delay={260} y={14}>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
                  Data Engineer at{" "}
                  <span className="text-neutral-200 font-medium">Wits Enterprise</span>{" "}
                  working on the Wits &times; merSETA Dark Room skills-mapping taxonomies (ESCO &amp; OFO). Founder of{" "}
                  <a
                    href="https://knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline decoration-neutral-700 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    Knolink
                  </a>
                  , where I build{" "}
                  <a
                    href="https://apolemia.knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline decoration-neutral-700 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    Apolemia
                  </a>
                  ,{" "}
                  <a
                    href="https://soma.knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline decoration-neutral-700 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    Soma
                  </a>
                  , and{" "}
                  <a
                    href="https://hovier.knolink.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline decoration-neutral-700 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    Hovier
                  </a>
                  .
                </p>
              </Reveal>
            </div>

            {/* Minimal Hairline Spec Row (No Bulky Boxes) */}
            <Reveal
              immediate
              delay={330}
              y={14}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 py-4 border-y border-neutral-800/80"
            >
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-500">
                  Role
                </p>
                <p className="text-xs sm:text-sm font-medium text-white">
                  Data Engineer
                </p>
                <p className="text-[11px] font-mono text-neutral-500">
                  Wits Enterprise &middot; ESCO / OFO
                </p>
              </div>

              <div className="space-y-0.5 sm:border-l sm:border-neutral-800/80 sm:pl-6">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-500">
                  Knolink Lab
                </p>
                <p className="text-xs sm:text-sm font-medium text-white">
                  3 Live Systems
                </p>
                <p className="text-[11px] font-mono text-neutral-500">
                  Apolemia &middot; Soma &middot; Hovier
                </p>
              </div>

              <div className="space-y-0.5 sm:border-l sm:border-neutral-800/80 sm:pl-6">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-500">
                  Education
                </p>
                <p className="text-xs sm:text-sm font-medium text-white">
                  BSc IT, NWU
                </p>
                <p className="text-[11px] font-mono text-neutral-500">
                  + Data Science Hons coursework
                </p>
              </div>
            </Reveal>

            {/* Primary Actions & Direct Links */}
            <Reveal
              immediate
              delay={400}
              y={14}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1"
            >
              <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
                <Button
                  size="default"
                  className="bg-white hover:bg-neutral-200 text-black font-semibold text-xs h-11 sm:h-10 px-4 sm:px-5 rounded-xl shadow-md whitespace-nowrap group"
                  onClick={() => scrollToSection("knolink")}
                >
                  <span>Explore Knolink</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Button>

                <Button
                  size="default"
                  variant="outline"
                  className="bg-transparent border-neutral-800 hover:border-neutral-500 hover:bg-neutral-900 text-white text-xs h-11 sm:h-10 px-4 sm:px-5 rounded-xl whitespace-nowrap"
                  onClick={() => scrollToSection("projects")}
                >
                  <Terminal className="w-3.5 h-3.5 mr-1.5 text-neutral-400 shrink-0" />
                  View Systems
                </Button>
              </div>

              <div className="flex items-center gap-2 sm:ml-2 sm:pl-4 sm:border-l sm:border-neutral-800/80">
                <a
                  href="https://github.com/Thuso-Ndou"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none h-10 px-3 flex items-center justify-center gap-1.5 rounded-xl border border-neutral-800/90 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-950 transition-colors text-xs font-mono"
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
                  className="flex-1 sm:flex-none h-10 px-3 flex items-center justify-center gap-1.5 rounded-xl border border-neutral-800/90 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-950 transition-colors text-xs font-mono"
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
                  className="flex-1 sm:flex-none h-10 px-3 flex items-center justify-center gap-1.5 rounded-xl border border-neutral-800/90 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-950 transition-colors text-xs font-mono"
                  title="knolink.co.za"
                  aria-label="knolink.co.za"
                >
                  <span>knolink.co.za</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Precision-Framed Interactive Console (5 cols) */}
          <Reveal immediate delay={200} y={20} className="min-w-0 lg:col-span-5 w-full">
            <div className="relative p-2 sm:p-3">
              {/* Architectural corner registration marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-0 left-0 font-mono text-[11px] leading-none text-neutral-700"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-0 right-0 font-mono text-[11px] leading-none text-neutral-700"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-0 left-0 font-mono text-[11px] leading-none text-neutral-700"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-0 right-0 font-mono text-[11px] leading-none text-neutral-700"
              >
                +
              </span>

              <InteractiveTerminal />
            </div>
          </Reveal>
        </div>

        {/* Bottom Hairline Stack & Scroll Bar */}
        <Reveal
          immediate
          delay={460}
          y={10}
          className="pt-4 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-neutral-500"
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="text-neutral-600 uppercase tracking-wider">Stack</span>
            <span className="text-neutral-700">/</span>
            <span className="text-neutral-400">TypeScript</span>
            <span className="text-neutral-700">&middot;</span>
            <span className="text-neutral-400">Python</span>
            <span className="text-neutral-700">&middot;</span>
            <span className="text-neutral-400">Rust</span>
            <span className="text-neutral-700">&middot;</span>
            <span className="text-neutral-400">PostgreSQL</span>
            <span className="text-neutral-700">&middot;</span>
            <span className="text-neutral-400">Next.js</span>
            <span className="text-neutral-700">&middot;</span>
            <span className="text-neutral-400">Azure</span>
          </div>

          <button
            onClick={() => scrollToSection("knolink")}
            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors group"
          >
            <span>Explore Architecture</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
