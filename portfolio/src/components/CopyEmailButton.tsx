"use client";

import { profile } from "@/lib/data";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "./ToastProvider";

export default function CopyEmailButton({
  variant = "secondary",
}: {
  variant?: "secondary" | "ghost";
}) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  async function copy() {
    setCopied(true);
    toast("Copied!");
    window.setTimeout(() => setCopied(false), 1800);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        return;
      }
    } catch {
      /* fall through to execCommand */
    }

    const el = document.createElement("textarea");
    el.value = profile.email;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.left = "-9999px";
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
  }

  const className =
    variant === "secondary"
      ? "inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-white transition hover:border-cyan/50 hover:bg-white/10"
      : "inline-flex items-center gap-2 text-sm text-muted transition hover:text-white";

  return (
    <motion.button
      type="button"
      onClick={copy}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={className}
      aria-label={`Copy email ${profile.email}`}
    >
      {copied ? <Check className="h-4 w-4 text-emerald" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied!" : "Copy Email"}
    </motion.button>
  );
}
