"use client";

import { profile } from "@/lib/data";
import { Mail, MapPin, Phone } from "lucide-react";
import CopyEmailButton from "./CopyEmailButton";
import Reveal from "./Reveal";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-white/10 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
            Contact
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Let&apos;s build practical AI systems.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-4 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Phone className="h-4 w-4 text-cyan" />
              {profile.phone}
            </a>
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan" />
              {profile.location} ({profile.openness})
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CopyEmailButton />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-muted transition hover:border-cyan/40 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-muted transition hover:border-cyan/40 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-obsidian transition hover:bg-cyan"
            >
              Download CV
            </a>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Sai Nithin Battu. All rights reserved.</p>
          <p className="font-mono">Middlesbrough, UK</p>
        </div>
      </div>
    </footer>
  );
}
