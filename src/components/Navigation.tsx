import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, Download, Github, Linkedin, Terminal } from "lucide-react";
import { KnolinkIcon } from "./icons/TechIcons";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Console" },
    { id: "knolink", label: "Knolink Spotlight" },
    { id: "about", label: "Engineer Profile" },
    { id: "skills", label: "Tech Matrix" },
    { id: "projects", label: "Systems" },
    { id: "timeline", label: "Credentials" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Update active section based on scroll position
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Thuso_Ndou_Resume.pdf";
    link.click();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-black/90 backdrop-blur-xl border-b border-neutral-800 py-2.5"
          : "bg-transparent py-4"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Brand Signature with Knolink Otter */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center p-1.5 shadow-md group-hover:scale-105 transition-transform">
              <KnolinkIcon size={22} className="w-5 h-auto" />
            </div>
            <div>
              <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-neutral-300 transition-colors block">
                Thuso Ndou
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 bg-neutral-900/80 p-1.5 rounded-full border border-neutral-800 backdrop-blur-md">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${activeSection === item.id
                    ? "bg-white text-black font-semibold shadow-sm"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800/60"
                  }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Toolbar (Desktop & Tablet) + Mobile/Tablet Menu Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="hidden sm:flex items-center space-x-2.5">
              <a
                href="https://github.com/Thuso-Ndou"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/thuso-ndou-511371251"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <Button
                size="sm"
                onClick={downloadResume}
                className="bg-white hover:bg-neutral-200 text-black font-semibold shadow-md text-xs px-3.5 h-9 rounded-xl"
              >
                <Download className="w-3.5 h-3.5 mr-1.5" />
                Resume
              </Button>
            </div>

            {/* Mobile Resume Shortcut */}
            <Button
              size="sm"
              onClick={downloadResume}
              variant="outline"
              className="flex sm:hidden h-10 px-3 text-xs border-neutral-700 bg-neutral-900 text-white rounded-xl"
              aria-label="Download Resume"
            >
              <Download className="w-4 h-4" />
            </Button>

            {/* Mobile & Tablet Menu Toggle Button (shown below lg) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex lg:hidden items-center justify-center w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white focus:outline-none active:scale-95 transition-transform"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Backdrop + Mobile/Tablet Dropdown Menu */}
        {isMenuOpen && (
          <>
            <div
              className="fixed inset-0 top-16 bg-black/60 backdrop-blur-sm lg:hidden -z-10"
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="lg:hidden mt-3 p-4 rounded-2xl bg-black/95 border border-neutral-800 backdrop-blur-2xl shadow-2xl animate-fadeIn max-h-[calc(100vh-5.5rem)] overflow-y-auto">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${activeSection === item.id
                        ? "bg-white text-black font-semibold"
                        : "text-neutral-300 hover:text-white hover:bg-neutral-900"
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 mt-3 border-t border-neutral-800 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <a
                    href="https://github.com/Thuso-Ndou"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/thuso-ndou-511371251"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
                <Button
                  size="sm"
                  onClick={downloadResume}
                  className="bg-white hover:bg-neutral-200 text-black font-semibold text-xs h-10 px-4 rounded-xl"
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Download CV
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Navigation;