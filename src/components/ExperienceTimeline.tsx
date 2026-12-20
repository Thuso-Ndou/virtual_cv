import { GraduationCap, Briefcase, Calendar, CheckCircle2, ShieldCheck, Database } from "lucide-react";
import { AzureIcon, PythonIcon } from "./icons/TechIcons";
import { WordReveal, Reveal, SpotlightCard } from "./ui/motion";

interface Milestone {
  year: string;
  role: string;
  organization: string;
  category: "Professional Experience" | "Leadership / Building" | "Degree" | "Certification";
  description: string;
  details: string[];
  icon: React.ComponentType<{ className?: string; size?: number | string }>;
}

export const ExperienceTimeline = () => {
  const milestones: Milestone[] = [
    {
      year: "Nov 2026 - Present",
      role: "Data Engineer",
      organization: "Wits Enterprise · Dark Room Projects (Wits × merSETA)",
      category: "Professional Experience",
      description: "Data Engineer on the Dark Room projects, a partnership between Wits University and merSETA. Building skills-mapping taxonomies that connect occupations, skills, and qualifications using the ESCO (European Skills, Competences, Qualifications and Occupations) framework and South Africa's OFO (Organising Framework for Occupations).",
      details: [
        "Designing data pipelines that ingest, clean, and normalise ESCO and OFO occupational and skills datasets",
        "Mapping ESCO skills and competences to OFO occupations to build a unified skills taxonomy",
        "Modelling occupation-skill relationships to support skills-gap analysis for the merSETA sector",
        "Working with researchers and stakeholders across the Wits × merSETA partnership",
      ],
      icon: Database,
    },
    {
      year: "Jul 2026 - Dec 2026",
      role: "BSc (Honours) in Data Science (Incomplete)",
      organization: "Eduvos",
      category: "Degree",
      description: "Completed postgraduate coursework in machine learning algorithms, statistical computing, predictive modeling, and large-scale data architectures.",
      details: [
        "Advanced predictive analytics and machine learning algorithm design",
        "Statistical computing and big data engineering architectures",
        "Deep research integration with Python, NumPy, Pandas, and cloud compute",
      ],
      icon: GraduationCap,
    },
    {
      year: "Jul 2025 - Present",
      role: "Founder & Software Developer",
      organization: "Knolink (knolink.co.za)",
      category: "Leadership / Building",
      description: "Identified a gap in the academic research workflow and built a product strategy around AI and cloud-based solutions. Designed and developed the platform end-to-end, frontend, backend, database architecture, and AI integrations.",
      details: [
        "Designed & implemented secure authentication, data validation, and cloud deployment via Microsoft Azure",
        "Manage the full product lifecycle from ideation through deployment, user onboarding, and continuous improvement",
        "Engage directly with students and researchers to translate user requirements into product improvements",
        "Research and implement emerging AI and cloud technologies to improve platform capabilities and performance",
      ],
      icon: Briefcase,
    },
    {
      year: "Mar 2024 - Jun 2025",
      role: "Developer",
      organization: "BlueGrid Digitals",
      category: "Leadership / Building",
      description: "Developed and maintained web and mobile applications for multiple clients. Built and integrated REST APIs, frontend interfaces, and database solutions. Implemented secure coding practices and automated internal processes to improve operational efficiency.",
      details: [
        "Built REST APIs, frontend interfaces, and database solutions using Python, Java, C# & JavaScript",
        "Implemented secure coding practices including password policies and access controls",
        "Automated internal processes and assisted with system configuration & deployment",
      ],
      icon: Briefcase,
    },
    {
      year: "Graduate",
      role: "BSc in Information Technology",
      organization: "North-West University (NWU)",
      category: "Degree",
      description: "Rigorous computer science curriculum covering object-oriented programming (C#, Java), algorithms, data structures, relational database engineering (SQL), and cloud compute (Azure).",
      details: [
        "Advanced software engineering and architecture coursework",
        "Database normalization, ACID transactions, and query optimization",
        "Software project lifecycles, testing, and agile methodologies",
      ],
      icon: GraduationCap,
    },
    {
      year: "Certified",
      role: "IBM Data Science Professional",
      organization: "IBM",
      category: "Certification",
      description: "Comprehensive data science certification covering Python programming, NumPy/Pandas data pipelines, exploratory data analysis, and predictive modeling.",
      details: [
        "Built data cleaning and automated analysis scripts",
        "Applied statistical methods and data visualization techniques",
      ],
      icon: PythonIcon,
    },
    {
      year: "Certified",
      role: "Microsoft Azure Cloud Fundamentals",
      organization: "Microsoft",
      category: "Certification",
      description: "Core cloud architecture concepts including virtual machines, blob storage, cloud identity (Azure AD / Entra ID), network security groups, and cloud governance.",
      details: [
        "Cloud resource deployment and cost management",
        "High-availability architectures and disaster recovery principles",
      ],
      icon: AzureIcon,
    },
    {
      year: "Certified",
      role: "Cisco Cybersecurity Essentials",
      organization: "Cisco",
      category: "Certification",
      description: "Foundations of threat modeling, confidentiality-integrity-availability (CIA) triads, network defense protocols, and vulnerability mitigation.",
      details: [
        "Defensive strategies against web and network attack vectors",
        "Principles of secure code design and cryptographic key management",
      ],
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="timeline" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative bg-black border-t border-neutral-800 scroll-mt-16">
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5 text-white" />
            <span>CREDENTIALS & TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
            <WordReveal text="Education & Experience" stagger={60} />
          </h2>
          <Reveal delay={100}>
            <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto font-normal leading-relaxed">
              Industry data engineering, independent system building, continuous learning, and certified cloud & security expertise.
            </p>
          </Reveal>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-neutral-800 ml-2 sm:ml-8 space-y-6 sm:space-y-8 pl-5 sm:pl-8">
          {milestones.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="relative group">
                {/* Timeline Node Point */}
                <div className="absolute -left-[27px] sm:-left-[39px] top-2 w-4 h-4 rounded-full bg-black border-2 border-neutral-600 group-hover:border-white group-hover:bg-white transition-all duration-300 shadow-sm" />

                {/* Timeline Card */}
                <SpotlightCard
                  delay={index * 60}
                  className="p-4 sm:p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 space-y-3 shadow-xl"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white mt-0.5 shrink-0">
                        <IconComponent className="w-4 h-4" size={16} />
                      </div>
                      <div>
                        <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800 mb-1">
                          {item.category}
                        </span>
                        <h3 className="text-lg font-bold font-display text-white group-hover:text-neutral-200 transition-colors">
                          {item.role}
                        </h3>
                        <p className="text-xs font-mono text-neutral-400 font-medium">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-neutral-400 flex items-center gap-1.5 bg-neutral-900 px-2.5 py-1 rounded-md border border-neutral-800 self-start sm:self-auto">
                      <Calendar className="w-3 h-3 text-neutral-400" />
                      {item.year}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed pl-0.5">
                    {item.description}
                  </p>

                  <div className="pt-2 border-t border-neutral-800/80">
                    <ul className="space-y-1 text-xs text-neutral-400">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
