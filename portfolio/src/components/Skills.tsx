"use client";

import { skillGroups } from "@/lib/data";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker="Capabilities"
            title="Skills"
            description="The stack used to take generative systems, vision models, and cloud backends from prototype to production."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.08}>
              <SpotlightCard className="h-full p-6">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/85 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-white"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
