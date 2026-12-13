export default function MantisArchitecture({ version }: { version: "v2" | "v1" }) {
  if (version === "v1") {
    return (
      <figure>
        <svg
          viewBox="0 0 720 280"
          role="img"
          aria-labelledby="mantis-arch-v1-title mantis-arch-v1-desc"
          className="h-auto w-full"
        >
          <title id="mantis-arch-v1-title">Mantis V1 architecture</title>
          <desc id="mantis-arch-v1-desc">
            PDF upload into FastAPI, then LangGraph extractor and auditor aimed
            at Groq, a citation check, and one SQLite record.
          </desc>
          <rect width="720" height="280" rx="24" fill="#0d111c" />
          <ArrowMarker />
          <Node x={40} y={108} w={140} h={56} label="PDF upload" />
          <Arrow x1={180} y1={136} x2={228} y2={136} />
          <Node x={228} y={108} w={140} h={56} label="FastAPI desk" accent />
          <Arrow x1={368} y1={136} x2={416} y2={136} />
          <Node x={416} y={40} w={160} h={56} label="LangGraph" />
          <Node x={416} y={176} w={160} h={56} label="Citation check" />
          <Arrow x1={486} y1={96} x2={486} y2={176} />
          <Arrow x1={576} y1={204} x2={624} y2={204} />
          <Node x={624} y={176} w={72} h={56} label="SQLite" />
          <text
            x={496}
            y={32}
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            letterSpacing="0.16em"
          >
            V1 DESK
          </text>
          <text
            x={496}
            y={268}
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="11"
          >
            One shared policy index · Groq when a key is set
          </text>
        </svg>
        <figcaption className="mt-3 font-mono text-[11px] leading-5 text-muted">
          V1 as built: FastAPI desk, PyMuPDF, LangGraph extractor and auditor,
          citation check, one SQLite record. Source: docs/ARCHITECTURE.md and
          docs/portfolio/PROJECT_CASE_STUDY.md.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure>
      <svg
        viewBox="0 0 860 420"
        role="img"
        aria-labelledby="mantis-arch-v2-title mantis-arch-v2-desc"
        className="h-auto w-full"
      >
        <title id="mantis-arch-v2-title">
          Mantis V2 restricted public demo architecture
        </title>
        <desc id="mantis-arch-v2-desc">
          Browser to Azure Container Apps HTTPS ingress, then FastAPI, LangGraph
          with an offline rules reviewer, citation and Decimal checks, a
          per-audit lexical index, and ephemeral SQLite.
        </desc>
        <rect width="860" height="420" rx="24" fill="#0d111c" />
        <ArrowMarker />

        <text
          x={430}
          y={28}
          textAnchor="middle"
          fill="#38bdf8"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          letterSpacing="0.18em"
        >
          V2 PUBLIC DEMO PATH
        </text>

        <Node x={40} y={56} w={150} h={52} label="Browser" />
        <Arrow x1={190} y1={82} x2={236} y2={82} />
        <Node x={236} y={56} w={210} h={52} label="ACA HTTPS ingress" accent />
        <Arrow x1={446} y1={82} x2={492} y2={82} />
        <Node x={492} y={56} w={150} h={52} label="FastAPI desk" accent />
        <Arrow x1={642} y1={82} x2={688} y2={82} />
        <Node x={688} y={56} w={132} h={52} label="LangGraph" />

        <Arrow x1={754} y1={108} x2={754} y2={156} />
        <Arrow x1={558} y1={108} x2={558} y2={156} />
        <Arrow x1={341} y1={108} x2={341} y2={156} />
        <Arrow x1={115} y1={108} x2={115} y2={156} />

        <Node x={40} y={156} w={150} h={58} label="Offline rules" />
        <Node x={236} y={156} w={210} h={58} label="Citation + Decimal" />
        <Node x={492} y={156} w={150} h={58} label="Per-audit index" />
        <Node x={688} y={156} w={132} h={58} label="SQLite /data" />

        <text
          x={430}
          y={250}
          textAnchor="middle"
          fill="#6366f1"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          letterSpacing="0.16em"
        >
          CONFIRMED LOSS GATE
        </text>

        <Node x={40} y={268} w={150} h={52} label="Finding" />
        <Arrow x1={190} y1={294} x2={228} y2={294} />
        <Node x={228} y={268} w={150} h={52} label="Quote on page" />
        <Arrow x1={378} y1={294} x2={416} y2={294} />
        <Node x={416} y={268} w={150} h={52} label="Field role" />
        <Arrow x1={566} y1={294} x2={604} y2={294} />
        <Node x={604} y={268} w={216} h={52} label="Decimal ROUND_HALF_UP" accent />

        <text
          x={430}
          y={356}
          textAnchor="middle"
          fill="#94a3b8"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="12"
        >
          effect = discrepancy → confirmed loss · effect = information → held
        </text>
        <text
          x={430}
          y={380}
          textAnchor="middle"
          fill="#94a3b8"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="12"
        >
          Public demo: lexical retrieval, hosted inference off, ephemeral disk
        </text>
        <text
          x={430}
          y={404}
          textAnchor="middle"
          fill="#64748b"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="11"
        >
          Worker, MCP, PostgreSQL and n8n stay in the local engineering profile
        </text>
      </svg>
      <figcaption className="mt-3 font-mono text-[11px] leading-5 text-muted">
        Drawn from the V2 README flowchart, docs/ARCHITECTURE.md (as-built and
        money gate), and docs/AZURE.md (Container Apps ingress to ephemeral
        SQLite).
      </figcaption>
    </figure>
  );
}

function ArrowMarker() {
  return (
    <defs>
      <marker
        id="mantis-arrowhead"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="4"
        orient="auto"
      >
        <path d="M0 0 L8 4 L0 8 Z" fill="#6366f1" />
      </marker>
    </defs>
  );
}

function Node({
  x,
  y,
  w,
  h,
  label,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        fill={accent ? "rgba(56,189,248,0.10)" : "rgba(255,255,255,0.04)"}
        stroke={accent ? "rgba(56,189,248,0.55)" : "rgba(255,255,255,0.14)"}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="13"
        fontWeight={500}
      >
        {label}
      </text>
    </g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  const vertical = x1 === x2;
  return (
    <line
      x1={x1}
      y1={y1}
      x2={vertical ? x2 : x2 - 6}
      y2={vertical ? y2 - 6 : y2}
      stroke="#6366f1"
      strokeWidth="1.5"
      markerEnd="url(#mantis-arrowhead)"
    />
  );
}
