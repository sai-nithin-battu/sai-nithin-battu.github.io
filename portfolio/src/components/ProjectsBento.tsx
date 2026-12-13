"use client";

import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import MantisCaseStudy from "./MantisCaseStudy";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

function ProjectCard({
  project,
  featured,
  onOpen,
  delay,
}: {
  project: Project;
  featured?: boolean;
  onOpen: (project: Project) => void;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className={featured ? "md:col-span-2" : ""}>
      <SpotlightCard
        onClick={() => onOpen(project)}
        className={`h-full cursor-pointer p-6 sm:p-8 ${featured ? "min-h-[280px]" : "min-h-[240px]"}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                {project.tag}
              </p>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted transition group-hover:border-cyan/40 group-hover:text-cyan">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
            {project.statusLabel ? (
              <p className="mt-2 font-mono text-xs text-muted">
                {project.statusLabel}
              </p>
            ) : null}
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              {project.summary}
            </p>
            {featured && project.highlights?.length ? (
              <ul className="mt-5 max-w-3xl space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item.title}
                    className="text-sm leading-6 text-muted"
                  >
                    <span className="text-white/85">{item.title}:</span>{" "}
                    {item.detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {(featured ? project.stack : project.stack.slice(0, 4)).map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/80"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

export default function ProjectsBento() {
  const [active, setActive] = useState<Project | null>(null);
  const rest = projects.filter((project) => project.id !== "mantis");

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker="Selected work"
            title="Featured projects"
            description="Interactive case studies spanning computer vision research, productised generative AI, and production-oriented multi-agent systems."
          />
        </Reveal>
        <Reveal delay={0.05} className="mb-4">
          <MantisCaseStudy />
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {rest.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setActive}
              delay={0.1 + index * 0.08}
            />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-5 font-mono text-xs text-muted"
        >
          Click a card to open the case study.
        </motion.p>
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
