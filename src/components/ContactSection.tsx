import { SectionLabel } from "./SectionLabel";
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from "lucide-react";
import { AttentionAmbient } from "./ambient/AttentionAmbient";
import { Reveal } from "./Reveal";
import { AnimatedHeadline } from "./AnimatedHeadline";

// TODO: replace placeholder email and handles with real ones.
const links = [
  { icon: Mail, label: "hello@example.com", href: "mailto:hello@example.com" },
  {
    icon: Linkedin,
    label: "linkedin.com/in/yourname",
    href: "https://linkedin.com/in/yourname",
  },
  { icon: Github, label: "github.com/yourname", href: "https://github.com/yourname" },
  { icon: FileText, label: "CV (PDF)", href: "/cv.pdf" },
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
        <p className="text-ink-secondary text-lg max-w-xl mb-4 leading-relaxed">
          I'm currently open to interesting problems in AI infrastructure, ML
          platform work, and applied systems engineering.
        </p>
      </Reveal>
      <Reveal variant="fade-up" delay={160}>
        <p className="text-ink text-base md:text-[17px] max-w-xl mb-12 leading-relaxed border-l-2 border-accent-ai pl-4">
          Currently open to <strong>PhD opportunities at UK universities</strong>{" "}
          (2025/26 entry) and <strong>ML research internships</strong>. Get in
          touch.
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