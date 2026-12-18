import { useState } from "react";
import { Button } from "./ui/button";
import { WordReveal, Reveal, SpotlightCard } from "./ui/motion";
import {
  ExternalLink,
  Github,
  Layers,
  Zap,
  ShoppingCart,
  Binary,
  CheckCircle2,
  Terminal,
  ArrowUpRight,
  Activity,
  Cpu,
  ShieldCheck,
  Flame
} from "lucide-react";
import {
  ReactIcon,
  TypeScriptIcon,
  RustIcon,
  PythonIcon,
  NodeIcon,
  NextJsIcon,
  TailwindIcon,
  PineconeIcon,
  OpenAIIcon,
  MongoDbIcon,
  StripeIcon,
  WasmIcon,
  FirebaseIcon,
  KnolinkIcon,
  ApolemiaIcon,
  SomaIcon,
  HovierIcon,
  SupabaseIcon,
  RootsButcheryIcon,
  Dec2BinIcon,
  RudmakIcon,
  CSSIcon,
  HTMLIcon,
  JavaScriptIcon,
  SqlIcon,
  AzureIcon
} from "./icons/TechIcons";

interface Project {
  id: number;
  title: string;
  category: "AI & Systems" | "E-Commerce" | "Algorithms";
  subtitle: string;
  description: string;
  architectureHighlights: string[];
  techStack: { name: string; icon: React.ComponentType<{ className?: string; size?: number | string }> }[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: string;
  telemetry: { label: string; value: string };
  badgeColor: string;
  borderAccent: string;
  systemIcon: React.ComponentType<{ className?: string; size?: number | string }>;
}

const Projects = () => {
  const [filter, setFilter] = useState<string>("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "Knolink Machine Intelligence Suite",
      category: "AI & Systems",
      subtitle: "Unified AI Infrastructure for Multi-Agent Inference",
      description: "Unified AI infrastructure for academic research workflows, combining vector retrieval, LLM integrations, and cloud services under one platform. Designed and built end-to-end as Founder & Software Developer.",
      architectureHighlights: [
        "Vector retrieval pipeline with Pinecone & OpenAI embeddings for semantic search",
        "Umbrella for Apolemia, Soma, and Hovier across backend, IDE, and generative UI",
        "Secure authentication, data validation, and cloud deployment via Microsoft Azure",
        "Full product lifecycle: ideation, development, deployment, and user onboarding",
      ],
      techStack: [
        { name: "React 18", icon: ReactIcon },
        { name: "TypeScript", icon: TypeScriptIcon },
        { name: "Pinecone", icon: PineconeIcon },
        { name: "OpenAI", icon: OpenAIIcon },
        { name: "Firebase", icon: FirebaseIcon },
        { name: "Tailwind", icon: TailwindIcon },
      ],
      liveUrl: "https://knolink.co.za",
      featured: true,
      status: "Live • Jul 2025",
      telemetry: { label: "Infrastructure", value: "Azure + Pinecone" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: KnolinkIcon,
    },
    {
      id: 2,
      title: "Apolemia: Backend & AI Platform",
      category: "AI & Systems",
      subtitle: "The Understory Backend Platform: a Console That Reads Like a Field Guide",
      description: "A backend-as-a-service console offering managed PostgreSQL 16, authentication, object storage, realtime streams, and an AI Gateway with saved-prompt AI Endpoints and RAG Knowledge Bases. Every service, error, and migration is written in plain language, with raw SQL and payloads one click beneath the fold.",
      architectureHighlights: [
        "Managed PostgreSQL 16 databases on Azure with PgBouncer pooling and plain-English migration previews",
        "AI Gateway, AI Endpoints (prompts as HTTP APIs) and Knowledge Bases for grounded RAG answers",
        "Supabase auth, Azure Blob object storage, API keys & secrets, realtime streams and readable system logs",
        "GitHub-connected deployments to Azure App Service and ZAR subscription billing via Paystack webhooks",
      ],
      techStack: [
        { name: "Next.js 16", icon: NextJsIcon },
        { name: "TypeScript", icon: TypeScriptIcon },
        { name: "PostgreSQL", icon: SqlIcon },
        { name: "Azure", icon: AzureIcon },
        { name: "MongoDB", icon: MongoDbIcon },
        { name: "Tailwind", icon: TailwindIcon },
      ],
      liveUrl: "https://apolemia.knolink.co.za",
      featured: true,
      status: "Active Development",
      telemetry: { label: "Services", value: "Postgres · Auth · Storage · AI" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: ApolemiaIcon,
    },
    {
      id: 3,
      title: "Soma: Developer IDE & Tooling",
      category: "AI & Systems",
      subtitle: "Browser-Native Developer Workspace with Compiler Intelligence",
      description: "A developer IDE integrating AI model intelligence directly into the development workflow. Studies how AI systems can maintain deep context across codebases through AST analysis and intelligent tooling.",
      architectureHighlights: [
        "AST compiler parsing for deep semantic code understanding",
        "Browser-native IDE with multi-pane editing and state management",
        "Integrated code analysis and error diagnostic tooling",
        "WebAssembly sandboxing for safe code execution environments",
      ],
      techStack: [
        { name: "Rust", icon: RustIcon },
        { name: "TypeScript", icon: TypeScriptIcon },
        { name: "React", icon: ReactIcon },
        { name: "WebAssembly", icon: WasmIcon },
        { name: "Tailwind", icon: TailwindIcon },
      ],
      liveUrl: "https://soma.knolink.co.za",
      featured: true,
      status: "Active Development",
      telemetry: { label: "Focus", value: "AST + Compiler AI" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: SomaIcon,
    },
    {
      id: 4,
      title: "Hovier: Generative UI Planning Canvas",
      category: "AI & Systems",
      subtitle: "Query-First South African Planning Canvas with Verified Local Receipts",
      description: "A query-first generative UI planning canvas built for South Africa. Turns natural-language budgets and constraints into adaptive interactive workspaces, including live Rand receipts, multi-store grocery price matrices, flight comparisons, interactive maps, and verified source snapshots.",
      architectureHighlights: [
        "SSE-streaming generative UI engine assembling Zod-validated blocks (price matrices, flight comparisons, timelines, maps, and receipts)",
        "Live constraint recalculation & source verification drawer with freshness stamps and cached price evidence",
        "Supabase authentication, Row-Level Security persistence for missions, public share links, and price/flight watchers",
        "Interactive MapLibre GL geospatial views, receipt/file extraction, and email & calendar connectors",
      ],
      techStack: [
        { name: "Next.js 16", icon: NextJsIcon },
        { name: "React 19", icon: ReactIcon },
        { name: "TypeScript", icon: TypeScriptIcon },
        { name: "Supabase", icon: SupabaseIcon },
        { name: "Tailwind", icon: TailwindIcon },
      ],
      liveUrl: "https://hovier.knolink.co.za",
      featured: true,
      status: "Live • Active",
      telemetry: { label: "Runtime", value: "GenUI · SSE · MapLibre" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: HovierIcon,
    },
    {
      id: 5,
      title: "Roots Online Butchery Platform",
      category: "E-Commerce",
      subtitle: "Full-Stack Commercial Storefront & Automated Payments Pipeline",
      description: "A complete end-to-end e-commerce platform with Stripe payment processing, JWT token-based authentication, real-time inventory management, MongoDB aggregation pipelines, and comprehensive admin dashboard.",
      architectureHighlights: [
        "Stripe Checkout webhook verification & idempotent order lifecycle tracking",
        "Role-based access control (RBAC) for customers and store inventory admins",
        "MongoDB indexing and aggregation pipelines for high-traffic product queries",
        "Reactive cart state management with optimistic local caching",
      ],
      techStack: [
        { name: "React", icon: ReactIcon },
        { name: "Node.js", icon: NodeIcon },
        { name: "MongoDB", icon: MongoDbIcon },
        { name: "Stripe", icon: StripeIcon },
        { name: "Tailwind", icon: TailwindIcon },
      ],
      githubUrl: "https://github.com/Thuso-Ndou/rootsonlinebutchery",
      featured: false,
      status: "Open Source Platform",
      telemetry: { label: "Checkout Engine", value: "Stripe Webhooks" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: RootsButcheryIcon,
    },
    {
      id: 6,
      title: "Decimal to Binary Converter",
      category: "Algorithms",
      subtitle: "Algorithmic Number System Transformation Tool",
      description: "An algorithmic conversion tool designed for computer science students and engineers. Demonstrates step-by-step bit manipulation, remainder calculation visualizers, and responsive interface design.",
      architectureHighlights: [
        "Real-time radix conversion algorithms with zero-latency state updates",
        "Clean mathematical representation of bitwise transformations",
        "Lightweight Next.js deployment on Vercel Edge with zero runtime overhead",
      ],
      techStack: [
        { name: "Next.js", icon: NextJsIcon },
        { name: "TypeScript", icon: TypeScriptIcon },
        { name: "React", icon: ReactIcon },
        { name: "Tailwind", icon: TailwindIcon },
      ],
      githubUrl: "https://github.com/Thuso-Ndou/dec2bin",
      liveUrl: "https://dec2bin-eight.vercel.app/",
      featured: false,
      status: "Live Utility",
      telemetry: { label: "Execution Target", value: "Vercel Edge" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: Dec2BinIcon,
    },
    {
      id: 7,
      title: "Rudmak Chilli Sauce",
      category: "E-Commerce",
      subtitle: "Artisan D2C Storefront with WhatsApp Commerce Integration",
      description: "D2C storefront for a South African artisan chilli sauce brand. Includes an interactive pack builder, cart drawer with heat-level selection, and WhatsApp order dispatch. No traditional payment gateway required.",
      architectureHighlights: [
        "Interactive cart drawer with real-time pack builder.",
        "WhatsApp Business API order dispatch: pre-formatted order payloads sent via wa.me deep links",
        "Nationwide delivery flow with door-to-door courier and Paxi Pep Store pickup routing",
        "Zero-dependency vanilla JS SPA with responsive mobile-first layout and sticky nav/action bars",
      ],
      techStack: [
        { name: "HTML5", icon: HTMLIcon },
        { name: "CSS3", icon: CSSIcon },
        { name: "JavaScript", icon: JavaScriptIcon },
      ],
      liveUrl: "https://www.rudmak.co.za/",
      featured: false,
      status: "Live • Production",
      telemetry: { label: "Order Channel", value: "WhatsApp API" },
      badgeColor: "text-neutral-300 bg-neutral-900 border-neutral-800",
      borderAccent: "border-neutral-800 hover:border-neutral-600",
      systemIcon: RudmakIcon,
    },
  ];

  const categories = ["all", "AI & Systems", "E-Commerce", "Algorithms"];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative bg-black border-t border-neutral-800 scroll-mt-16">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-white" />
            <span>PRODUCTION APPLICATIONS & SYSTEMS</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Featured Engineered Projects" stagger={55} />
          </h2>
          <Reveal delay={100}>
            <p className="section-subtitle">
              A curated portfolio of full-stack platforms, backend & AI infrastructure, IDE compilers, and algorithms built with production engineering rigor.
            </p>
          </Reveal>
        </div>

        {/* Category Filters */}
        <div className="flex justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="inline-flex p-1.5 rounded-2xl bg-neutral-900 border border-neutral-800 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs font-medium font-mono transition-all whitespace-nowrap shrink-0 ${filter === cat
                  ? "bg-white text-black font-semibold shadow-md"
                  : "text-neutral-400 hover:text-white"
                  }`}
              >
                {cat === "all" ? "All Systems" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Showcase Cards */}
        <div className="grid lg:grid-cols-2 gap-5 sm:gap-6">
          {filteredProjects.map((project, idx) => {
            const SystemIcon = project.systemIcon;
            return (
              <SpotlightCard
                key={project.id}
                delay={(idx % 2) * 85}
                className="p-5 sm:p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-4 sm:space-y-5">
                  {/* Top Metadata Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white group-hover:scale-105 transition-transform shrink-0 mt-0.5">
                        <SystemIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold font-display text-white transition-colors flex flex-wrap items-center gap-2">
                          <span>{project.title}</span>
                          {project.featured && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 shrink-0">
                              Flagship
                            </span>
                          )}
                        </h3>
                        <p className="text-xs font-mono text-neutral-400 mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className={`inline-block text-[11px] font-mono px-2.5 py-1 rounded-full border whitespace-nowrap ${project.badgeColor}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Telemetry Metric Pill */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono">
                    <span className="text-neutral-400">{project.telemetry.label}:</span>
                    <span className="text-white font-bold">{project.telemetry.value}</span>
                  </div>

                  {/* Architectural Highlights */}
                  <div className="p-4 rounded-xl bg-black border border-neutral-800 space-y-2">
                    <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider font-semibold">
                      Engineering Highlights:
                    </p>
                    <ul className="space-y-1.5 text-xs text-neutral-300">
                      {project.architectureHighlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 mt-0.5 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Authentic Tech Stack Badges with Real SVGs */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                      Technologies & Runtime
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((techItem) => {
                        const TechIcon = techItem.icon;
                        return (
                          <span
                            key={techItem.name}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300 hover:border-neutral-700 transition-colors"
                          >
                            <TechIcon className="w-3.5 h-3.5" size={14} />
                            <span>{techItem.name}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <Button
                        size="sm"
                        asChild
                        className="bg-white hover:bg-neutral-200 text-black font-semibold text-xs h-10 sm:h-8 px-4 sm:px-3.5 rounded-xl sm:rounded-lg shadow-sm"
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3.5 h-3.5 mr-1.5 sm:mr-1 text-black" />
                          Live Launch
                        </a>
                      </Button>
                    )}

                    {project.githubUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-white text-xs h-10 sm:h-8 px-4 sm:px-3.5 rounded-xl sm:rounded-lg hover:border-neutral-700"
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-3.5 h-3.5 mr-1.5 sm:mr-1" />
                          Source Code
                        </a>
                      </Button>
                    )}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:flex text-xs font-mono text-neutral-400 hover:text-white items-center gap-1 transition-colors"
                    >
                      <span>Explore System</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* GitHub Repository Spotlight Banner */}
        <div className="p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 text-center space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-2 p-2 rounded-xl bg-neutral-900 text-white border border-neutral-800">
            <Terminal className="w-5 h-5" />
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
            Explore Production Builds & Repositories
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl mx-auto">
            My GitHub archive contains full-stack applications, data engineering pipelines, AI systems, and algorithmic utilities.
          </p>
          <div className="pt-2">
            <Button
              asChild
              className="bg-neutral-900 hover:bg-neutral-800 text-white font-mono text-xs h-10 px-5 rounded-xl border border-neutral-700 hover:border-neutral-500"
            >
              <a href="https://github.com/Thuso-Ndou" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2 text-white" />
                github.com/Thuso-Ndou
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
