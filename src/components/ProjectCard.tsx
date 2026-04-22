import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import { MetricCallout } from "./MetricCallout";
import { cn } from "@/lib/utils";
import { categoryBorder, categoryBgTint, categoryAccent } from "@/lib/categories";
import { ArrowUpRight } from "lucide-react";

const categoryName = { ai: "AI / ML", systems: "SYSTEMS" } as const;

export const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
  <Link
    to={`/projects/${project.slug}`}
    className={cn(
      "group relative block bg-surface border border-border border-l-[3px] p-7 md:p-8 transition-all duration-300",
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
    <p className="text-ink-secondary text-[15px] leading-relaxed mb-6 max-w-md">
      {project.oneLiner}
    </p>

    <MetricCallout
      label={project.headlineMetric.label}
      value={project.headlineMetric.value}
      category={project.category}
      size="lg"
    />

    <div className="flex flex-wrap gap-1.5 mt-6">
      {project.stack.slice(0, 5).map((s) => (
        <span
          key={s}
          className="font-mono text-[10px] text-ink-secondary border border-border px-2 py-0.5"
        >
          {s}
        </span>
      ))}
    </div>

    <ArrowUpRight
      className={cn(
        "absolute top-7 right-7 w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all",
        categoryAccent[project.category],
      )}
    />
  </Link>
);