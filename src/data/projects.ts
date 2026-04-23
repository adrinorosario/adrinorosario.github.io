export type ProjectCategory = "ai" | "systems";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  problem: string;
  oneLiner: string;
  whyItMatters: string;
  constraints: string[];
  approach: string[];
  architecture: string;
  implementation: string[];
  results: ProjectMetric[];
  headlineMetric: ProjectMetric;
  tradeoffs: string[];
  reflection: string;
  stack: string[];
  links?: { label: string; href: string }[];
  /** Tech stack pills for card display. Falls back to `stack` if omitted. */
  techStack?: string[];
  /** Single bold result line for card display. */
  keyMetric?: string;
  /** GitHub repo URL — TODO: replace placeholder with real URL */
  githubUrl?: string;
  /** Live demo / paper / write-up URL — TODO: replace placeholder with real URL */
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "real-time-vision-pipeline",
    title: "Real-Time Vision Inference Pipeline",
    category: "ai",
    type: "AI / Computer Vision",
    problem:
      "Streaming 1080p video through a vision model with sub-50ms end-to-end latency on a single consumer GPU.",
    oneLiner: "Sub-50ms 1080p object detection on a single consumer GPU.",
    whyItMatters:
      "Closing the perception loop fast enough that downstream control systems can act in the same frame is what separates a demo from a deployable system.",
    constraints: [
      "Hard 50ms p95 budget end-to-end (decode → infer → post-process).",
      "Single RTX-class GPU, no batching across requests.",
      "Memory ceiling of 6 GB to leave headroom for the host application.",
    ],
    approach: [
      "Replaced the off-the-shelf detector with a distilled YOLO variant exported to TensorRT (FP16).",
      "Pinned a CUDA stream per pipeline stage and used GPU-resident NV12 frames to skip a host copy.",
      "Wrote a zero-copy ring buffer between the decoder and the inference engine.",
      "Profiled with Nsight Systems to find a hidden 8 ms sync point in the post-processing kernel.",
    ],
    architecture:
      "decoder → GPU ring buffer → TensorRT engine → fused NMS kernel → consumer callback",
    implementation: [
      "Custom NMS kernel fused with the decode head to avoid a device→host roundtrip.",
      "Asynchronous capture thread with backpressure so the producer never blocks the GPU.",
      "Telemetry exported via OpenTelemetry; latency breakdown visible per stage.",
    ],
    results: [
      { label: "p95 latency", value: "42 ms" },
      { label: "throughput", value: "63 FPS" },
      { label: "GPU memory", value: "4.1 GB" },
      { label: "mAP vs baseline", value: "-1.2 pts" },
    ],
    headlineMetric: { label: "p95 end-to-end latency", value: "42 ms" },
    tradeoffs: [
      "Lost 1.2 mAP points moving from FP32 to FP16 — acceptable for the target use case.",
      "Pipeline is GPU-vendor specific; a CPU fallback was descoped.",
    ],
    reflection:
      "The biggest win wasn't a smarter model — it was deleting copies. Most 'AI latency' problems are systems problems wearing a costume.",
    stack: ["CUDA", "TensorRT", "C++20", "Python", "Nsight"],
    links: [{ label: "Write-up", href: "#" }],
    techStack: ["CUDA", "TensorRT", "C++20", "Python"],
    keyMetric: "42 ms p95 latency · 63 FPS on a single consumer GPU",
    githubUrl: "https://github.com/[username]/realtime-vision-pipeline",
    demoUrl: "#",
  },
  {
    slug: "edge-nlp-assistant",
    title: "On-Device NLP Assistant",
    category: "ai",
    type: "AI / NLP",
    problem:
      "Running a useful instruction-tuned LLM fully on-device on consumer laptops without cloud round-trips.",
    oneLiner: "A 7B-parameter assistant that runs at reading speed on a thin laptop.",
    whyItMatters:
      "Private, offline, and free at the margin. Removing the network puts the assistant inside the editor instead of beside it.",
    constraints: [
      "16 GB unified memory ceiling on target hardware.",
      "First-token latency under 400 ms.",
      "No background daemon — model loads on demand.",
    ],
    approach: [
      "4-bit weight-only quantization with group-wise scales tuned per layer.",
      "Custom Metal kernels for the dequant + matmul fused path.",
      "Speculative decoding with a 0.5B draft model trained on the same prompt distribution.",
    ],
    architecture:
      "tokenizer → KV cache (mmap) → fused dequant/matmul (Metal) → speculative decoder → streamer",
    implementation: [
      "Memory-mapped weights so cold start is dominated by the OS page cache, not user time.",
      "Streaming tokenizer with a small lookahead window to keep UI updates smooth.",
      "Eval harness comparing perplexity and task accuracy across quantization configs.",
    ],
    results: [
      { label: "first-token", value: "320 ms" },
      { label: "throughput", value: "38 tok/s" },
      { label: "RAM peak", value: "5.8 GB" },
      { label: "MMLU delta", value: "-0.6%" },
    ],
    headlineMetric: { label: "tokens/sec on M-series laptop", value: "38 tok/s" },
    tradeoffs: [
      "Speculative decoding adds complexity; rejection bursts can briefly lower throughput.",
      "Per-layer quantization config is hand-tuned; not yet automated.",
    ],
    reflection:
      "The interesting frontier isn't bigger models — it's how cleanly you can fold one into the OS.",
    stack: ["Rust", "Metal", "Python", "PyTorch", "Tokenizers"],
    techStack: ["Rust", "Metal", "PyTorch", "Tokenizers"],
    keyMetric: "38 tok/s on a thin laptop · 320 ms first-token",
    githubUrl: "https://github.com/[username]/edge-nlp-assistant",
    demoUrl: "#",
  },
  {
    slug: "distributed-inference-router",
    title: "Low-Latency Distributed Inference Router",
    category: "systems",
    type: "Distributed Systems",
    problem:
      "Routing inference requests across a heterogeneous GPU fleet while preserving tail latency under bursty load.",
    oneLiner:
      "A request router that holds p99 flat under 4× traffic spikes across a mixed-GPU fleet.",
    whyItMatters:
      "Fleet utilization and tail latency usually trade against each other. A smarter scheduler buys both at once.",
    constraints: [
      "Heterogeneous hardware: A100 / L4 / consumer GPUs in the same pool.",
      "Request arrival is bursty and bimodal (long-context + short-prompt).",
      "No request can be dropped or re-issued more than once.",
    ],
    approach: [
      "Modeled queue dynamics as an M/G/k system to pick a target utilization per pool.",
      "Adopted least-outstanding-tokens scheduling instead of least-connections.",
      "Built a control loop that shifts traffic between pools on a 250 ms cadence.",
    ],
    architecture:
      "client → admission control → predictor → per-pool queue → worker → response cache",
    implementation: [
      "Lock-free intrusive queues per worker; no allocator on the hot path.",
      "epoll-based reactor with a fixed thread pool sized to physical cores.",
      "Chaos tests that randomly partition pools and assert SLO compliance.",
    ],
    results: [
      { label: "p99 latency", value: "+8%" },
      { label: "GPU utilization", value: "+34%" },
      { label: "drops under spike", value: "0" },
      { label: "fleet cost", value: "-22%" },
    ],
    headlineMetric: { label: "fleet cost reduction at equal SLO", value: "-22%" },
    tradeoffs: [
      "The token-aware scheduler needs a per-model latency profile; new models require a calibration run.",
      "Sticky routing is disabled — KV-cache locality is sacrificed for evenness.",
    ],
    reflection:
      "Schedulers age well. The model will be replaced in six months; the queueing math will not.",
    stack: ["Rust", "Tokio", "gRPC", "Redis", "Prometheus"],
    techStack: ["Rust", "Tokio", "gRPC", "Prometheus"],
    keyMetric: "−22% fleet cost at equal SLO under 4× spikes",
    githubUrl: "https://github.com/[username]/inference-router",
    demoUrl: "#",
  },
  {
    slug: "parameter-optimization-study",
    title: "Optimizer Sensitivity at Scale",
    category: "systems",
    type: "Research / Systems",
    problem:
      "Mapping how second-order optimizers behave under different sharding strategies at the 3B–13B scale.",
    oneLiner:
      "An empirical map of optimizer behavior across sharding regimes at 3B–13B.",
    whyItMatters:
      "Most published optimizer results are at one scale and one sharding. The interactions matter more than either knob alone.",
    constraints: [
      "Fixed compute budget across the full sweep.",
      "Comparable wall-clock and step-count axes for every run.",
      "Reproducible from a single config file.",
    ],
    approach: [
      "Designed a 3-axis sweep: optimizer × sharding × precision.",
      "Used a Sobol sequence for the sub-axis hyperparameters to avoid grid bias.",
      "Standardized loss curves on tokens-seen, not steps, to make plots comparable.",
    ],
    architecture:
      "config → launcher → FSDP/ZeRO trainer → per-step telemetry → unified parquet → notebooks",
    implementation: [
      "Single trainer entry point, sharding strategy chosen at runtime.",
      "All telemetry written as columnar parquet for cheap re-analysis.",
      "Run manifests pinned by content hash so any chart can be re-derived.",
    ],
    results: [
      { label: "configs swept", value: "184" },
      { label: "compute used", value: "12k GPU-h" },
      { label: "best speedup", value: "1.9×" },
      { label: "report length", value: "28 pages" },
    ],
    headlineMetric: { label: "training speedup at matched loss", value: "1.9×" },
    tradeoffs: [
      "Held data mix constant; data effects are out of scope.",
      "Did not extend to >13B due to budget — extrapolations are flagged in the report.",
    ],
    reflection:
      "The most useful artifact wasn't the winning config — it was the parquet of every loss curve. Future-me will keep mining it.",
    stack: ["PyTorch", "FSDP", "ZeRO", "Slurm", "DuckDB"],
    techStack: ["PyTorch", "FSDP", "ZeRO", "Slurm"],
    keyMetric: "1.9× training speedup at matched loss across 184 configs",
    githubUrl: "https://github.com/[username]/optimizer-sensitivity",
    demoUrl: "#",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);