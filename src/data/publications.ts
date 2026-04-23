export type PublicationType = "paper" | "report" | "thesis";

export interface Publication {
  title: string;
  venue: string;
  date: string;
  type: PublicationType;
  url: string;
}

// TODO: Replace placeholders with real publications / reports.
export const publications: Publication[] = [
  {
    title:
      "Quantization-Aware Distillation for Sub-50ms Vision Inference",
    venue: "Technical Report",
    date: "2025",
    type: "report",
    url: "#",
  },
  {
    title:
      "Failure Modes in Retrieval-Augmented Reasoning Pipelines",
    venue: "Workshop preprint",
    date: "2024",
    type: "paper",
    url: "#",
  },
  {
    title:
      "Robust Aerial Object Detection under Domain Shift",
    venue: "Undergraduate Thesis",
    date: "2024",
    type: "thesis",
    url: "#",
  },
];