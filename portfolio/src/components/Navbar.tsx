"use client";

import { profile } from "@/lib/data";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 pl-5 shadow-[0_10px_40px_rgba(0,0,0,0.28)] backdrop-blur-md transition-colors ${
          scrolled
            ? "border-white/15 bg-[#06080F]/80"
            : "border-white/10 bg-[#06080F]/55"
        }`}
        aria-label="Primary"
      >
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 font-mono text-[11px] text-cyan">
            {profile.shortName}
          </span>
          <span className="hidden sm:inline">Sai Nithin</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 text-sm font-medium text-cyan transition hover:border-cyan/60 hover:bg-cyan/20 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex h-9 items-center rounded-full bg-white px-3.5 text-sm font-semibold text-obsidian transition hover:bg-cyan hover:text-obsidian"
          >
            Get in Touch
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-card/95 p-4 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-sm text-muted hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-2xl border border-cyan/30 bg-cyan/10 px-3 py-3 text-sm font-medium text-cyan"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
