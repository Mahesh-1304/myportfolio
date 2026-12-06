export type ProjectCategory = "All" | "AI & RAG" | "Computer Vision" | "Data & BI";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  summary: string;
  problem: string;
  architecture: string[];
  impact: string;
  metrics: { label: string; value: string }[];
  image: string;
  tech: string[];
  live?: string;
  github: string;
  featured?: boolean;
}

export const SITE_CONFIG = {
  name: "Mahesh",
  fullName: "Mahesh",
  role: "AI & Data Science Engineer",
  tagline: "Building intelligent systems and tactile web interfaces.",
  bio: "Final-year B.Tech AI & Data Science student crafting production RAG pipelines, computer vision models, executive analytics dashboards, and responsive React applications.",
  location: "Chhatrapati Sambhajinagar, India",
  availability: "Open to 2026 SWE, AI/ML & Data Analytics roles",
  email: "mahesh.dev1304@gmail.com",
  github: "https://github.com/Mahesh-1304",
  linkedin: "https://www.linkedin.com",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "docmind-rag",
    title: "DocMind",
    subtitle: "Production RAG Document Intelligence",
    category: "AI & RAG",
    year: "2025",
    role: "Full-Stack AI Engineer",
    summary:
      "Retrieval-Augmented Generation system enabling users to upload PDF and DOCX files, index semantic chunks in FAISS, and query documents with low-latency Groq inference.",
    problem:
      "Long technical reports and multi-document knowledge bases are tedious to search by keyword alone, and naive LLM prompts hallucinate without grounded context citations.",
    architecture: [
      "Document ingestion pipeline parsing PDF and DOCX streams into overlapping semantic chunks",
      "Sentence Transformers embedding layer indexing dense vectors inside a FAISS similarity store",
      "FastAPI retrieval endpoint ranking top-k passages and streaming grounded answers via Groq LLM",
    ],
    impact:
      "Deployed end-to-end on Render with sub-second vector lookup and source-grounded Q&A across uploaded multi-page documents.",
    metrics: [
      { label: "Vector Index", value: "FAISS L2" },
      { label: "Inference Engine", value: "Groq LPU" },
      { label: "Supported Formats", value: "PDF / DOCX" },
    ],
    image:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=1200&auto=format&fit=crop",
    tech: [
      "FastAPI",
      "Python",
      "FAISS",
      "Sentence Transformers",
      "Groq",
      "Render",
    ],
    live: "https://docmind-bitu.onrender.com",
    github: "https://github.com/Mahesh-1304/rag-chatbot-deploy",
    featured: true,
  },
  {
    id: "deepfake-detection",
    title: "Deepfake Detection System",
    subtitle: "CNN-Driven Synthetic Media Classifier",
    category: "Computer Vision",
    year: "2025",
    role: "ML Engineer",
    summary:
      "Deep learning vision pipeline trained to distinguish manipulated and AI-generated faces from authentic media using convolutional feature extraction and OpenCV preprocessing.",
    problem:
      "Synthetic facial manipulation degrades trust in digital media and often introduces subtle spatial artifacts invisible to casual inspection.",
    architecture: [
      "OpenCV frame extraction and face-region alignment across video and image inputs",
      "Normalized spatial tensor pipeline feeding a TensorFlow convolutional classifier",
      "Confidence scoring layer surfacing real vs. synthetic probability distributions",
    ],
    impact:
      "Automated media verification workflow capable of flagging spatial blending inconsistencies across compressed frames.",
    metrics: [
      { label: "Backbone", value: "TensorFlow CNN" },
      { label: "Pre-processing", value: "OpenCV ROI" },
      { label: "Task", value: "Binary Classification" },
    ],
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV"],
    github: "https://github.com/Mahesh-1304/deepfake-detection",
  },
  {
    id: "facial-emotion-recognition",
    title: "Facial Emotion Recognition",
    subtitle: "Real-Time Affective Vision Pipeline",
    category: "Computer Vision",
    year: "2024",
    role: "Computer Vision Developer",
    summary:
      "Real-time facial expression detection engine built with TensorFlow and OpenCV to classify multiple emotional states from live camera streams.",
    problem:
      "Human-computer interfaces rarely adapt to user affect in real time without heavy cloud round-trips.",
    architecture: [
      "Haar cascade / OpenCV bounding-box face detector running per-frame on video feed",
      "Grayscale ROI normalization feeding a multi-class CNN emotion classifier",
      "Live overlay rendering predicted emotion labels and confidence scores in real time",
    ],
    impact:
      "Low-overhead local inference pipeline demonstrating real-time multi-class affective classification.",
    metrics: [
      { label: "Stream Mode", value: "Real-Time Webcam" },
      { label: "Framework", value: "TensorFlow" },
      { label: "Detector", value: "OpenCV" },
    ],
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "TensorFlow", "OpenCV", "CNN"],
    github: "https://github.com/Mahesh-1304/facial-expression-detection",
  },
  {
    id: "supply-chain-analytics",
    title: "Supply Chain Analytics",
    subtitle: "Logistics Bottleneck & Inventory EDA",
    category: "Data & BI",
    year: "2024",
    role: "Data Analyst",
    summary:
      "Exploratory data analysis uncovering fulfillment bottlenecks, supplier lead-time variance, and inventory optimization levers across operational datasets.",
    problem:
      "Fragmented shipping and warehouse logs hide cost-driver suppliers and stockout risk patterns across SKUs.",
    architecture: [
      "Data cleaning, outlier profiling, and missing-value imputation using Pandas",
      "Lead-time, defect-rate, and carrying-cost correlation analysis across supplier tiers",
      "Visual diagnostic charts highlighting high-risk routes and reorder thresholds",
    ],
    impact:
      "Translated raw operational records into clear supplier scorecards and bottleneck reduction recommendations.",
    metrics: [
      { label: "Workflow", value: "End-to-End EDA" },
      { label: "Stack", value: "Pandas & Matplotlib" },
      { label: "Focus", value: "Lead-Time & SKU Risk" },
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "Pandas", "EDA", "Matplotlib"],
    github: "https://github.com/Mahesh-1304/supply-chain-analysis",
  },
  {
    id: "trader-sentiment-analysis",
    title: "Trader Sentiment Analysis",
    subtitle: "Financial NLP Polarity Engine",
    category: "AI & RAG",
    year: "2024",
    role: "NLP Developer",
    summary:
      "Natural language processing pipeline classifying trader discussions and market commentary into bullish and bearish sentiment signals.",
    problem:
      "Retail and social trading commentary moves faster than structured fundamentals and contains noisy domain slang.",
    architecture: [
      "Text normalization, tokenization, and financial stopword filtering pipeline",
      "Feature vectorization and supervised ML classification across sentiment classes",
      "Aggregated bullish vs. bearish momentum distribution reporting",
    ],
    impact:
      "Structured unstructured market chatter into measurable sentiment indicators for exploratory trend correlation.",
    metrics: [
      { label: "Domain", value: "Financial NLP" },
      { label: "Output", value: "Bullish / Bearish" },
      { label: "Pipeline", value: "Scikit-learn" },
    ],
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "NLP", "Machine Learning", "Sentiment Analysis"],
    github: "https://github.com/Mahesh-1304/trader-sentiment-analysis",
  },
  {
    id: "powerbi-job-market",
    title: "Power BI Job Market Dashboard",
    subtitle: "Executive Compensation & Skill Telemetry",
    category: "Data & BI",
    year: "2024",
    role: "BI Analyst",
    summary:
      "Interactive Power BI executive dashboard modeling salary benchmarks, in-demand technical skills, and role distribution across the data job market using DAX.",
    problem:
      "Job seekers and hiring managers lack a unified interactive view comparing role pay bands against skill requirements.",
    architecture: [
      "Relational star-schema data modeling with Power Query transformations",
      "Custom DAX measures for median compensation, demand share, and dynamic slicing",
      "Multi-filter interactive report layout across roles, seniority, and skill clusters",
    ],
    impact:
      "Delivered self-service analytical views revealing high-leverage skill combinations and compensation spreads.",
    metrics: [
      { label: "BI Engine", value: "Power BI + DAX" },
      { label: "Model", value: "Star Schema" },
      { label: "Scope", value: "Pay & Skill Demand" },
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    tech: ["Power BI", "DAX", "Data Visualization", "Analytics"],
    github: "https://github.com/Mahesh-1304/powerbi-data-jobs-dashboard",
  },
];

export const DISCIPLINES = [
  {
    title: "AI & Retrieval Systems",
    description:
      "Designing grounded RAG workflows, dense vector indexing with FAISS, NLP sentiment classifiers, and TensorFlow computer vision pipelines.",
    capabilities: ["RAG Architecture", "FAISS Vector Search", "NLP & LLMs", "Computer Vision"],
  },
  {
    title: "Data & Business Intelligence",
    description:
      "Turning messy operational datasets into decision-ready KPIs, cohort insights, and interactive Power BI star-schema models.",
    capabilities: ["Exploratory Data Analysis", "Power BI & DAX", "SQL & Cohort Modeling", "A/B Experimentation"],
  },
  {
    title: "Frontend Product Engineering",
    description:
      "Shipping accessible, responsive React and Next.js interfaces with fluid motion, WebGL shaders, and thoughtful interaction design.",
    capabilities: ["Next.js App Router", "TypeScript & React", "Tailwind CSS", "Motion & WebGL"],
  },
];

export const EXPERIENCES = [
  {
    role: "Frontend Developer",
    company: "Freelance",
    period: "2024 — Present",
    summary:
      "Designing and engineering responsive web applications and interactive portfolio experiences with Next.js, TypeScript, Tailwind CSS, and motion choreography.",
  },
  {
    role: "AI & Data Analytics Builder",
    company: "Independent & Applied Projects",
    period: "2023 — Present",
    summary:
      "Built end-to-end RAG chatbots, CNN computer vision classifiers, and Power BI analytics dashboards from data ingestion through cloud deployment.",
  },
];

export const EDUCATION = [
  {
    college: "CSMSS Chh. Shahu College of Engineering",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    period: "2022 — 2026",
    description:
      "Coursework and applied research focused on machine learning, statistical analytics, natural language processing, computer vision, and full-stack data products.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Microsoft Data Analytics Using Power BI",
    issuer: "Microsoft",
  },
  {
    title: "SQL Problem Solving",
    issuer: "HackerRank",
  },
  {
    title: "Machine Learning",
    issuer: "NPTEL",
  },
  {
    title: "Data Analytics with Python",
    issuer: "NPTEL",
  },
];
