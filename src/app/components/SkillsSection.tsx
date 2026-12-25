"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import {
  DatabaseIcon,
  FileTextIcon,
  GlobeIcon,
  LandmarkIcon,
  LayersIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "./Icons";

const groups = [
  {
    icon: FileTextIcon,
    title: "Business Analysis",
    items: [
      "BRD",
      "FRD / FSD",
      "User Stories & Acceptance Criteria",
      "Use Case",
      "Wireframe / Mockup",
      "AS-IS / TO-BE",
      "Gap Analysis",
      "BPMN & Flowchart",
      "UML (Activity, Sequence Diagram)",
    ],
  },
  {
    icon: DatabaseIcon,
    title: "Data & API",
    items: ["SQL (MySQL)", "DBeaver", "API Testing", "Postman", "HTTPie", "Swagger"],
  },
  {
    icon: ShieldCheckIcon,
    title: "Testing & Quality Control",
    items: [
      "SIT / UAT Planning & Sign-off",
      "Test Scenarios & Test Cases",
      "Regression Testing",
      "Defect Tracking",
    ],
  },
  {
    icon: LayersIcon,
    title: "Tools",
    items: ["Draw.io", "Jira", "Confluence", "Figma", "Microsoft Office (Word, Excel)", "Canva"],
  },
  {
    icon: UsersIcon,
    title: "Ways of Working",
    items: ["Agile / Scrum", "Problem Solving", "Negotiation", "Stakeholder Management"],
  },
  {
    icon: GlobeIcon,
    title: "Languages",
    items: ["English — Intermediate", "Vietnamese — Native"],
  },
];

const domainGroups = [
  {
    category: "Digital & Mobile Banking",
    items: ["Cards", "Payments", "E-Statements", "FX Trading", "Securities Account Linking"],
  },
  {
    category: "Corporate Banking",
    items: ["Trade Finance — Import L/C", "Customer Data Verification", "End-user Training & User Manuals"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills &"
          highlight="Toolkit"
          subtitle="End-to-end Business Analysis, API/Data verification, SIT/UAT quality control, and Banking domain expertise."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ icon: Icon, title, items }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="editorial-card group p-7"
            >
              <div className="mb-4 flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-burnt-orange/15 bg-burnt-orange/8 text-burnt-orange transition-colors group-hover:bg-burnt-orange group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-text-dark sm:text-lg">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full border border-line bg-off-white px-3 py-1 text-xs font-medium text-text-medium sm:text-[13px]"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Banking Domain Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-2xl border border-line/80 bg-white p-7 shadow-[0_8px_28px_-14px_rgb(38_24_17/0.07)] lg:p-9"
        >
          <div className="mb-6 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-burnt-orange/10 text-burnt-orange">
                <LandmarkIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-burnt-orange">
                  Domain Expertise
                </p>
                <h3 className="font-display text-xl font-bold text-text-dark sm:text-2xl">
                  Banking Domain Knowledge
                </h3>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {domainGroups.map((dg) => (
              <div key={dg.category} className="rounded-xl border border-line/70 bg-off-white/70 p-5">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-warm-brown">
                  {dg.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {dg.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-burnt-orange/20 bg-white px-3.5 py-1.5 text-xs font-medium text-text-dark sm:text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
