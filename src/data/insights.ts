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
    slug: "local-global-representations-visual-architectures",
    title: "How local and global representations integrate in visual architectures",
    excerpt:
      "CNNs capture local texture; ViTs capture global context. The interesting question is what happens when you force them to share the same feature space.",
    date: "2025.03",
    readTime: "6 min",
    category: "ai",
  },
  {
    slug: "transfer-learning-small-datasets",
    title: "Transfer learning wins on small datasets — but why?",
    excerpt:
      "Fine-grain classification experiments on Flowers102 made it concrete: lightweight pre-trained backbones consistently outperform scratch training when data is scarce.",
    date: "2025.02",
    readTime: "5 min",
    category: "ai",
  },
  {
    slug: "experiment-design-over-model-scale",
    title: "The most honest insight comes from a carefully designed experiment",
    excerpt:
      "Scaling a model is easy. Designing an experiment that actually isolates the variable you care about is hard. That's where the real work is.",
    date: "2025.01",
    readTime: "4 min",
    category: "insights",
  },
];
