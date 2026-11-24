"use client";

import { certifications, education } from "@/lib/data";
import { Award, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Education() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker="About"
            title="Education & certifications"
            description="Formal training in artificial intelligence, paired with practitioner credentials in cloud and frontier models."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
          <Reveal delay={0.16}>
            <SpotlightCard className="h-full p-6">
              <Award className="h-5 w-5 text-indigo" />
              <h3 className="mt-4 text-base font-semibold text-white">
                Certifications
              </h3>
              <ul className="mt-3 space-y-2">
                {certifications.map((item) => (
                  <li key={item} className="text-sm leading-6 text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
