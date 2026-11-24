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
    featured: true,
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
    title: "Careero",
    tag: "Generative AI • Full-Stack Product",
    summary:
      'AI-powered career guidance web platform for students featuring "Bramhi", a persona-driven bilingual AI mentor delivering personalised career blueprints, matched stories, and audio narration.',
    stack: [
      "Google Gemini API",
      "Python",
      "Streamlit",
      "Prompt Engineering",
      "Audio Narration",
    ],
    focus:
      "Conversational UX, structured LLM outputs, rapid prototyping, and product-led AI engineering",
    live: "https://careero.in",
    status: "live",
    problem:
      "Students are asked to make high-stakes career decisions with generic advice and unstructured chatbots. They need a mentor that can listen in their language, return a concrete blueprint, and make the guidance feel human — not a wall of undifferentiated LLM text.",
    architecture:
      "Careero centres on Bramhi, a persona-driven bilingual mentor powered by the Google Gemini API. Prompt contracts force structured outputs (career blueprints, matched stories) which a Streamlit product surface renders as a conversational UX, with audio narration so guidance can be heard as well as read. The stack is deliberately thin so product iteration stays faster than the model layer.",
    evaluation:
      "Success is judged by conversational quality, schema reliability of structured outputs, and how quickly a prototype becomes a usable product. Guardrails in the prompt layer reduce drift and unsafe advice, while rapid prototyping keeps evaluation close to real student behaviour rather than isolated playground prompts.",
  },
  {
    id: "audit-agents",
    title: "Enterprise Multi-Agent Auditing System",
    tag: "Multi-Agent Systems • In Development",
    summary:
      "Production-oriented multi-agent architecture designed to autonomously ingest, cross-check, and audit 100+ enterprise documents with reliability guardrails.",
    stack: [
      "Python",
      "LangChain / LlamaIndex",
      "Vector Databases",
      "FastAPI",
      "Docker",
      "AWS",
    ],
    focus:
      "Scalable RAG, backend API engineering, containerisation, and LLMOps observability",
    status: "building",
    problem:
      "Enterprise audits stall when evidence lives across 100+ documents that no single analyst can cross-check consistently. Hallucinated citations and silent misses are unacceptable, so the system has to retrieve, compare, and flag contradictions with explicit reliability guardrails rather than a single unconstrained chat completion.",
    architecture:
      "A multi-agent graph ingests document corpora, embeds them into a vector store, and delegates retrieval, cross-checking, and audit-writing to specialised agents. A FastAPI service exposes the workflow; Docker packages it for repeatable environments; AWS hosts the production path. LangChain / LlamaIndex orchestrate RAG while the API boundary keeps model I/O observable.",
    evaluation:
      "The design is evaluated on citation faithfulness, contradiction recall, and operational reliability: containerised deploys, API latency, and LLMOps traces that show which agent failed and why. Guardrails bound tool use and require grounded excerpts before an audit finding is emitted.",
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
