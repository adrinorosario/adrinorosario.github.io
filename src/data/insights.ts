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
    slug: "quantization-without-regret",
    title: "Quantization without regret: when 4-bit is honest",
    excerpt:
      "A practitioner's read on weight-only quantization, calibration sets, and the tasks where the loss curve lies.",
    date: "2025.03",
    readTime: "7 min",
    category: "ai",
  },
  {
    slug: "rag-failure-modes",
    title: "RAG fails in three predictable ways",
    excerpt:
      "Retrieval misses, reasoning hallucinations, and the silent third one: when the model trusts the wrong document.",
    date: "2025.02",
    readTime: "9 min",
    category: "ai",
  },
  {
    slug: "vision-out-of-distribution",
    title: "Detection benchmarks lie about robustness",
    excerpt:
      "What aerial and medical datasets teach us about generalisation that COCO never will.",
    date: "2025.01",
    readTime: "6 min",
    category: "ai",
  },
];