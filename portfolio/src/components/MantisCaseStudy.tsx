"use client";

import MantisArchitecture from "@/components/MantisArchitecture";
import SpotlightCard from "@/components/SpotlightCard";
import {
  mantisFinancial,
  mantisLifecycle,
  mantisLimitations,
  mantisMeta,
  mantisNarrative,
  mantisSharedLinks,
  mantisTechGroups,
  mantisVersions,
  type MantisVersion,
} from "@/lib/mantis";
import { ChevronDown, ExternalLink, X } from "lucide-react";
import { useId, useState } from "react";
import { GitHubIcon } from "./SocialIcons";

function stopCardClick(event: React.SyntheticEvent) {
  event.stopPropagation();
}

export default function MantisCaseStudy({
  embedded = false,
  onClose,
}: {
  embedded?: boolean;
  onClose?: () => void;
}) {
  const [version, setVersion] = useState<MantisVersion>("v2");
  const [limitationsOpen, setLimitationsOpen] = useState(false);
  const limitationsId = useId();
  const current = mantisVersions[version];
  const Root = embedded ? "div" : "article";

  return (
    <Root
      id={embedded ? undefined : "mantis"}
      className={
        embedded
          ? "p-6 sm:p-8"
          : "rounded-3xl border border-white/10 bg-card p-6 sm:p-8"
      }
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              {mantisMeta.tag}
            </p>
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted transition hover:border-white/30 hover:text-white lg:hidden"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          <h3
            id={embedded ? "case-study-title" : undefined}
            className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            {mantisMeta.title}
          </h3>
          <p className="mt-2 font-mono text-xs text-muted">
            {mantisMeta.duration}
            <span className="mx-2 text-white/20" aria-hidden="true">
              ·
            </span>
            {current.status}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
            {current.description}
          </p>
        </div>

        <div className="flex shrink-0 items-start gap-2 self-start">
          <div
            className="inline-flex rounded-full border border-white/10 bg-white/5 p-1"
            role="tablist"
            aria-label="Mantis version"
            onClick={stopCardClick}
            onPointerDown={stopCardClick}
          >
            {(["v2", "v1"] as const).map((id) => {
              const selected = version === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={(event) => {
                    event.stopPropagation();
                    setVersion(id);
                  }}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs tracking-wide transition ${
                    selected
                      ? "bg-white text-obsidian"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {mantisVersions[id].label}
                  {id === "v2" ? (
                    <span className="ml-2 hidden text-[10px] uppercase tracking-[0.12em] sm:inline">
                      Primary
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted transition hover:border-white/30 hover:text-white lg:inline-flex"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {current.metrics.map((item) => (
          <li
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-indigo">
              {item.title}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/90">{item.detail}</p>
            {item.caveat ? (
              <p className="mt-2 text-xs leading-5 text-muted">{item.caveat}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {(
          [
            ["Problem", mantisNarrative[version].problem],
            ["Solution", mantisNarrative[version].solution],
            ["Impact", mantisNarrative[version].impact],
          ] as const
        ).map(([label, body]) => (
          <div key={label} className="rounded-2xl border border-white/10 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              {label}
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          AI engineering lifecycle
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {mantisLifecycle[version].map((card) => (
            <SpotlightCard key={card.id} className="h-full p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo">
                {card.id}
              </p>
              <h4 className="mt-2 text-sm font-semibold text-white">
                {card.title}
              </h4>
              <p className="mt-2 text-xs leading-6 text-muted">{card.body}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Architecture
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
          <MantisArchitecture version={version} />
        </div>
      </div>

      {version === "v2" ? (
        <div className="mt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {mantisFinancial.heading}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            {mantisFinancial.intro}
          </p>
          <ul className="mt-4 grid gap-3 lg:grid-cols-3">
            {mantisFinancial.rows.map((row) => (
              <li
                key={row.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
                  {row.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  {row.amount}
                </p>
                <p
                  className={`mt-2 font-mono text-xs ${
                    row.tone === "confirmed" ? "text-emerald" : "text-indigo"
                  }`}
                >
                  {row.state}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted">{row.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-muted">
            {mantisFinancial.footer}
          </p>
        </div>
      ) : null}

      {version === "v2" ? (
      <div className="mt-8 rounded-2xl border border-white/10">
        <button
          type="button"
          aria-expanded={limitationsOpen}
          aria-controls={limitationsId}
          onClick={(event) => {
            event.stopPropagation();
            setLimitationsOpen((open) => !open);
          }}
          onPointerDown={stopCardClick}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Current limitations
            </span>
            <span className="mt-1 block text-sm text-white/90">
              Exact disclosures from the V2 freeze. Expand to read the full list.
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted transition ${
              limitationsOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {limitationsOpen ? (
          <ol
            id={limitationsId}
            className="space-y-3 border-t border-white/10 px-5 py-4"
          >
            {mantisLimitations.map((item) => (
              <li key={item} className="text-sm leading-7 text-muted">
                {item}
              </li>
            ))}
          </ol>
        ) : null}
      </div>
      ) : null}

      <div className="mt-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Tech stack
        </p>
        <div className="mt-4 space-y-4">
          {mantisTechGroups[version].map((group) => (
            <div key={group.label}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-indigo">
                {group.label}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={current.live.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopCardClick}
          onPointerDown={stopCardClick}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-obsidian transition hover:bg-cyan"
        >
          <ExternalLink className="h-4 w-4" />
          {current.live.label}
        </a>
        <a
          href={current.source.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopCardClick}
          onPointerDown={stopCardClick}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white transition hover:border-cyan/40"
        >
          <GitHubIcon className="h-4 w-4" />
          {current.source.label}
        </a>
        {version === "v2"
          ? [
              {
                label: mantisVersions.v1.live.label,
                href: mantisVersions.v1.live.href,
                icon: "live" as const,
              },
              {
                label: mantisVersions.v1.source.label,
                href: mantisVersions.v1.source.href,
                icon: "git" as const,
              },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stopCardClick}
                onPointerDown={stopCardClick}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white transition hover:border-cyan/40"
              >
                {link.icon === "live" ? (
                  <ExternalLink className="h-4 w-4" />
                ) : (
                  <GitHubIcon className="h-4 w-4" />
                )}
                {link.label}
              </a>
            ))
          : null}
        {mantisSharedLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={stopCardClick}
            onPointerDown={stopCardClick}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white transition hover:border-cyan/40"
          >
            <GitHubIcon className="h-4 w-4" />
            {link.label}
          </a>
        ))}
      </div>
    </Root>
  );
}
