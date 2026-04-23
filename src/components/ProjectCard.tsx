import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import { MetricCallout } from "./MetricCallout";
import { cn } from "@/lib/utils";
import { categoryBorder, categoryBgTint, categoryAccent } from "@/lib/categories";
import { ArrowUpRight, TrendingUp, Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const categoryName = { ai: "AI / ML", systems: "SYSTEMS" } as const;

export const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const stack = project.techStack ?? project.stack;
  const keyMetric = project.keyMetric ?? `${project.headlineMetric.value} — ${project.headlineMetric.label}`;
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn(
        "group relative block bg-surface border border-border border-l-[3px] p-7 md:p-8 rounded-[var(--radius)] transition-all duration-300",
        categoryBorder[project.category],
        categoryBgTint[project.category],
        "hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_hsl(var(--text-primary)/0.25)]",
      )}
    >
      <div className="flex items-start justify-between mb-6">
        <span className="font-mono text-[10px] text-ink-muted tracking-widest">
          {String(index + 1).padStart(2, "0")} / SELECTED WORK
        </span>
        <span
          className={cn(
            "font-mono text-[10px] tracking-widest border px-2 py-0.5",
            categoryBorder[project.category],
            categoryAccent[project.category],
          )}
        >
          {categoryName[project.category]}
        </span>
      </div>

      <h3 className="font-display text-2xl md:text-3xl font-extrabold leading-tight text-ink mb-3 group-hover:translate-x-0.5 transition-transform">
        {project.title}
      </h3>
      <p className="text-ink-secondary text-[15px] leading-relaxed mb-5 max-w-md">
        {project.oneLiner}
      </p>

      {/* Tech stack pills */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {stack.slice(0, 6).map((s) => (
          <Badge
            key={s}
            variant="outline"
            className="font-mono text-[10px] tracking-wide rounded-[var(--radius)] border-border text-ink-secondary"
          >
            {s}
          </Badge>
        ))}
      </div>

      {/* Result line */}
      <div className="flex items-start gap-2.5 mb-6 p-3 border border-border bg-bg-secondary/40 rounded-[var(--radius)]">
        <TrendingUp
          className={cn("w-4 h-4 mt-0.5 shrink-0", categoryAccent[project.category])}
          strokeWidth={2.5}
        />
        <span className="font-mono text-[13px] font-bold text-ink leading-snug">
          {keyMetric}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-border mt-auto">
        {project.githubUrl && (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="font-mono text-[11px] tracking-wide rounded-[var(--radius)]"
          >
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={stop}
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </Button>
        )}
        {project.demoUrl && (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="font-mono text-[11px] tracking-wide rounded-[var(--radius)]"
          >
            <a
              href={project.demoUrl}
              target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              onClick={stop}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Demo / Paper
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </Button>
        )}
      </div>

      <ArrowUpRight
        className={cn(
          "absolute top-7 right-7 w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all",
          categoryAccent[project.category],
        )}
      />
      {/* MetricCallout retained on detail pages, not duplicated on card */}
      <span className="hidden">{MetricCallout.name}</span>
    </Link>
  );
};