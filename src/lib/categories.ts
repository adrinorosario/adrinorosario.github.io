import type { ProjectCategory } from "@/data/projects";

export const categoryAccent: Record<ProjectCategory | "insights", string> = {
  ai: "text-accent-ai",
  systems: "text-accent-systems",
  insights: "text-accent-insights",
};

export const categoryBorder: Record<ProjectCategory | "insights", string> = {
  ai: "border-accent-ai",
  systems: "border-accent-systems",
  insights: "border-accent-insights",
};

export const categoryBgTint: Record<ProjectCategory | "insights", string> = {
  ai: "hover:bg-accent-ai/[0.04]",
  systems: "hover:bg-accent-systems/[0.04]",
  insights: "hover:bg-accent-insights/[0.04]",
};

export const categoryLabel: Record<ProjectCategory | "insights", string> = {
  ai: "AI / ML",
  systems: "SYSTEMS",
  insights: "INSIGHT",
};