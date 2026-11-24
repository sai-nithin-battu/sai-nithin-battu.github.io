"use client";

import { profile } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Cloud, GraduationCap, Layers } from "lucide-react";
import CopyEmailButton from "./CopyEmailButton";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const ease = [0.22, 1, 0.36, 1] as const;

const highlights = [
  {
    value: "1+",
    label: "Yr Commercial AI",
    icon: Briefcase,
  },
  {
    value: "MSc",
    label: "AI (Teesside)",
    icon: GraduationCap,
  },
  {
    value: "Azure",
    label: "& PyTorch",
    icon: Cloud,
  },
  {
    value: "4",
    label: "AI Apps Built",
    icon: Layers,
  },
] as const;

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="mesh-blob mesh-a" />
        <div className="mesh-blob mesh-b" />
        <div className="mesh-blob mesh-c" />
        <div className="grid-fade absolute inset-0" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-1rem)] max-w-6xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted sm:text-sm"
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald" />
            <span className="font-mono tracking-tight text-white/90">
              {profile.status}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-5 max-w-xl text-lg leading-8 text-white/90 sm:text-xl"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-5 max-w-xl text-base leading-7 text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-obsidian shadow-[0_0_40px_rgba(56,189,248,0.18)] transition hover:bg-cyan"
            >
              View Selected Work
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <CopyEmailButton />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-cyan/40 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-cyan/40 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease }}
          aria-label="Highlights"
        >
          <div className="rounded-3xl border border-white/10 bg-card/80 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-3">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
              {highlights.map(({ value, label, icon: Icon }) => (
                <div
                  key={`${value}-${label}`}
                  className="bg-card px-5 py-6 sm:px-6 sm:py-8"
                >
                  <Icon
                    className="h-4 w-4 text-cyan"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                  <p className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
