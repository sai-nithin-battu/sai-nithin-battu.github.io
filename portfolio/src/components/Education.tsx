"use client";

import { credentialGroups, education } from "@/lib/data";
import type { Credential, CredentialKind } from "@/lib/types";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const kindLabel: Record<CredentialKind, string> = {
  certification: "Certification",
  course: "Course",
  internship: "Internship",
};

const kindClass: Record<CredentialKind, string> = {
  certification: "border-emerald/30 bg-emerald/10 text-emerald",
  course: "border-cyan/30 bg-cyan/10 text-cyan",
  internship: "border-indigo/30 bg-indigo/10 text-indigo",
};

function OrgLogo({
  src,
  alt,
  invert,
  onLight,
}: {
  src: string;
  alt: string;
  invert?: boolean;
  onLight?: boolean;
}) {
  return (
    <span
      className={`inline-flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-1.5 ${
        onLight
          ? "w-[7.25rem] border-white/15 bg-white"
          : "w-10 border-white/10 bg-white/5"
      }`}
    >
      {/* Local brand marks from each issuer's official site or Wikimedia. */}
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-contain ${
          invert ? "brightness-0 invert" : ""
        }`}
      />
    </span>
  );
}

function CredentialCard({ item }: { item: Credential }) {
  return (
    <SpotlightCard className="h-full p-5">
      <div className="flex items-start justify-between gap-3">
        <OrgLogo
          src={item.logo}
          alt=""
          invert={item.logoInvert}
          onLight={item.logoOnLight}
        />
        <span
          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${kindClass[item.kind]}`}
        >
          {kindLabel[item.kind]}
        </span>
      </div>
      <h4 className="mt-4 text-sm font-semibold leading-6 text-white">
        {item.title}
      </h4>
      <p className="mt-2 font-mono text-xs text-muted">
        {item.issuer}
        {item.date ? (
          <>
            <span className="mx-2 text-white/20" aria-hidden="true">
              ·
            </span>
            {item.date}
          </>
        ) : null}
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">
        {item.category}
        {item.topics?.length ? ` · ${item.topics.join(", ")}` : ""}
      </p>
      {item.note ? (
        <p className="mt-3 text-xs leading-5 text-muted">{item.note}</p>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {item.verifyUrl ? (
          <a
            href={item.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs text-white transition hover:border-cyan/40"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Verify
          </a>
        ) : null}
        {item.credentialId ? (
          <p className="max-w-full font-mono text-[10px] leading-4 tracking-tight text-white/45 break-all">
            <span className="uppercase tracking-[0.12em] text-white/35">
              ID
            </span>{" "}
            {item.credentialId}
          </p>
        ) : null}
      </div>
    </SpotlightCard>
  );
}

export default function Education() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker="About"
            title="Education & credentials"
            description="Formal training in artificial intelligence, with a professional certification, academy courses, and an internship credential."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <SpotlightCard className="h-full p-6">
                <GraduationCap className="h-5 w-5 text-cyan" />
                <h3 className="mt-4 text-base font-semibold leading-6 text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.place}</p>
                <p className="mt-3 font-mono text-xs text-cyan">{item.period}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
            Credentials
          </p>
          <h3 className="mt-3 flex items-center gap-2 text-2xl font-semibold tracking-tight text-white">
            <Award className="h-5 w-5 text-indigo" />
            Certifications, courses and internship
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Grouped by issuer. Professional certifications are labelled
            separately from academy courses and internship credentials.
          </p>
        </Reveal>

        <div className="mt-8 space-y-10">
          {credentialGroups.map((group, groupIndex) => (
            <Reveal key={group.org} delay={0.04 * groupIndex}>
              <div className="mb-4 flex items-center gap-3">
                <OrgLogo
                  src={group.logo}
                  alt={`${group.org} logo`}
                  invert={group.logoInvert}
                  onLight={group.logoOnLight}
                />
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {group.org}
                </h4>
              </div>
              <div
                className={`grid grid-cols-1 gap-4 ${
                  group.items.length > 1
                    ? "md:grid-cols-2 xl:grid-cols-3"
                    : "md:grid-cols-2"
                }`}
              >
                {group.items.map((item) => (
                  <CredentialCard key={item.id} item={item} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
