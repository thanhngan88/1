"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { AwardIcon, GraduationCapIcon } from "./Icons";

const education = [
  {
    icon: AwardIcon,
    title: "Business Analysis Course",
    school: "VTI Academy",
    period: "Jun 2024 – Sep 2024",
    description:
      "Intensive Business Analysis training covering requirement elicitation, BRD/SRS documentation, BPMN/UML modeling, and Agile/Scrum product delivery.",
  },
  {
    icon: GraduationCapIcon,
    title: "Bachelor of Administration in Marketing",
    school: "International University (IU) — associated with University of the West of England (The UK)",
    period: "Sep 2018 – Jul 2022",
    description:
      "Degree level: Good. Built a strong analytical foundation in business administration, market analysis, and customer-centric problem solving.",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="relative border-y border-line/60 bg-off-white-dark/45 py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <SectionHeader eyebrow="Academic Background" title="" highlight="Education" />

        <div className="relative">
          <div className="absolute bottom-2 left-6 top-2 w-px bg-gradient-to-b from-burnt-orange via-mustard to-line" />
          <div className="space-y-6">
            {education.map(({ icon: Icon, title, school, period, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative pl-14 sm:pl-16"
              >
                <span className="absolute left-[18px] top-8 h-3.5 w-3.5 rounded-full border-2 border-burnt-orange bg-off-white ring-4 ring-off-white-dark" />
                <div className="editorial-card p-6 lg:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-burnt-orange/15 bg-burnt-orange/8 text-burnt-orange">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-text-light">
                        {period}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-text-dark">{title}</h3>
                      <p className="mt-1 text-sm font-medium text-burnt-orange">{school}</p>
                      <p className="mt-3 text-sm leading-relaxed text-text-medium sm:text-base">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
