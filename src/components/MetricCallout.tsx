import type { ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string;
  category: ProjectCategory;
  size?: "sm" | "md" | "lg";
}

const accentText: Record<ProjectCategory, string> = {
  ai: "text-accent-ai",
  systems: "text-accent-systems",
};
const accentBorder: Record<ProjectCategory, string> = {
  ai: "border-accent-ai",
  systems: "border-accent-systems",
};

export const MetricCallout = ({ label, value, category, size = "md" }: Props) => (
  <div className={cn("border-l-2 pl-4 py-1", accentBorder[category])}>
    <div
      className={cn(
        "font-mono font-semibold leading-none",
        accentText[category],
        size === "lg" && "text-3xl md:text-4xl",
        size === "md" && "text-2xl",
        size === "sm" && "text-lg",
      )}
    >
      {value}
    </div>
    <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted mt-2">
      {label}
    </div>
  </div>
);