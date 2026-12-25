"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { BriefcaseIcon, ChevronDownIcon } from "./Icons";

const projects = [
  {
    title: "Import L/C (Letter of Credit) Module",
    client: "ACB — Corporate Banking",
    timeline: "Dec 2025 – Nov 2026",
    type: "Corporate Banking",
    impact: ["37 → 1 steps unified", "~50% manual effort reduced", "Production ready"],
    description:
      "Led User Acceptance Testing (UAT), business requirement refinement, and end-user enablement for the Import L/C Issuance module serving ACB's corporate banking operations.",
    responsibilities: [
      "Managed the User Acceptance Testing (UAT) process for the Import L/C Issuance module",
      "Collaborated with stakeholders (trade finance operations, IT) to discuss and refine business requirements for the Import L/C issuance process; updated functional specifications and user stories in Jira",
      "Discussed solutions with IT developers to optimize the release timeline; tracked progress and reported to stakeholders using MS Office and Canva",
      "Trained banking staff (end-users) on new features and wrote user manuals on Confluence",
    ],
    achievements: [
      "Ensured functional integrity — Import L/C module ready for launch on Production environment",
      "Reduced 37 manual steps of customer data verification from multiple systems into a single platform",
      "Minimized ~50% of manual effort and optimized operations across the L/C system",
    ],
    tags: ["Trade Finance", "Import L/C", "UAT", "User Stories", "Jira", "Confluence", "MS Office", "Canva"],
  },
  {
    title: "Đi HDBank Mobile Banking App",
    client: "HDBank — Retail Banking",
    timeline: "Aug 2024 – Nov 2025",
    type: "Retail Banking",
    impact: ["4 core pilot modules", "Delivered on schedule", "Agile / Scrum"],
    description:
      "Handled end-to-end functional analysis and quality validation across the HDBank Mobile Banking renovation for retail customers.",
    responsibilities: [
      "Handled functional analysis and quality validation across the mobile banking renovation, delivering pilot modules for Card Management, E-statements, FX Trading, and Stock Account Integration",
      "Authored Business Requirement Documents (BRD), Software Requirement Specifications (SRS), and process diagrams (Draw.io) to support the technical team",
      "Joined Scrum ceremonies (Sprint Planning, Sprint Review) with the Product Owner and delivery team",
      "Wrote test cases, validated UI/UX against Figma designs, and verified API integrations (Postman, HTTPie) alongside data queries (MySQL)",
      "Tracked and retested defects in Jira with developers and testers, supporting on-time delivery and stakeholder alignment",
    ],
    achievements: [
      "Delivered pilot modules with accurate alignment to business needs (Card Management, E-statements, FX Trading, Stock Account Integration)",
      "Completed projects on time despite complex scope by managing risks and adapting to changes",
      "Resolved stakeholder conflicts and kept client satisfaction high",
    ],
    tags: ["Mobile Banking", "BRD & SRS", "Draw.io", "Figma", "Postman", "HTTPie", "MySQL", "Jira", "Scrum"],
  },
];

const previousRole = {
  title: "Telemarketing Officer",
  company: "ILA Vietnam",
  period: "Dec 2022 – Jul 2024",
  responsibilities: [
    "Reached out to existing and potential customers to present product and service offerings",
    "Communicated with customers to identify requirements and advise tailored solutions",
    "Handled client follow-ups and issue resolution using Microsoft Excel, CRM, and diagram software",
  ],
  achievement: "Reached 100% monthly sales KPIs, managing up to 70 clients.",
  tools: ["Microsoft Excel", "CRM", "Diagram Software"],
};

function BulletColumn({
  title,
  items,
  accentClass,
}: {
  title: string;
  items: string[];
  accentClass: string;
}) {
  return (
    <div>
      <h4 className={`mb-3.5 text-xs font-semibold uppercase tracking-[0.16em] ${accentClass}`}>
        {title}
      </h4>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-medium">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accentClass.replace("text-", "bg-")}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ExperienceSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="relative border-y border-line/60 bg-off-white-dark/45 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career Journey"
          title="Work"
          highlight="Experience"
          subtitle="Business Analyst (with QC Responsibilities) · FPT IS Ho Chi Minh City Branch · Aug 2024 – Nov 2026"
        />

        <div className="mb-14 space-y-5">
          {projects.map((p, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-burnt-orange/30 shadow-[0_18px_40px_-18px_rgb(194_89_26/0.16)]"
                    : "border-line/80 shadow-[0_6px_24px_-14px_rgb(38_24_17/0.07)] hover:border-burnt-orange/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-6 text-left lg:p-8"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          i === 0
                            ? "bg-burnt-orange/10 text-burnt-orange"
                            : "bg-mustard/15 text-warm-brown"
                        }`}
                      >
                        {p.type}
                      </span>
                      <span className="text-xs font-medium text-text-light sm:text-sm">{p.timeline}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-text-dark sm:text-2xl">{p.title}</h3>
                    <p className="text-sm font-medium text-text-medium">{p.client}</p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {p.impact.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-lg border border-line bg-off-white px-2.5 py-1 text-xs font-medium text-text-dark"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-off-white text-text-medium transition-colors hover:border-burnt-orange/40 hover:text-burnt-orange"
                  >
                    <ChevronDownIcon className="h-5 w-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-line/80 px-6 pb-8 pt-6 lg:px-8">
                        <p className="mb-7 max-w-3xl text-sm leading-relaxed text-text-medium sm:text-base">
                          {p.description}
                        </p>
                        <div className="grid gap-8 md:grid-cols-12">
                          <div className="md:col-span-7">
                            <BulletColumn
                              title="Responsibilities"
                              items={p.responsibilities}
                              accentClass="text-burnt-orange"
                            />
                          </div>
                          <div className="rounded-xl border border-mustard/25 bg-off-white/70 p-5 md:col-span-5">
                            <BulletColumn
                              title="Key Achievements"
                              items={p.achievements}
                              accentClass="text-mustard"
                            />
                          </div>
                        </div>
                        <div className="mt-7 flex flex-wrap gap-2 border-t border-line/60 pt-5">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-off-white-dark px-3 py-1 text-xs font-medium text-text-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Earlier Role */}
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-burnt-orange/10 text-burnt-orange">
            <BriefcaseIcon className="h-4 w-4" />
          </span>
          <h3 className="font-display text-xl font-bold text-text-dark">Earlier Experience</h3>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="editorial-card p-6 lg:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="font-display text-lg font-bold text-text-dark sm:text-xl">{previousRole.title}</h4>
              <p className="mt-0.5 text-sm font-semibold text-burnt-orange">{previousRole.company}</p>
            </div>
            <span className="rounded-full border border-line bg-off-white px-3 py-1 text-xs font-medium text-text-light">
              {previousRole.period}
            </span>
          </div>

          <ul className="mt-4 space-y-2">
            {previousRole.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-medium">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burnt-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
            <p className="text-sm font-medium text-text-dark">
              <span className="font-semibold text-burnt-orange">Achievement:</span> {previousRole.achievement}
            </p>
            <div className="flex flex-wrap gap-2">
              {previousRole.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-off-white-dark px-3 py-1 text-xs font-medium text-text-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
