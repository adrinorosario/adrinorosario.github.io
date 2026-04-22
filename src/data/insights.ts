export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: "ai" | "systems" | "insights";
}

export const insights: Insight[] = [
  {
    slug: "latency-is-a-systems-problem",
    title: "Most AI latency problems are systems problems in costume",
    excerpt:
      "Profilers don't lie. The kernels are usually fine; the copies, syncs, and queues are where the milliseconds hide.",
    date: "2025.03",
    readTime: "6 min",
    category: "ai",
  },
  {
    slug: "schedulers-age-well",
    title: "Schedulers age well, models don't",
    excerpt:
      "Why investing in queueing math beats chasing the next architecture, and what that means for platform teams.",
    date: "2025.02",
    readTime: "8 min",
    category: "systems",
  },
  {
    slug: "writing-as-a-design-tool",
    title: "Writing the README first",
    excerpt:
      "If the design doc reads like an apology, the system will too. A small habit for keeping intent legible.",
    date: "2025.01",
    readTime: "4 min",
    category: "insights",
  },
];