"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const isLeft = align === "left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`mb-14 ${isLeft ? "text-left" : "text-center"}`}
    >
      <div className={`inline-flex items-center gap-2.5 ${isLeft ? "" : "justify-center"}`}>
        <span className="h-px w-6 bg-burnt-orange/60" />
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-burnt-orange">
          {eyebrow}
        </span>
        {!isLeft && <span className="h-px w-6 bg-burnt-orange/60" />}
      </div>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-dark sm:text-4xl lg:text-[2.75rem]">
        {title ? `${title} ` : ""}
        <span className="gradient-text">{highlight}</span>
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed text-text-medium ${isLeft ? "" : "mx-auto"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
