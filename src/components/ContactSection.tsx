import { SectionLabel } from "./SectionLabel";
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from "lucide-react";
import { AttentionAmbient } from "./ambient/AttentionAmbient";
import { Reveal } from "./Reveal";
import { AnimatedHeadline } from "./AnimatedHeadline";

const links = [
  { icon: Mail, label: "adrinorjames@gmail.com", href: "mailto:adrinorjames@gmail.com" },
  {
    icon: Linkedin,
    label: "linkedin.com/in/adrinorosario",
    href: "https://linkedin.com/in/adrinorosario",
  },
  { icon: Github, label: "github.com/adrinorosario", href: "https://github.com/adrinorosario" },
  { icon: FileText, label: "Resume / CV (PDF)", href: "/resume.pdf" },
];

export const ContactSection = () => (
  <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
    <AttentionAmbient side="left" />
    <AttentionAmbient side="right" />
    <div className="relative max-w-4xl mx-auto px-6 md:px-10">
      <Reveal variant="fade-up">
        <SectionLabel number="07">Contact</SectionLabel>
      </Reveal>
      <AnimatedHeadline
        as="h2"
        stagger={80}
        className="font-display text-5xl md:text-7xl font-extrabold leading-[1.05] text-ink mb-4"
      >
        Let's build something good.
      </AnimatedHeadline>
      <Reveal variant="fade-up" delay={120}>
        <p className="text-ink-secondary text-lg max-w-xl mb-12 leading-relaxed">
          I'm currently seeking research and AI/ML internship opportunities for 2026–27. Open to deep learning, computer vision, and AI research projects.
        </p>
      </Reveal>
      <ul className="divide-y divide-border border-y border-border">
        {links.map((l, i) => {
          const Icon = l.icon;
          return (
            <Reveal as="li" key={l.label} variant="token-stream" delay={i * 70}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-accent-ai"
              >
                <span className="flex items-center gap-4">
                  <Icon className="w-5 h-5 text-ink group-hover:text-accent-ai transition-colors" strokeWidth={2.25} />
                  <span className="font-mono text-base md:text-lg font-bold text-ink group-hover:text-accent-ai transition-colors">
                    {l.label}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent-ai group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </a>
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);