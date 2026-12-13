import type {
  CredentialGroup,
  ExperienceRole,
  Project,
  SkillGroup,
} from "./types";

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
    statusLabel: "Restricted public demo — V2.0 frozen",
    summary:
      "A financial-audit desk that compares synthetic supplier invoices with contracts and procurement policies, and confirms a sterling loss only when a closed rule, a Decimal calculation, and a quote on the named page all agree.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PyMuPDF",
      "SQLite",
      "Docker",
      "GitHub Actions",
      "Terraform",
    ],
    focus:
      "Audit-scoped retrieval, LangGraph orchestration, Decimal verification, and a restricted Azure public demo",
    github:
      "https://github.com/sai-nithin-battu/mantis/tree/fix/v2-render-deployment",
    live: "https://mantis-v2.nicesea-55858031.germanywestcentral.azurecontainerapps.io",
    featured: true,
    status: "live",
    problem:
      "A reviewer comparing a supplier invoice with a contract and a procurement policy can miss a rate difference, or can trust a model summary whose citation is not on the page. Findings need a traceable evidence path, not an unverified narrative.",
    architecture:
      "The restricted V2 public demo is FastAPI behind Azure Container Apps HTTPS ingress, a LangGraph workflow, an offline rules reviewer, citation and Decimal checks, a per-audit lexical index, and ephemeral SQLite. Hosted inference is off.",
    evaluation:
      "GitHub Actions run 49045607810 succeeded with 225 passed, 3 skipped and 26 deselected. Embedding tests were not executed. Historical V1 scores remain in BENCHMARKS.md and are not V2 results.",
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

export const credentialGroups: CredentialGroup[] = [
  {
    org: "Amazon Web Services",
    logo: "/logos/aws.svg",
    items: [
      {
        id: "aws-ai-practitioner",
        title: "AWS Certified AI Practitioner",
        issuer: "Amazon Web Services",
        org: "Amazon Web Services",
        kind: "certification",
        category: "Cloud and AI",
        topics: ["AWS", "Generative AI"],
        logo: "/logos/aws.svg",
      },
    ],
  },
  {
    org: "Anthropic",
    logo: "/logos/anthropic.svg",
    logoInvert: true,
    items: [
      {
        id: "anthropic-bedrock",
        title: "Anthropic Academy (Claude with Amazon Bedrock)",
        issuer: "Anthropic Academy",
        org: "Anthropic",
        kind: "course",
        category: "AI Engineering",
        topics: ["Claude", "Amazon Bedrock"],
        logo: "/logos/anthropic.svg",
        logoInvert: true,
        note: "Academy course. Not a professional Anthropic certification.",
      },
      {
        id: "claude-mcp-intro",
        title: "Introduction to Model Context Protocol",
        issuer: "Anthropic",
        org: "Anthropic",
        date: "Dec 2026",
        kind: "course",
        category: "AI Engineering",
        topics: ["MCP"],
        credentialId: "0f1394cbcd0b18cacd640fc844bee3ed",
        verifyUrl:
          "https://academy.claude.com/verify/0f1394cbcd0b18cacd640fc844bee3ed",
        logo: "/logos/anthropic.svg",
        logoInvert: true,
        note: "Claude Academy course. Not a professional Anthropic certification.",
      },
      {
        id: "claude-mcp-advanced",
        title: "Model Context Protocol: Advanced topics",
        issuer: "Anthropic",
        org: "Anthropic",
        date: "Dec 2026",
        kind: "course",
        category: "AI Engineering",
        topics: ["MCP"],
        credentialId: "2cc11406659221d97d87a278d079faf5",
        verifyUrl:
          "https://academy.claude.com/verify/2cc11406659221d97d87a278d079faf5",
        logo: "/logos/anthropic.svg",
        logoInvert: true,
        note: "Claude Academy course. Not a professional Anthropic certification.",
      },
    ],
  },
  {
    org: "FlyRank AI",
    logo: "/logos/flyrank.svg",
    items: [
      {
        id: "flyrank-ai-fluency",
        title: "FlyRank AI Internship — AI Fluency",
        issuer: "FlyRank AI",
        org: "FlyRank AI",
        date: "Dec 2026",
        kind: "internship",
        category: "Professional Development",
        topics: ["AI Agents", "Workflow Automation"],
        credentialId: "FR-D11-D7B61-24B20",
        verifyUrl:
          "https://internship.flyrank.ai/verify/FR-D11-D7B61-24B20?first_name=Sai",
        logo: "/logos/flyrank.svg",
        note: "Internship credential.",
      },
    ],
  },
  {
    org: "Simplilearn",
    logo: "/logos/simplilearn.svg",
    logoOnLight: true,
    items: [
      {
        id: "simplilearn-k8s-intro",
        title: "Introduction to Kubernetes",
        issuer: "Simplilearn",
        org: "Simplilearn",
        date: "Dec 2026",
        kind: "course",
        category: "Cloud and DevOps",
        topics: ["Kubernetes Fundamentals"],
        credentialId: "11144346",
        verifyUrl: "https://simpli-web.app.link/e/aQnbOej9J8b",
        logo: "/logos/simplilearn.svg",
        logoOnLight: true,
        note: "Course completion. Not CKA or CKAD, and not a claim of production Kubernetes experience.",
      },
    ],
  },
];

export const certifications = credentialGroups.flatMap((group) =>
  group.items.map((item) => item.title),
);
