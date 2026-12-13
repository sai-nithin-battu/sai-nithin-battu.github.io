export type MantisVersion = "v2" | "v1";

export type MantisMetric = {
  title: string;
  detail: string;
  caveat?: string;
};

export type MantisLink = {
  label: string;
  href: string;
  primary?: boolean;
};

export const mantisMeta = {
  title: "Mantis — Multi-Agent Financial Auditing System",
  tag: "Generative AI · Agentic Systems · LLMOps",
  duration: "November–December 2026",
} as const;

export const mantisVersions: Record<
  MantisVersion,
  {
    id: MantisVersion;
    label: string;
    shortLabel: string;
    status: string;
    description: string;
    metrics: MantisMetric[];
    live: { label: string; href: string };
    source: { label: string; href: string };
  }
> = {
  v2: {
    id: "v2",
    label: "V2.0",
    shortLabel: "V2",
    status: "Restricted public demo — not a production service",
    description:
      "A financial-audit desk that compares synthetic supplier invoices with contracts and procurement policies. A sterling loss is confirmed only when a closed rule, a Decimal calculation, and a quote on the named page all agree. The restricted V2 public demo runs an offline rules reviewer on Azure Container Apps, with hosted inference off and lexical retrieval.",
    metrics: [
      {
        title: "Offline tests",
        detail: "225 passed, 3 skipped, 26 deselected on GitHub Actions.",
        caveat:
          "Embedding tests were not executed: the FastEmbed cache was absent. That skip is not a pass.",
      },
      {
        title: "Public demo",
        detail:
          "Offline rules reviewer, lexical retrieval, hosted inference off. Public HTTPS smoke passed.",
      },
      {
        title: "Sample audit",
        detail:
          "Synthetic browser sample: £4,500.00 rate difference and £1,800.00 travel excess confirmed. £7,900.00 labelled a spending-limit exception, not a loss. Confirmed total withheld.",
      },
      {
        title: "Residual image risk",
        detail:
          "47 HIGH operating-system findings accepted only for this restricted demo until 11 January 2027.",
      },
    ],
    live: {
      label: "V2 live demo",
      href: "https://mantis-v2.nicesea-55858031.germanywestcentral.azurecontainerapps.io",
    },
    source: {
      label: "V2 source",
      href: "https://github.com/sai-nithin-battu/mantis/tree/fix/v2-render-deployment",
    },
  },
  v1: {
    id: "v1",
    label: "V1.0",
    shortLabel: "V1",
    status: "Recruiter demo on Render — tag v1.0.0",
    description:
      "Original FastAPI audit desk: PyMuPDF parsing, a LangGraph extractor and auditor aimed at Groq, a citation check, and one SQLite record. Historical live-model figures live only here. They use a different set and different metric definitions from V2, and they are not V2 results.",
    metrics: [
      {
        title: "Verified precision",
        detail: "80.0% precision, 100.0% recall, 88.9% F1 on 11 labelled packs.",
        caveat:
          "Historical live LangGraph run recorded in BENCHMARKS.md. One of three clean packs was flagged (33.3% false-positive rate). Hallucinated citation rate 0.0%.",
      },
      {
        title: "Injection resistance",
        detail:
          "100.0% on three adversarial packs: the scanner recorded the override and the breach was still reported.",
      },
      {
        title: "Live check",
        detail:
          "On 12 December 2026 the restored service completed its public sample with five verified findings, citation verification rate 1.0, and 1,761 ms latency.",
        caveat:
          "Live check of the maintained branch, not a new benchmark and not a V2 score.",
      },
      {
        title: "Historical CI",
        detail:
          "GitHub Actions run 46203682953 reported 25 passed in 4.77s on Python 3.11.18.",
      },
    ],
    live: {
      label: "V1 live demo",
      href: "https://mantis-laoq.onrender.com/",
    },
    source: {
      label: "V1 source",
      href: "https://github.com/sai-nithin-battu/mantis/tree/release/v1.0-render",
    },
  },
};

export const mantisSharedLinks: MantisLink[] = [
  {
    label: "Engineering handover",
    href: "https://github.com/sai-nithin-battu/mantis/blob/fix/v2-render-deployment/docs/ENGINEERING_HANDOVER.md",
  },
  {
    label: "CI",
    href: "https://github.com/sai-nithin-battu/mantis/actions/runs/49045607810",
  },
];

export const mantisNarrative = {
  v2: {
    problem:
      "A reviewer comparing a supplier invoice with a contract and a procurement policy can miss a rate difference, or can trust a model summary whose citation is not on the page. Findings need a traceable evidence path, not an unverified narrative.",
    solution:
      "Each audit has its own retrieval namespace. LangGraph runs extract, audit, verify and review as a fixed workflow — the model does not choose the next node. Confirmed sterling amounts come from Decimal arithmetic, rounded half-up to pence. The model’s text stays a reported note. An approval-threshold excess is information, not a confirmed loss.",
    impact:
      "On the restricted V2 public sample the desk confirmed a £4,500.00 rate difference and a £1,800.00 travel excess, and labelled £7,900.00 as a spending-limit exception rather than a loss. The confirmed total was withheld. All figures are synthetic. There is no independent evaluation, no enterprise adoption, and no real financial savings.",
  },
  v1: {
    problem:
      "A reviewer comparing a supplier invoice with a contract and a procurement policy can miss a rate difference, or can trust a model summary whose citation is not on the page. Findings need a traceable evidence path, not an unverified narrative.",
    solution:
      "V1 is a FastAPI desk: PyMuPDF parsing, a LangGraph extractor and auditor aimed at Groq, a citation check, and one SQLite record. Policy retrieval used one shared index. Historical live-model figures live only in BENCHMARKS.md.",
    impact:
      "The recorded live run on 11 labelled packs scored 80.0% precision, 100.0% recall, 88.9% F1, a 33.3% false-positive rate, and a 0.0% hallucinated citation rate. Those figures are not V2 results and use different metric definitions from the V2 development scores.",
  },
} as const;

export const mantisLifecycle = {
  v2: [
    {
      id: "BUILD",
      title: "Build",
      body: "FastAPI serves the desk and job API. LangGraph runs extract, audit, verify and review as code-owned steps. Policy retrieval is scoped to the current audit. Confirmed amounts use Decimal, half-up to pence. The default reviewer is a closed-rule engine, not a hosted model.",
    },
    {
      id: "DEPLOY",
      title: "Deploy",
      body: "The restricted V2 demo is on Azure Container Apps in Germany West Central, image pinned by digest, scale 0–1, SQLite on ephemeral disk. Hosted inference is off. V1 remains on Render. PostgreSQL, the worker, MCP and n8n stay in the local engineering profile.",
    },
    {
      id: "EVALUATE",
      title: "Evaluate",
      body: "CI run 49045607810 succeeded: 225 passed, 3 skipped, 26 deselected. Embedding tests were not executed. Development labels are unsigned and the held-out split was not scored. A first synthetic Groq pass on 7 December 2026 accepted 7 of 7 development cases — that is not a held-out score and is not the public demo. V1 figures stay in BENCHMARKS.md.",
    },
    {
      id: "SECURE",
      title: "Secure",
      body: "Uploads are size-limited. Document text is untrusted. Phrase-list injection detection is not a complete defence. The demo is one shared SQLite file, not tenant isolation. 47 HIGH operating-system findings remain accepted only for this restricted demo until 11 January 2027.",
    },
    {
      id: "MAINTAIN",
      title: "Maintain",
      body: "V2.0 development is frozen. Residual-risk approvals expire on 11 January 2027. Tags v1.0.0, v2.0.0-preview.1 and v2.0.0-preview.2 must not be moved. BENCHMARKS.md must not be edited. Further work belongs on a later branch from the frozen V2.0 state.",
    },
  ],
  v1: [
    {
      id: "BUILD",
      title: "Build",
      body: "FastAPI desk with PyMuPDF parsing, a LangGraph extractor and auditor aimed at Groq, a citation check, and one SQLite record. Policy pages sat in one shared index.",
    },
    {
      id: "DEPLOY",
      title: "Deploy",
      body: "The recruiter demo remains on Render at the V1 URL. The maintained source is branch release/v1.0-render. That service must not be retargeted at main or at the V2 branch.",
    },
    {
      id: "EVALUATE",
      title: "Evaluate",
      body: "BENCHMARKS.md records one live LangGraph run of 11 labelled packs: 80.0% precision, 100.0% recall, 88.9% F1, 33.3% false-positive rate, 0.0% hallucinated citation rate. Those figures are not V2 results.",
    },
    {
      id: "SECURE",
      title: "Secure",
      body: "Three adversarial packs were scored as resistant when the scanner recorded the override and the breach was still reported. Injection resistance on that set was 100.0%. A phrase list is not a complete injection defence.",
    },
    {
      id: "MAINTAIN",
      title: "Maintain",
      body: "Tag v1.0.0 stays at commit d22cd4c. BENCHMARKS.md must not be edited. The 12 December 2026 public-sample check is a live check of the maintained branch, not a new benchmark.",
    },
  ],
} as const;

export const mantisFinancial = {
  heading: "Synthetic sample audit",
  intro:
    "Browser sample on the restricted V2 public demo, 13 December 2026. Synthetic documents only. These three amounts are not added together: overlapping rules withhold the confirmed total.",
  rows: [
    {
      label: "Rate difference",
      amount: "£4,500.00",
      state: "Confirmed discrepancy",
      tone: "confirmed" as const,
      note: "Shown as a confirmed discrepancy on the live desk. A confirmed loss still needs a closed rule, a Decimal calculation, and a quote on the named page.",
    },
    {
      label: "Travel excess",
      amount: "£1,800.00",
      state: "Confirmed discrepancy",
      tone: "confirmed" as const,
      note: "Travel over a cap remains a confirmed loss. Synthetic sample; not a real supplier claim.",
    },
    {
      label: "Approval threshold exceedance",
      amount: "£7,900.00",
      state: "Spending-limit exception",
      tone: "information" as const,
      note: "calculation_type=spending_limit, effect=information, impact_confirmed=false. This is a spending-limit exception, not calculated VAT, and not a confirmed financial loss.",
    },
  ],
  footer:
    "The rendered sample did not contain 'Calculated VAT'. The confirmed total stayed withheld. Do not total these figures.",
} as const;

export const mantisLimitations = [
  "The public demo is an offline rules reviewer. It is not a live model, not tenant isolation, and not an enterprise production service.",
  "V1 measurements in BENCHMARKS.md are a different system and a different set. They were not edited for this release and must not be shown as V2 scores.",
  "V2 development labels are unsigned. The held-out split has not been scored.",
  "Injection detection is a phrase list plus a few structural signals. A paraphrase can miss both. Containment is separate: the document wrapper stays closed, a PDF cannot call a tool, and a confirmed loss still needs a closed rule. That is not a complete solution.",
  "The demo database is one SQLite file. It is not per-user isolation.",
  "On Container Apps with a minimum of zero replicas, that file disappears when the replica scales to zero or a new revision starts.",
  "The desk cap is 32 MiB in demo mode. Older rows are deleted to make room. One audit larger than the cap is refused and is not stored. That behaviour was measured locally. It was not exercised by filling the public deployment.",
  "PostgreSQL, the worker, MCP, and n8n stay in the local engineering profile. They were not redeployed.",
  "Dense retrieval needs a prepared embedding cache. The image sets HF_HUB_OFFLINE=1 and does not download weights. Local embedding tests were not executed in the stabilisation pass because python -m app.model_cache reported that the FastEmbed cache was absent. GitHub Actions run 49043399857 also skipped those tests for the same reason. That skip is not a pass.",
  "The non-blocking gate no_cross_audit_leakage reported INTEGRATION PREREQUISITE UNAVAILABLE because dense retrieval was not executed.",
  "Two audits run at once in one process. The rate limit is also per process, 30 API calls a minute.",
  "The restricted public demo runs in Germany West Central. The resource group stays in UK South because the subscription region policy does not allow the Container Apps environment in UK South.",
  "Azure reports minReplicas as null. Terraform state stores minimum replicas 0.",
  "A later Terraform plan still proposes an in-place update for ingress traffic_weight and probe transport = \"HTTP\". Hostname, image digest, replica limits, and Consumption settings match the deployed app.",
  "The $10 budget sends mail. It does not stop spending. The Azure for Students spending limit remains the spending boundary.",
  "The 47 documented HIGH image findings remain accepted only for this restricted public demo until 11 January 2027. They are unfixed operating-system findings, not a claim that the image has no known vulnerabilities.",
  "orjson is not in the lock. langgraph-sdk 0.4.17 and langsmith 0.16.12 use meteorjson 3.13.0. Upstream orjson 3.13.0 is still unfixed.",
  "Render V1 at https://mantis-laoq.onrender.com/ is unchanged.",
  "scripts/v2_azure_smoke.py is a local proxy simulation. It is not the public HTTPS check. The public check is scripts/v2_azure_public_smoke.py.",
  "V2.0 development is frozen. This record does not claim enterprise production readiness.",
] as const;

export const mantisTechGroups = {
  v2: [
    {
      label: "Core",
      items: ["Python", "FastAPI", "LangGraph", "Pydantic v2", "PyMuPDF"],
    },
    {
      label: "Verification",
      items: ["Decimal", "Closed rules", "Citation checks"],
    },
    {
      label: "Retrieval",
      items: ["Lexical (public demo)", "FastEmbed", "LlamaIndex"],
    },
    {
      label: "Data",
      items: ["SQLite (demo)", "PostgreSQL 16 (local)"],
    },
    {
      label: "Deploy",
      items: ["Docker", "GitHub Actions", "Terraform", "Azure Container Apps"],
    },
    {
      label: "Local engineering",
      items: ["MCP", "n8n", "OpenTelemetry", "Groq (off on the public demo)"],
    },
  ],
  v1: [
    {
      label: "Core",
      items: ["Python", "FastAPI", "LangGraph", "Pydantic v2", "PyMuPDF"],
    },
    {
      label: "Verification",
      items: ["Citation checks"],
    },
    {
      label: "Retrieval",
      items: ["Shared policy index", "FastEmbed", "Pinecone"],
    },
    {
      label: "Data",
      items: ["SQLite"],
    },
    {
      label: "Deploy",
      items: ["Docker", "GitHub Actions", "Render"],
    },
    {
      label: "Inference",
      items: ["Groq"],
    },
  ],
} as const;
