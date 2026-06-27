import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Twitter, FileText, BookOpen, Mail, ChevronDown, FlaskConical, Lightbulb, Sparkles } from "lucide-react";

const SubstackIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
  </svg>
);

interface PillLink {
  label: string;
  href: string;
  icon: React.ElementType;
  iconColor: string;
  external?: boolean;
}

const pills: PillLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/adrinorosario",
    icon: Github,
    iconColor: "#1a1a1a",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/adrinorosario",
    icon: Linkedin,
    iconColor: "#0a66c2",
    external: true,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/qwertypragma",
    icon: Twitter,
    iconColor: "#1a1a1a",
    external: true,
  },
  {
    label: "Resume / CV",
    href: "/resume.pdf",
    icon: FileText,
    iconColor: "#c0392b",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:adrinorjames@gmail.com",
    icon: Mail,
    iconColor: "#5a3f8a",
    external: false,
  },
  {
    label: "Substack",
    href: "https://thinkingbytes.substack.com/",
    icon: SubstackIcon as React.ElementType,
    iconColor: "#FF6719",
    external: true,
  },
];

const writingItems = [
  {
    href: "/writing/research",
    icon: FlaskConical,
    label: "Research Notes",
    description: "Papers, findings & ML deep-dives",
  },
  {
    href: "/writing/current",
    icon: Sparkles,
    label: "What I'm Working On",
    description: "Current projects & open questions",
  },
  {
    href: "/writing/interests",
    icon: Lightbulb,
    label: "Other Interests",
    description: "Finance, real estate & ideas",
  },
];

export const LandingHero = () => {
  const [mounted, setMounted] = useState(false);
  const [writingOpen, setWritingOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setWritingOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <section
      id="landing-hero"
      ref={sectionRef}
      className="lh-section"
      aria-label="Introduction"
    >
      {/* Left: main content */}
      <div className="lh-content">

        {/* Avatar */}
        <div
          className={`lh-avatar-wrap lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "0ms" }}
        >
          <img
            src="/adrino-profile.jpg"
            alt="Adrino Rosario"
            className="lh-avatar"
            width={158}
            height={158}
          />
        </div>

        {/* Heading */}
        <h1
          className={`lh-heading lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "80ms" }}
        >
          Hi, I&apos;m <strong>Adrino Rosario</strong>. Working on AI{" "}
          <span className="lh-underline-ocean">Evaluations</span> and{" "}
          <span className="lh-underline-ocean">Interpretability</span>.
        </h1>

        {/* Secondary paragraph */}
        <p
          className={`lh-secondary lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "160ms" }}
        >
          I also explain AI concepts and my thoughts on them, and how they connect to what I do.
        </p>

        {/* Pills */}
        <nav
          className={`lh-pills lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "240ms" }}
          aria-label="Links"
        >
          {pills.map((pill) => {
            const Icon = pill.icon;
            return (
              <a
                key={pill.label}
                href={pill.href}
                target={pill.external ? "_blank" : undefined}
                rel={pill.external ? "noopener noreferrer" : undefined}
                className="lh-pill"
                aria-label={pill.label}
              >
                <span className="lh-pill-icon" style={{ color: pill.iconColor }}>
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <span className="lh-pill-label">{pill.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Right: Writing dropdown */}
      <div
        className={`lh-writing-panel lh-enter ${mounted ? "lh-enter-done" : ""}`}
        style={{ transitionDelay: "300ms" }}
        ref={dropdownRef}
      >
        <button
          className={`lh-writing-trigger ${writingOpen ? "lh-writing-trigger--open" : ""}`}
          onClick={() => setWritingOpen((v) => !v)}
          aria-expanded={writingOpen}
          aria-haspopup="true"
        >
          <span>Writing</span>
          <ChevronDown size={16} strokeWidth={2} className="lh-chevron" />
        </button>

        {writingOpen && (
          <div className="lh-dropdown" role="menu">
            {writingItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="lh-dropdown-item"
                  role="menuitem"
                  onClick={() => setWritingOpen(false)}
                >
                  <span className="lh-dropdown-icon">
                    <Icon size={15} strokeWidth={1.75} />
                  </span>
                  <span className="lh-dropdown-text">
                    <span className="lh-dropdown-label">{item.label}</span>
                    <span className="lh-dropdown-desc">{item.description}</span>
                  </span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
