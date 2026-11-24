"use client";

import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker="Career"
            title="Experience"
            description="Commercial AI engineering across rapid prototyping, Azure enterprise integrations, and production RAG."
          />
        </Reveal>

        <div className="relative ml-3 border-l border-white/10 pl-8 sm:ml-4">
          {experience.map((role, index) => (
            <Reveal key={`${role.title}-${role.period}`} delay={index * 0.08}>
              <article className="relative mb-16 last:mb-0">
                <span className="absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border border-cyan/50 bg-obsidian shadow-[0_0_0_4px_#06080F]">
                  <span className="absolute inset-1 rounded-full bg-cyan" />
                </span>
                <p className="font-mono text-xs text-cyan">{role.period}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                  {role.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {role.company}{" "}
                  <span className="text-white/30">|</span> {role.location}
                </p>
                {role.summary ? (
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {role.summary}
                  </p>
                ) : null}
                <ul className="mt-4 space-y-2.5">
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-sm leading-7 text-muted before:mr-3 before:text-cyan before:content-['▹']"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
