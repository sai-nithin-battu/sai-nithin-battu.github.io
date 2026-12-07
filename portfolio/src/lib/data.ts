import type { ExperienceRole, Project, SkillGroup } from "./types";

export const profile = {
  name: "Sai Nithin Battu",
  shortName: "SN",
  role: "AI Engineer",
  headline:
    "AI Engineer — Taking Generative AI, Agents & Computer Vision from Prototype to Production.",
  intro:
    "MSc Artificial Intelligence candidate at Teesside University with commercial experience building RAG pipelines, enterprise Azure AI integrations, and PyTorch deep learning systems.",
  status: "Available for UK AI Engineer Roles • MSc AI (Jan 2027)",
  email: "sainithinbattu166@gmail.com",
  location: "Middlesbrough, UK",
  openness: "Open to Hybrid in London, Manchester & Leeds",
  github: "https://github.com/sai-nithin-battu",
  linkedin: "https://www.linkedin.com/in/sai-nithin-battu-3818992b2",
  cvPath: "/cv.pdf",
} as const;

export const projects: Project[] = [
  {
    id: "mantis",
    title: "Mantis — Multi-Agent Financial Auditing System",
    tag: "Generative AI · Agentic Systems · LLMOps",
    statusLabel: "Published Engineering Preview — v2.0.0-preview.2",
    summary:
      "Engineered a multi-agent financial auditing system that identifies discrepancies across supplier invoices, contracts and procurement policies. Combines audit-scoped RAG, LangGraph orchestration and deterministic financial verification to produce traceable findings. Supports persistent audit jobs, human review, MCP integration, automated recovery and operational observability.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Groq",
      "LlamaIndex",
      "FastEmbed",
      "PostgreSQL",
      "SQLite",
      "MCP",
      "n8n",
      "OpenTelemetry",
      "Docker",
      "GitHub Actions",
      "Terraform",
    ],
    focus:
      "Audit-scoped RAG, LangGraph orchestration, Decimal verification, persistent jobs, and explicit incomplete, failed and degraded states",
    highlights: [
      {
        title: "Tests",
        detail: "228 passing tests across local test selections.",
      },
      {
        title: "Live validation",
        detail:
          "7/7 synthetic live validation cases passed on the first attempt.",
      },
      {
        title: "Latency",
        detail: "1.75 seconds average live audit latency.",
      },
      {
        title: "Verified discrepancy",
        detail:
          "£400 verified financial discrepancy in a synthetic multi-invoice audit.",
      },
    ],
    github: "https://github.com/sai-nithin-battu/mantis",
    live: "https://mantis-laoq.onrender.com/",
    links: [
      {
        label: "Source",
        href: "https://github.com/sai-nithin-battu/mantis",
      },
      {
        label: "Latest Release",
        href: "https://github.com/sai-nithin-battu/mantis/releases/tag/v2.0.0-preview.2",
      },
      {
        label: "CI",
        href: "https://github.com/sai-nithin-battu/mantis/actions/runs/47752453042",
      },
      {
        label: "LinkedIn",
        href: "https://lnkd.in/p/eFbn-EUW",
      },
    ],
    placeholders: [
      "£400 audit",
      "Architecture",
      "GitHub release",
      "CI",
    ],
    featured: true,
    status: "live",
    problem:
      "A reviewer comparing supplier invoices with contracts and procurement policies can miss a rate difference, or can trust a model summary whose citation is not on the page. Findings need a traceable evidence path, not an unverified narrative.",
    architecture:
      "FastAPI serves a desk and a job API. LangGraph runs extract, audit, verify and review as a fixed workflow — the model does not choose the next node. Policy retrieval is scoped to the current audit. SQLite is the default store; PostgreSQL 16 was tested locally for jobs. Groq stays behind an explicit switch. MCP is a stdio reader for one authorised audit.",
    evaluation:
      "Live evaluation used seven synthetic development cases on Groq openai/gpt-oss-120b. All seven passed on the first attempt. That is not an independent evaluation. Average live audit latency was 1.75 seconds. A synthetic two-invoice audit confirmed a £400 discrepancy. Local test selections recorded 228 passing tests. Additional expenditure was £0.",
    caseStudy: [
      {
        label: "Business problem",
        body: "A reviewer comparing supplier invoices with contracts and procurement policies can miss a rate difference, or can trust a model summary whose citation is not on the page. Findings need a traceable evidence path, not an unverified narrative.",
      },
      {
        label: "System architecture",
        body: "FastAPI serves a desk and a job API. LangGraph runs extract, audit, verify and review as a fixed workflow — the model does not choose the next node. Policy retrieval is scoped to the current audit. SQLite is the default store; PostgreSQL 16 was tested locally for jobs. Groq stays behind an explicit switch. MCP is a stdio reader for one authorised audit.",
      },
      {
        label: "AI engineering lifecycle",
        body: "Rules and prompts were developed against an unsigned development set, so those scores stay provisional. The held-out split was not executed. Hosted inference is off unless an allowlisted Groq model is switched on. Prompt versions are checksummed. Live evaluation used seven synthetic development cases on the first pass.",
      },
      {
        label: "Deterministic financial verification",
        body: "The model may name fields and pages. Confirmed sterling amounts come from Decimal arithmetic, rounded half-up to pence. A quote must appear on the named page with the claimed amount. Conflicting rates stay in review. The same £200 gap on two invoices confirms £400 in total.",
      },
      {
        label: "Security and reliability",
        body: "Uploads are size-limited and document text is treated as untrusted. Network mode uses one shared bearer token — not per-user identity and not tenant isolation. Jobs use content-hash idempotency, leases and fencing; delivery is at-least-once. Checkpoints are versioned JSON with a checksum; pickle files are refused.",
      },
      {
        label: "Live evaluation results",
        body: "Live evaluation used seven synthetic development cases on Groq openai/gpt-oss-120b. All seven passed on the first attempt. That is not an independent evaluation. Average live audit latency was 1.75 seconds. A synthetic two-invoice audit confirmed a £400 discrepancy. Local test selections recorded 228 passing tests. Additional expenditure was £0.",
      },
      {
        label: "Engineering challenges and solutions",
        body: "A failed LLM request was initially interpreted as a clean audit. Explicit incomplete, failed and degraded workflow states now stop a missing or refused model response from looking like a clean bill of health. Per-audit retrieval closed cross-audit clause leaks. Only citation-checked, calculator-confirmed findings change the rule-checked risk score.",
      },
      {
        label: "Deployment and infrastructure",
        body: "A live desk is published on Render. A non-root Docker image was built locally and was not published. GitHub Actions runs the CI workflow. Azure Terraform validated with terraform validate; it was not applied, and the application has no blob-storage adapter. n8n was exercised locally against Compose; it does not send email or move money.",
      },
      {
        label: "Current limitations",
        body: "This is a published engineering preview, not a production system. It has no independent evaluation, no enterprise adoption, and no real financial savings. Azure is not deployed. Held-out labels are unsigned and unexecuted. SQLite supports one writer. OpenTelemetry spans stay in memory; no collector is configured.",
      },
    ],
  },
  {
    id: "deepfake",
    title: "Deepfake Detection for Platform Integrity",
    tag: "Computer Vision • Research Ethics Cleared",
    summary:
      "Benchmarking and evaluating deepfake detection models for real-world content moderation and platform integrity workflows.",
    stack: [
      "PyTorch",
      "Python",
      "FaceForensics++",
      "140k-Real-and-Fake-Faces",
      "Google Colab",
    ],
    focus:
      "Model fine-tuning, cross-dataset generalisation, rigorous evaluation metrics, and Responsible AI governance",
    github: "https://github.com/sai-nithin-battu/MSc-Deepfake-Detection",
    status: "research",
    problem:
      "Synthetic media is now cheap to produce and hard to trust. Content platforms need detection systems that hold up under compression, identity variation, and distribution shift — not just leaderboard scores on a single dataset. The research question is whether fine-tuned vision models can generalise well enough to support real moderation and platform-integrity workflows.",
    architecture:
      "A PyTorch research pipeline fine-tunes detection models on FaceForensics++ and 140k-Real-and-Fake-Faces, with a Spatial Attention Module variant explored in a companion notebook. Training and ablation run on Google Colab with hardware acceleration, then models are compared under matched preprocessing so architecture choices, not data quirks, drive the result.",
    evaluation:
      "Evaluation emphasises cross-dataset generalisation, false-positive behaviour, and inference practicality rather than in-domain accuracy alone. The study is research-ethics cleared and framed with Responsible AI governance: documenting failure modes, dataset bias, and the limits of automated moderation before any production recommendation.",
  },
  {
    id: "careero",
    title: "Careero — AI Career Guidance & Mentorship Platform",
    tag: "Generative AI • Full-Stack Product",
    summary:
      "Full-stack AI career guidance web application built with FastAPI, Google Gemini API, Google OAuth 2.0, and SQLite to help secondary and undergraduate students explore career pathways independently. Features a culturally grounded AI mentor (Bramhi), a struggle-to-story matcher with multi-voice audio narration, and sample student profiles alongside a recruiter/school access code gate.",
    stack: [
      "FastAPI",
      "Python",
      "Google Gemini API",
      "Google OAuth 2.0",
      "SQLite",
      "Vercel",
    ],
    focus:
      "Conversational UX, structured LLM outputs, OAuth, and full-stack product engineering",
    github: "https://github.com/sai-nithin-battu/Careero",
    live: "https://careero-in.vercel.app/",
    status: "live",
    problem:
      "Secondary and undergraduate students are asked to make high-stakes career decisions with generic advice and unstructured chatbots. They need a culturally grounded mentor that can map pathways independently, return a concrete blueprint, and make the guidance feel human — not a wall of undifferentiated LLM text.",
    architecture:
      "Careero is a full-stack FastAPI application on Vercel, using the Google Gemini API, Google OAuth 2.0, and SQLite. Bramhi, a culturally grounded AI mentor, returns structured career guidance; a struggle-to-story matcher adds multi-voice audio narration. Sample student profiles sit alongside a recruiter/school access-code gate so guests can explore the product while quota-controlled sessions reach the live mentor.",
    evaluation:
      "Success is judged by conversational quality, schema reliability of structured outputs, and whether students can explore pathways without a recruiter standing over them. Google OAuth and the access-code gate bound cost and abuse, while the Vercel deployment keeps the product reachable for school and recruiter previews.",
  },
];

export const experience: ExperienceRole[] = [
  {
    title: "AI Developer & Generalist (Full-time)",
    company: "Claro Soft Solutions",
    period: "Dec 2023 – Dec 2024",
    location: "Hyderabad, Telangana, India (On-site)",
    summary:
      "Built AI application prototypes and RAG pipelines on the Microsoft Azure stack.",
    bullets: [
      "Developed 3 AI application prototypes in Python, pairing backend LLM workflows with Streamlit and Gradio interfaces, and prepared 2 of them for deployment.",
      "Built a RAG pipeline (LangChain, LlamaIndex, vector embeddings) over 500+ pages of documentation and evaluated it with 100 test prompts across several prompt configurations.",
      "Integrated 2 LLM endpoints into application workflows with Azure OpenAI Service, Microsoft Graph, Power Platform, and Dynamics 365.",
      "Compared 3 model configurations on precision, recall, and F1-score, and measured average response latency across 100 test requests.",
      "Worked with data scientists, product teams, and domain experts to turn business requirements into AI solutions, and monitored live systems for stability, security, and output quality.",
    ],
  },
  {
    title: "Artificial Intelligence Intern (Internship)",
    company: "Claro Soft Solutions",
    period: "Aug 2023 – Dec 2023",
    location: "Hyderabad, Telangana, India (On-site)",
    bullets: [
      "Cleaned and preprocessed a 5,000-record dataset, tested 3 machine learning algorithms against 4 evaluation metrics, and ran 5 feasibility experiments with emerging AI tools.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Generative AI & Agents",
    items: [
      "LLMs",
      "RAG Pipelines",
      "LangChain",
      "LlamaIndex",
      "Vector Databases",
      "Prompt Engineering & Guardrails",
      "Multi-Agent Workflows",
    ],
  },
  {
    title: "Machine Learning & Vision",
    items: [
      "PyTorch",
      "Computer Vision (Classification & Detection)",
      "Model Evaluation",
      "Fine-Tuning",
      "Responsible AI",
    ],
  },
  {
    title: "Engineering & Cloud",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Git",
      "Docker",
      "Microsoft Azure (Azure OpenAI, Graph, Power Platform)",
      "AWS",
    ],
  },
];

export const education = [
  {
    title: "MSc Artificial Intelligence with Advanced Practice",
    place: "Teesside University, UK",
    period: "Jan 2025 – Jan 2027",
  },
  {
    title: "B.Tech Artificial Intelligence & Machine Learning",
    place: "Bachelor of Technology",
    period: "Sept 2020 – May 2024",
  },
];

export const certifications = [
  "AWS Certified AI Practitioner",
  "Anthropic Academy (Claude with Amazon Bedrock)",
];
