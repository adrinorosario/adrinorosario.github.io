import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Twitter, FileText, Code2, BookOpen, Mail } from "lucide-react";

interface PillLink {
  label: string;
  href: string;
  icon: React.ElementType;
  bg: string;
  iconColor: string;
  external?: boolean;
}

const pills: PillLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/adrinorosario",
    icon: Github,
    bg: "#deeafe",
    iconColor: "#3d62a0",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/adrinorosario",
    icon: Linkedin,
    bg: "#cce8f8",
    iconColor: "#2a6da8",
    external: true,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/qwertypragma",
    icon: Twitter,
    bg: "#e8e0f8",
    iconColor: "#5a3f8a",
    external: true,
  },
  {
    label: "Resume / CV",
    href: "/resume.pdf",
    icon: FileText,
    bg: "#fbd5d5",
    iconColor: "#b94040",
    external: true,
  },
  // {
  //   label: "Projects",
  //   href: "/projects",
  //   icon: Code2,
  //   bg: "#d4edda",
  //   iconColor: "#3a7a4e",
  //   external: false,
  // },
  {
    label: "Writing",
    href: "https://substack.com/@adrinorosario",
    icon: BookOpen,
    bg: "#fde8c8",
    iconColor: "#b86a18",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:adrinorjames@gmail.com",
    icon: Mail,
    bg: "#ecdcfc",
    iconColor: "#6d3a96",
    external: false,
  },
];

// Animated SVG particle dot — drifts and fades like the Julia Turc reference
interface Particle {
  x: number;
  y: number;
  r: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
}

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    r: 1.5 + Math.random() * 3,
    duration: 6 + Math.random() * 6,
    delay: Math.random() * -8,
    driftX: (Math.random() - 0.5) * 6,
    driftY: (Math.random() - 0.5) * 6,
  }));
}

const PARTICLES = makeParticles(22);

export const LandingHero = () => {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Stagger entrance — elements animate in after mount
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="landing-hero"
      ref={sectionRef}
      className="lh-section"
      aria-label="Introduction"
    >
      {/* Animated SVG particle background */}
      <svg
        className="lh-particles"
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        {PARTICLES.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r * 0.15}
            fill="rgba(94,92,94,0.18)"
          >
            <animate
              attributeName="cx"
              dur={`${p.duration}s`}
              begin={`${p.delay}s`}
              repeatCount="indefinite"
              values={`${p.x};${p.x + p.driftX};${p.x}`}
              calcMode="spline"
              keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
            />
            <animate
              attributeName="cy"
              dur={`${p.duration}s`}
              begin={`${p.delay}s`}
              repeatCount="indefinite"
              values={`${p.y};${p.y + p.driftY};${p.y}`}
              calcMode="spline"
              keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
            />
            <animate
              attributeName="opacity"
              dur={`${p.duration * 0.7}s`}
              begin={`${p.delay}s`}
              repeatCount="indefinite"
              values="0;0.7;0.2;0.8;0"
              calcMode="spline"
              keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
            />
          </circle>
        ))}
      </svg>

      {/* Main content — left-aligned, matching juliaturc.com */}
      <div className="lh-content">

        {/* Avatar — slightly rotated, playful */}
        <div
          className={`lh-avatar-wrap lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "0ms" }}
        >
          <img
            src="/adrino-profile.jpg"
            alt="Adrino Rosario"
            className="lh-avatar"
            width={144}
            height={144}
          />
        </div>

        {/* Heading — name bold, rest light, all in one h1 block like juliaturc.com */}
        <h1
          className={`lh-heading lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "80ms" }}
        >
          Hi, I&apos;m <strong>Adrino Rosario</strong>. Working on AI Evaluations and Interpretability.
        </h1>

        {/* One short secondary paragraph — muted, smaller */}
        <p
          className={`lh-secondary lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "160ms" }}
        >
          I also explain AI concepts and my thoughts on them, and how they connect to what I do.
        </p>

        {/* Pill links */}
        <nav
          className={`lh-pills lh-enter ${mounted ? "lh-enter-done" : ""}`}
          style={{ transitionDelay: "240ms" }}
          aria-label="Links"
        >
          {pills.map((pill, i) => {
            const Icon = pill.icon;
            return (
              <a
                key={pill.label}
                href={pill.href}
                target={pill.external ? "_blank" : undefined}
                rel={pill.external ? "noopener noreferrer" : undefined}
                className="lh-pill"
                style={{
                  backgroundColor: pill.bg,
                  animationDelay: `${360 + i * 55}ms`,
                }}
                aria-label={pill.label}
              >
                <span className="lh-pill-label">{pill.label}</span>
                <span className="lh-pill-icon" style={{ color: pill.iconColor }}>
                  <Icon size={17} strokeWidth={2} />
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
};
