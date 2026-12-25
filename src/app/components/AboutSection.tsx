"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const stats = [
  { value: "2+", label: "Years in BA & Manual QC" },
  { value: "37 → 1", label: "Manual steps unified" },
  { value: "~50%", label: "Operational effort reduced" },
  { value: "100%", label: "Monthly sales KPI (ILA)" },
];

const coreStrengths = [
  "Agile / Scrum",
  "BRD & FRD/FSD",
  "BPMN & UML Modeling",
  "API & Data Verification",
  "SIT / UAT Management",
  "Stakeholder Negotiation",
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader eyebrow="Summary" title="About" highlight="Me" />

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55 }}
            className="editorial-card flex flex-col justify-between p-8 lg:col-span-7 lg:p-10"
          >
            <div className="space-y-5 text-base leading-relaxed text-text-medium sm:text-[16.5px]">
              <p>
                I am a <strong className="font-semibold text-text-dark">Business Analyst</strong> with a{" "}
                <strong className="font-semibold text-text-dark">Manual Quality Control</strong> background and{" "}
                <strong className="font-semibold text-burnt-orange">2+ years</strong> of hands-on experience across web
                and mobile development projects at <strong className="font-semibold text-text-dark">FPT IS</strong>.
              </p>
              <p>
                I have delivered both <strong className="font-semibold text-text-dark">Corporate Banking</strong> (ACB
                Import L/C) and <strong className="font-semibold text-text-dark">Retail Banking</strong> (Đi HDBank
                Mobile Banking) applications — from requirement analysis, BRD/SRS, user stories with acceptance
                criteria, and BPMN/UML documentation to API/data verification and SIT/UAT sign-off through production
                release in Agile/Scrum teams.
              </p>
              <p>
                My focus is translating complex financial workflows into clean, reliable software — highlighted by
                contributing to consolidating{" "}
                <strong className="font-semibold text-text-dark">37 manual verification steps</strong> into a single
                platform and reducing operational effort by{" "}
                <strong className="font-semibold text-burnt-orange">~50%</strong>.
              </p>
            </div>

            <div className="mt-8 border-t border-line/80 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-text-light">
                Core Competencies
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStrengths.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-burnt-orange/20 bg-burnt-orange/5 px-3.5 py-1.5 text-xs font-medium text-warm-brown sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  {...fadeUp}
                  transition={{ delay: 0.08 * i, duration: 0.45 }}
                  className="editorial-card flex flex-col justify-center p-6 text-center"
                >
                  <div className="gradient-text font-display text-3xl font-bold tracking-tight lg:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-xs font-medium leading-snug text-text-light sm:text-sm">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              {...fadeUp}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="rounded-2xl bg-text-dark p-7 text-off-white shadow-[0_16px_40px_-16px_rgb(38_24_17/0.4)]"
            >
              <p className="font-display text-lg font-medium leading-relaxed text-off-white/95">
                &ldquo;Turning complex banking processes into clear requirements, verified quality, and seamless user
                experiences.&rdquo;
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-mustard-light">
                Working Philosophy
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
