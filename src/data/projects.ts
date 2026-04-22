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
}

export const projects: Project[] = [
  {
    slug: "cifar100-hybrid-architectures",
    title: "CIFAR-100 Hybrid Architectures",
    category: "ai",
    type: "AI / Computer Vision",
    problem:
      "Achieving competitive image classification accuracy on CIFAR-100 while minimising parameter count and GPU memory usage.",
    oneLiner: "51.71% test accuracy on CIFAR-100 in 11 epochs with a hybrid SqueezeNet–ResNet design.",
    whyItMatters:
      "Parameter-efficient architectures matter when compute is constrained. Proving that a hybrid fire-module and residual design can match heavier models is a step toward deployable vision at the edge.",
    constraints: [
      "Competitive accuracy on CIFAR-100 with a minimal parameter footprint.",
      "Training within a limited epoch budget (11 epochs).",
      "Significant reduction in latency and GPU memory via 1×1 squeeze convolutions.",
    ],
    approach: [
      "Designed a hybrid architecture combining FireModule (SqueezeNet) and ResidualBlock (ResNet) components across five model variants (Cifar100v1–v5).",
      "Used 1×1 squeeze convolutions to compress feature maps before expensive 3×3 expansions.",
      "Iterated model depth and skip-connection placement across variants to find the accuracy–efficiency frontier.",
      "Profiled GPU memory and latency at each variant to quantify the efficiency gains.",
    ],
    architecture:
      "input → FireModule stack → ResidualBlock stack → global avg pool → classifier head",
    implementation: [
      "Five model variants (v1–v5) with progressively refined fire-residual integration.",
      "Torchinfo used for parameter counting and layer-wise memory profiling.",
      "Matplotlib dashboards tracking train/val accuracy and loss per epoch across all variants.",
    ],
    results: [
      { label: "Test Accuracy", value: "51.71%" },
      { label: "Epochs", value: "11" },
      { label: "Architecture", value: "Cifar100v5" },
      { label: "Memory reduction", value: "Significant vs baseline" },
    ],
    headlineMetric: { label: "Test Accuracy (Cifar100v5)", value: "51.71%" },
    tradeoffs: [
      "Accuracy is competitive but not state-of-the-art — the goal was efficiency, not leaderboard position.",
      "Hybrid design adds architectural complexity compared to a pure SqueezeNet or ResNet baseline.",
    ],
    reflection:
      "The most honest result wasn't the accuracy number — it was how much memory the squeeze convolutions saved. Efficiency is a first-class metric.",
    stack: ["Python", "PyTorch", "Torchvision", "Torchinfo", "Matplotlib", "NumPy"],
    links: [{ label: "Repository", href: "#" }],
  },
  {
    slug: "flowers102-fine-grain-recognition",
    title: "Flowers102 Fine-Grain Recognition",
    category: "ai",
    type: "AI / Computer Vision",
    problem:
      "Evaluating the effectiveness of custom CNNs, Vision Transformers, and transfer learning for fine-grain classification when training data is limited.",
    oneLiner: "54.10% accuracy on Flowers102 in 10 epochs — transfer learning from lightweight backbones wins on small datasets.",
    whyItMatters:
      "Most real-world vision tasks don't have ImageNet-scale data. Understanding when and why transfer learning outperforms scratch training is directly applicable to low-data research settings.",
    constraints: [
      "Small dataset (Flowers102) with fine-grain inter-class similarity.",
      "Limited training budget — 10 epochs per model.",
      "Comparable evaluation across architectures trained from scratch vs. pre-trained.",
    ],
    approach: [
      "Trained a custom 6-layer CNN from scratch as the baseline.",
      "Fine-tuned ViT-B/16 and pre-trained SqueezeNet/GoogLeNet backbones on the same dataset.",
      "Compared accuracy, convergence speed, and generalisation across all strategies.",
      "Ran experiments on Apple Metal (MPS) for local GPU acceleration.",
    ],
    architecture:
      "pre-trained backbone → fine-tune head → softmax classifier (102 classes)",
    implementation: [
      "Custom 6-layer CNN built in PyTorch as a scratch-training baseline.",
      "ViT-B/16 fine-tuned with a replaced classification head.",
      "SqueezeNet and GoogLeNet backbones with frozen early layers and trainable heads.",
      "Apple Metal (MPS) backend used for local GPU acceleration.",
    ],
    results: [
      { label: "SqueezeNet (Transfer)", value: "54.10%" },
      { label: "Epochs", value: "10" },
      { label: "Custom CNN (Scratch)", value: "Baseline" },
      { label: "Key insight", value: "Transfer > Scratch" },
    ],
    headlineMetric: { label: "SqueezeNet Transfer Learning Accuracy", value: "54.10%" },
    tradeoffs: [
      "ViT-B/16 requires more compute and data to outperform lightweight transfer learning at this scale.",
      "Scratch-trained CNN is interpretable but significantly underperforms on fine-grain tasks.",
    ],
    reflection:
      "Transfer learning from a lightweight backbone isn't a shortcut — it's the right tool for small datasets. The experiment made that concrete.",
    stack: ["Python", "PyTorch", "Torchvision", "Apple Metal (MPS)"],
    links: [{ label: "Repository", href: "#" }],
  },
  {
    slug: "stellar-galactic-classification",
    title: "Stellar and Galactic Object Classification",
    category: "systems",
    type: "ML / Data Science",
    problem:
      "Automating the classification of stars, galaxies, and quasars from SDSS photometric and spectral data with interpretable model decisions.",
    oneLiner: "96.26% overall accuracy classifying astronomical objects from SDSS data using decision tree classifiers.",
    whyItMatters:
      "Manual classification of astronomical surveys is infeasible at scale. An accurate, interpretable ML pipeline that exposes feature importance is directly useful for downstream astrophysical analysis.",
    constraints: [
      "Multi-class classification across stars, galaxies, and quasars.",
      "Model decisions must be interpretable via feature importance analysis.",
      "Dataset sourced from SDSS photometric and spectral measurements.",
    ],
    approach: [
      "Built a classical ML pipeline using Decision Tree Classifiers with entropy criterion.",
      "Performed feature importance analysis to identify the most discriminative photometric features.",
      "Visualised decision boundaries and tree structure using Graphviz.",
      "Evaluated per-class performance with precision, recall, and F1-score.",
    ],
    architecture:
      "SDSS data → preprocessing → Decision Tree (entropy) → feature importance → per-class evaluation",
    implementation: [
      "Scikit-Learn Decision Tree Classifier with entropy criterion for information gain.",
      "Graphviz-rendered tree visualisation for interpretability.",
      "Seaborn and Matplotlib used for confusion matrices and feature importance plots.",
      "Per-class F1-score analysis to surface class-level performance differences.",
    ],
    results: [
      { label: "Overall Accuracy", value: "96.26%" },
      { label: "Stars F1-Score", value: "1.00" },
      { label: "Galaxies F1-Score", value: "0.94" },
      { label: "Quasars F1-Score", value: "0.95" },
    ],
    headlineMetric: { label: "Overall Classification Accuracy", value: "96.26%" },
    tradeoffs: [
      "Decision trees are interpretable but may not generalise as well as ensemble methods on noisier data.",
      "Pipeline is tuned for SDSS photometric features — portability to other surveys requires re-calibration.",
    ],
    reflection:
      "A carefully designed classical ML pipeline on the right dataset beats a complex model on the wrong one. Feature selection mattered more than architecture here.",
    stack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Graphviz"],
    links: [{ label: "Repository", href: "#" }],
  },
  {
    slug: "animap-wildlife-tracker",
    title: "Animap — Wildlife Tracker",
    category: "ai",
    type: "Mobile AI / Edge Inference",
    problem:
      "Streamlining wildlife incident reporting using mobile-first design, on-device AI recognition, and GPS-based geolocation — including in areas with limited connectivity.",
    oneLiner: "Real-time wildlife helpline platform with on-device species recognition and offline resiliency.",
    whyItMatters:
      "Wildlife incidents require fast, location-aware responses. A platform that works at the edge — without cloud round-trips — means faster help for injured or displaced animals in remote areas.",
    constraints: [
      "On-device inference with no cloud dependency for species recognition.",
      "Offline resiliency for remote areas with limited connectivity.",
      "Mobile-first design for rapid incident reporting in the field.",
    ],
    approach: [
      "Built a Flutter mobile app with Firebase backend for real-time incident management.",
      "Integrated TFLite and ONNX models for on-device species recognition.",
      "Implemented GPS-based geolocation for precise incident mapping.",
      "Designed metadata broadcast logic for offline resiliency in remote areas.",
    ],
    architecture:
      "Flutter app → TFLite/ONNX edge inference → Firebase backend → GPS geolocation → alert categorisation",
    implementation: [
      "TFLite and ONNX models deployed on-device for real-time species recognition without network dependency.",
      "Metadata broadcast logic enabling incident reporting in areas with limited connectivity.",
      "Categorised alert system for Injury, Sightings, and Displaced wildlife incidents.",
      "Google Maps API integration for GPS-based incident geolocation and mapping.",
    ],
    results: [
      { label: "Inference", value: "On-device (real-time)" },
      { label: "Connectivity", value: "Offline resilient" },
      { label: "Alert types", value: "3 categories" },
      { label: "Platform", value: "Mobile-first" },
    ],
    headlineMetric: { label: "Inference mode", value: "On-device, real-time" },
    tradeoffs: [
      "On-device model size is constrained by mobile hardware — accuracy trades against footprint.",
      "Firebase backend requires connectivity for full sync; offline mode captures metadata only.",
    ],
    reflection:
      "Edge AI isn't just about speed — it's about reliability where the network isn't. Designing for offline-first changed every architectural decision.",
    stack: ["Dart", "Flutter", "Firebase", "TFLite", "ONNX", "Google Maps API"],
    links: [{ label: "Repository", href: "#" }],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
