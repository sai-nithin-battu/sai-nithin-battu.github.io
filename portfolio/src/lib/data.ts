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
    title: "Mantis — Enterprise Multi-Agent Financial Auditing System",
    tag: "Multi-Agent Systems • Production",
    summary:
      "Containerised multi-agent auditing platform that cross-checks vendor contracts, invoices, and procurement policies for overcharges and policy breaches, combining deterministic citation verification, vector policy retrieval, and prompt-injection defence.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LlamaIndex",
      "Pinecone",
      "Pydantic v2",
      "Docker",
      "GitHub Actions",
      "Terraform",
      "AWS",
    ],
    focus:
      "Full-document parsing, policy RAG, deterministic citation verification, prompt-injection defence, and AWS Terraform IaC",
    highlights: [
      {
        title: "Full-Document Parsing & Policy RAG",
        detail:
          "Full-page PyMuPDF parsing (keeping contract and invoice pricing tables intact) paired with LlamaIndex, FastEmbed, and Pinecone vector retrieval for governing policy clauses, orchestrated via LangGraph and Pydantic v2.",
      },
      {
        title: "Benchmarked Reliability & Security",
        detail:
          "Achieved 88.9% F1 (100% Recall, 80.0% Precision, 0.0% hallucinated citations) on live labelled audit packs; detected 3/3 adversarial indirect prompt-injection test cases (hidden instruction overrides in vendor invoices) without suppressing financial discrepancies.",
      },
      {
        title: "Local Scale & Cloud IaC",
        detail:
          "Benchmarked 55.92 docs/s local pipeline throughput at 100 documents (PDF parsing, FastEmbed indexing, and LangGraph orchestration at concurrency 8 with a 15 ms simulated LLM delay). Includes 25/25 pytest tests, GitHub Actions CI, non-root Docker container deployed live on Render, and AWS infrastructure defined using Terraform (ECS Fargate, S3, CloudWatch).",
      },
    ],
    github: "https://github.com/sai-nithin-battu/mantis",
    live: "https://mantis-laoq.onrender.com/",
    featured: true,
    status: "live",
    problem:
      "Vendor contracts, invoices, and procurement policies must be cross-checked for overcharges and policy breaches. Findings need deterministic citation verification, vector policy retrieval, and prompt-injection defence rather than an unverified model summary.",
    architecture:
      "Full-Document Parsing & Policy RAG: Full-page PyMuPDF parsing (keeping contract and invoice pricing tables intact) paired with LlamaIndex, FastEmbed, and Pinecone vector retrieval for governing policy clauses, orchestrated via LangGraph and Pydantic v2.",
    evaluation:
      "Benchmarked Reliability & Security: Achieved 88.9% F1 (100% Recall, 80.0% Precision, 0.0% hallucinated citations) on live labelled audit packs; detected 3/3 adversarial indirect prompt-injection test cases (hidden instruction overrides in vendor invoices) without suppressing financial discrepancies. Local Scale & Cloud IaC: Benchmarked 55.92 docs/s local pipeline throughput at 100 documents (PDF parsing, FastEmbed indexing, and LangGraph orchestration at concurrency 8 with a 15 ms simulated LLM delay). Includes 25/25 pytest tests, GitHub Actions CI, non-root Docker container deployed live on Render, and AWS infrastructure defined using Terraform (ECS Fargate, S3, CloudWatch).",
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
