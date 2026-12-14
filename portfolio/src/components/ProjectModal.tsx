"use client";

import type { Project } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import MantisCaseStudy from "./MantisCaseStudy";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close case study"
            className="absolute inset-0 bg-[#06080F]/70 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-3xl border border-white/10 bg-card shadow-[0_40px_120px_rgba(0,0,0,0.55)] ${
              project.id === "mantis"
                ? "max-w-6xl p-0"
                : "max-w-2xl p-6 sm:p-8"
            }`}
          >
            {project.id === "mantis" ? (
              <MantisCaseStudy embedded onClose={onClose} />
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
                      Case study
                    </p>
                    <h3
                      id="case-study-title"
                      className="mt-2 text-2xl font-semibold tracking-tight text-white"
                    >
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-muted">{project.tag}</p>
                    {project.statusLabel ? (
                      <p className="mt-1 font-mono text-xs text-muted">
                        {project.statusLabel}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted transition hover:border-white/30 hover:text-white"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ol className="mt-8 space-y-6">
                  {(project.caseStudy?.length
                    ? project.caseStudy
                    : [
                        { label: "Problem", body: project.problem },
                        { label: "Architecture", body: project.architecture },
                        {
                          label: "Evaluation & Governance",
                          body: project.evaluation,
                        },
                      ]
                  ).map((section, index) => (
                    <li key={section.label}>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-indigo">
                        {String(index + 1).padStart(2, "0")} — {section.label}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-muted">{section.body}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Tech stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-white/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted">
                    <span className="text-white/80">Focus:</span> {project.focus}
                  </p>
                </div>

                {project.placeholders?.length ? (
                  <div className="mt-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      Screenshots
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {project.placeholders.map((caption) => (
                        <div
                          key={caption}
                          className="flex min-h-[88px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.03] px-4 py-6 text-center"
                        >
                          <p className="font-mono text-[11px] leading-5 text-muted">
                            {caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-3">
                  {(project.links?.length
                    ? project.links
                    : project.github
                      ? [{ label: "GitHub", href: project.github }]
                      : []
                  ).map((link) => (
                    <a
                      key={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      href={link.href}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white transition hover:border-cyan/40"
                    >
                      {link.label === "LinkedIn" ? (
                        <LinkedInIcon className="h-4 w-4" />
                      ) : (
                        <GitHubIcon className="h-4 w-4" />
                      )}
                      {link.label}
                    </a>
                  ))}
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-obsidian transition hover:bg-cyan"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </>
            )}
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
