import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { MetricCallout } from "@/components/MetricCallout";
import { SectionLabel } from "@/components/SectionLabel";
import { getProject } from "@/data/projects";
import { categoryAccent, categoryBorder } from "@/lib/categories";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  return (
    <>
      <Seo
        title={`${project.title} — Case Study`}
        description={project.oneLiner}
        path={`/projects/${project.slug}`}
      />
      <Navbar />
      <main className="pt-28 pb-20">
        <article className="max-w-3xl mx-auto px-6 md:px-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted tracking-widest hover:text-ink transition-colors mb-10"
          >
            <ArrowLeft className="w-3 h-3" /> ALL PROJECTS
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span
              className={cn(
                "font-mono text-[10px] tracking-widest border px-2 py-0.5",
                categoryBorder[project.category],
                categoryAccent[project.category],
              )}
            >
              {project.type.toUpperCase()}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05] text-ink mb-6">
            {project.title}
          </h1>
          <p className="text-xl text-ink-secondary leading-relaxed mb-12">
            {project.oneLiner}
          </p>

          <div className="mb-16">
            <MetricCallout
              label={project.headlineMetric.label}
              value={project.headlineMetric.value}
              category={project.category}
              size="lg"
            />
          </div>

          <Section label="Problem">
            <p>{project.problem}</p>
          </Section>

          <Section label="Why it matters">
            <p>{project.whyItMatters}</p>
          </Section>

          <Section label="Constraints">
            <ul className="space-y-3 list-none">
              {project.constraints.map((c) => (
                <li key={c} className="pl-5 relative">
                  <span className="absolute left-0 top-3 w-2 h-px bg-ink-muted" />
                  {c}
                </li>
              ))}
            </ul>
          </Section>

          <Section label="Approach">
            <ol className="space-y-4 list-none counter-reset-[step]">
              {project.approach.map((a, i) => (
                <li key={a} className="pl-10 relative">
                  <span
                    className={cn(
                      "absolute left-0 top-0 font-mono text-xs",
                      categoryAccent[project.category],
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {a}
                </li>
              ))}
            </ol>
          </Section>

          <Section label="Architecture">
            <div className="bg-paper-secondary border border-border p-6 font-mono text-sm text-ink-secondary leading-relaxed overflow-x-auto">
              {project.architecture}
            </div>
          </Section>

          <Section label="Implementation notes">
            <ul className="space-y-3 list-none">
              {project.implementation.map((i) => (
                <li key={i} className="pl-5 relative">
                  <span className="absolute left-0 top-3 w-2 h-px bg-ink-muted" />
                  {i}
                </li>
              ))}
            </ul>
          </Section>

          <Section label="Results">
            <div className="grid grid-cols-2 gap-6">
              {project.results.map((r) => (
                <MetricCallout
                  key={r.label}
                  label={r.label}
                  value={r.value}
                  category={project.category}
                />
              ))}
            </div>
          </Section>

          <Section label="Trade-offs">
            <ul className="space-y-3 list-none">
              {project.tradeoffs.map((t) => (
                <li key={t} className="pl-5 relative">
                  <span className="absolute left-0 top-3 w-2 h-px bg-ink-muted" />
                  {t}
                </li>
              ))}
            </ul>
          </Section>

          <Section label="Reflection">
            <p className="font-display text-2xl md:text-3xl italic font-light leading-snug text-ink">
              "{project.reflection}"
            </p>
          </Section>

          <Section label="Stack">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-xs text-ink-secondary border border-border px-3 py-1"
                >
                  {s}
                </span>
              ))}
            </div>
          </Section>

          {project.links?.length ? (
            <Section label="Links">
              <ul className="divide-y divide-border border-y border-border">
                {project.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="flex items-center justify-between py-4 group hover:text-accent-ai transition-colors"
                    >
                      <span className="font-mono text-sm">{l.label}</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
};

const Section = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <section className="mb-14">
    <SectionLabel>{label}</SectionLabel>
    <div className="text-[16px] leading-[1.75] text-ink-secondary">{children}</div>
  </section>
);

export default ProjectDetail;