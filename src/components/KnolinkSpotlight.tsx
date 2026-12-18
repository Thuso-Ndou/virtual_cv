import { useState } from "react";
import {
  ExternalLink,
  Layers,
  CheckCircle2,
  Terminal,
  Cpu
} from "lucide-react";
import { Button } from "./ui/button";
import { WordReveal, Reveal, SpotlightCard } from "./ui/motion";
import {
  ApolemiaIcon,
  SomaIcon,
  HovierIcon,
} from "./icons/TechIcons";

export const KnolinkSpotlight = () => {
  const [activeTab, setActiveTab] = useState<"systems" | "thesis" | "research">("systems");

  const flagshipSystems = [
    {
      id: "apolemia",
      name: "APOLEMIA",
      category: "Backend & AI Platform",
      tagline: "The Understory backend platform: a console that reads like a field guide.",
      description: "A backend-as-a-service console for managed Postgres, authentication, object storage, realtime streams, and an AI Gateway with AI Endpoints and RAG Knowledge Bases. Every service, state, and migration is explained in plain language, with the raw SQL and technical truth one click away.",
      url: "https://apolemia.knolink.co.za",
      domain: "apolemia.knolink.co.za",
      icon: ApolemiaIcon,
      metrics: "Postgres 16 · AI Gateway · RAG",
    },
    {
      id: "soma",
      name: "SOMA",
      category: "Developer IDE & Tooling",
      tagline: "Developer IDE with compiler intelligence and AST parsing.",
      description: "A browser-native developer workspace integrating model intelligence directly into the development workflow. Studies how AI can maintain deep context across complex codebases through AST analysis.",
      url: "https://soma.knolink.co.za",
      domain: "soma.knolink.co.za",
      icon: SomaIcon,
      metrics: "AST parsing & WebAssembly sandboxing",
    },
    {
      id: "hovier",
      name: "HOVIER",
      category: "AI Interface & GenUI",
      tagline: "Clarity, on demand: a query-first planning canvas built on Apolemia.",
      description: "Turns natural-language budgets and constraints into adaptive South African workspaces with verified Rand receipts, multi-store grocery price matrices, flight comparisons, interactive maps, and live source snapshots.",
      url: "https://hovier.knolink.co.za",
      domain: "hovier.knolink.co.za",
      icon: HovierIcon,
      metrics: "GenUI · SSE · Verified Receipts",
    },
  ];

  const thesisLayers = [
    {
      num: "01",
      title: "How They Learn",
      desc: "Data engineering pipelines, structured taxonomies, document ingestion, and embedding generation that turn raw data into usable knowledge.",
    },
    {
      num: "02",
      title: "How They Reason",
      desc: "Retrieval-augmented generation, Knowledge Bases grounded in your documents, semantic vector search, and memory retrieval mechanisms.",
    },
    {
      num: "03",
      title: "How They Operate",
      desc: "Managed Postgres, authentication, object storage, realtime streams, and an AI Gateway: the backend ground products grow from (Apolemia).",
    },
    {
      num: "04",
      title: "How They Reach the World",
      desc: "Programmable endpoints, isolated sandbox runtimes, security gateways, and context-rich developer integrations (Soma).",
    },
  ];

  const researchStreams = [
    {
      code: "APOLEMIA",
      question: "“Can a backend console be powerful and still readable on day one?”",
      detail: "Plain-language migration letters, one concept per screen, ambient health signals, and an AI Seedling that drafts changes but never mutates state silently.",
    },
    {
      code: "SOMA IDE",
      question: "“How can models maintain deep context across complex codebases?”",
      detail: "Parsing hierarchical abstract syntax trees, synthesizing dependency contracts, and testing patches in WebAssembly sandboxes.",
    },
    {
      code: "HOVIER",
      question: "“How should AI interfaces structure real-time decisions instead of walls of text?”",
      detail: "Streaming Zod-validated generative UI blocks (budgets, price matrices, maps, and source-verified receipts) grounded in live local data.",
    },
  ];

  return (
    <section id="knolink" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-black scroll-mt-16">
      <div className="max-w-6xl mx-auto relative z-10 space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-white" />
            <span>RESEARCH & ENGINEERING COMPANY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
            <WordReveal text="Knolink: Systems Behind Intelligence" stagger={55} />
          </h2>

          <Reveal delay={120}>
            <p className="text-sm sm:text-base text-neutral-300 max-w-3xl mx-auto leading-relaxed">
              “Intelligence is a systems problem.” At Knolink, Thuso Ndou builds a readable backend &amp; AI platform with <a href="https://apolemia.knolink.co.za" target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-700 underline-offset-4 hover:text-white hover:decoration-white transition-colors">Apolemia</a>, context-aware developer workspaces with <a href="https://soma.knolink.co.za" target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-700 underline-offset-4 hover:text-white hover:decoration-white transition-colors">Soma</a>, and generative UI planning interfaces with <a href="https://hovier.knolink.co.za" target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-700 underline-offset-4 hover:text-white hover:decoration-white transition-colors">Hovier</a>.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              asChild
              className="bg-white hover:bg-neutral-200 text-black font-bold text-xs h-9 px-4 rounded-xl shadow-md"
            >
              <a href="https://knolink.co.za" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-black" />
                Visit knolink.co.za
              </a>
            </Button>
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-300 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-xl font-mono">
              3 Core Systems Live
            </span>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center">
          <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto p-1 rounded-2xl bg-neutral-900 border border-neutral-800 gap-1 sm:gap-0">
            <button
              onClick={() => setActiveTab("systems")}
              className={`px-2 sm:px-4 py-2.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-medium font-mono transition-all ${activeTab === "systems"
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-neutral-400 hover:text-white"
                }`}
            >
              <span className="sm:hidden">Systems (03)</span>
              <span className="hidden sm:inline">Flagship Systems (03)</span>
            </button>
            <button
              onClick={() => setActiveTab("thesis")}
              className={`px-2 sm:px-4 py-2.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-medium font-mono transition-all ${activeTab === "thesis"
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-neutral-400 hover:text-white"
                }`}
            >
              <span className="sm:hidden">Thesis (4)</span>
              <span className="hidden sm:inline">Systems Thesis (4 Layers)</span>
            </button>
            <button
              onClick={() => setActiveTab("research")}
              className={`px-2 sm:px-4 py-2.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-medium font-mono transition-all ${activeTab === "research"
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-neutral-400 hover:text-white"
                }`}
            >
              <span className="sm:hidden">Research</span>
              <span className="hidden sm:inline">Research Program</span>
            </button>
          </div>
        </div>

        {/* Dynamic Tab Content */}
        {activeTab === "systems" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 animate-fadeIn">
            {flagshipSystems.map((sys, idx) => {
              const Icon = sys.icon;
              return (
                <SpotlightCard
                  key={sys.id}
                  delay={idx * 90}
                  className="p-5 sm:p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 flex flex-col justify-between group shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 uppercase tracking-wider">
                        {sys.category}
                      </span>
                      <div className="p-2 rounded-lg border border-neutral-800 bg-neutral-900 text-white group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold font-display text-white group-hover:text-neutral-200 transition-colors">
                        {sys.name}
                      </h3>
                      <p className="text-xs font-mono text-neutral-400 mt-0.5">
                        {sys.tagline}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {sys.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-neutral-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-neutral-400">{sys.metrics}</span>
                      <a
                        href={sys.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:underline flex items-center gap-1 font-semibold shrink-0"
                      >
                        <span>{sys.domain}</span>
                        <ExternalLink className="w-3 h-3 text-white shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}

        {activeTab === "thesis" && (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 space-y-8 animate-fadeIn">
            <div className="max-w-3xl space-y-2 border-b border-neutral-800 pb-6">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold">
                02 / CORE ENGINEERING THESIS
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                “Intelligence is more than a model.”
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Models don&apos;t exist alone. Intelligence emerges from the interaction between compute, software, and real-world environments. At Knolink, we build across all four foundational layers:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {thesisLayers.map((layer) => (
                <div
                  key={layer.num}
                  className="p-5 rounded-xl bg-black border border-neutral-800 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                    <span>LAYER_{layer.num}</span>
                    <span className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <h4 className="text-base font-bold text-white font-display">
                    {layer.title}
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {layer.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "research" && (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 space-y-6 animate-fadeIn">
            <div className="border-b border-neutral-800 pb-4">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold">
                04 / RESEARCH PROGRAM
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
                We Build to Learn
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300">
                Building real software systems to explore fundamental questions in machine intelligence and AI engineering.
              </p>
            </div>

            <div className="divide-y divide-neutral-800">
              {researchStreams.map((stream, idx) => (
                <div key={idx} className="py-4 sm:py-5 grid sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-3">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-white">
                      {stream.code}
                    </span>
                  </div>
                  <div className="sm:col-span-5">
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {stream.question}
                    </h4>
                  </div>
                  <div className="sm:col-span-4">
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {stream.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
