"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROFILE } from "../data/profile";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BuildingIcon,
  LandmarkIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  ZaloIcon,
} from "./Icons";

const highlights = [
  { icon: MapPinIcon, label: PROFILE.location },
  { icon: BuildingIcon, label: "FPT IS · 2+ Years" },
  { icon: LandmarkIcon, label: "ACB & HDBank" },
];

export default function HeroSection() {
  return (
    <section id="home" className="hero-glow relative flex min-h-screen items-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-28 lg:px-8 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-burnt-orange/20 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-burnt-orange shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-burnt-orange opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-burnt-orange" />
              </span>
              Open to Business Analyst Opportunities
            </div>

            <h1 className="mb-5 font-display text-4xl font-bold leading-[1.12] tracking-tight text-text-dark sm:text-5xl xl:text-[3.5rem]">
              <span className="font-medium text-text-medium">Hi, I&apos;m </span>
              <span className="gradient-text">{PROFILE.shortName}</span>
              <span className="mt-2.5 block text-2xl font-semibold text-text-dark sm:text-3xl">
                {PROFILE.role}
              </span>
              <span className="mt-1.5 block font-sans text-sm font-medium text-text-light sm:text-base">
                {PROFILE.roleSubtitle}
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-text-medium sm:text-[17px]">
              Business Analyst with a <strong className="font-semibold text-text-dark">Manual QC background</strong>{" "}
              and <strong className="font-semibold text-text-dark">2+ years</strong> of hands-on experience in web &amp;
              mobile projects at <strong className="font-semibold text-burnt-orange">FPT IS</strong> — delivering{" "}
              <strong className="font-semibold text-text-dark">Corporate &amp; Retail Banking</strong> applications
              (ACB Import L/C, HDBank Mobile Banking) in Agile/Scrum teams.
            </p>

            {/* Key facts strip */}
            <div className="mb-8 flex flex-wrap gap-2.5">
              {highlights.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-2 text-xs font-medium text-text-medium shadow-xs sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-burnt-orange" />
                  {label}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="btn-accent inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:text-base"
              >
                Get In Touch
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-text-dark/20 bg-white px-7 py-3.5 text-sm font-semibold text-text-dark transition-colors hover:border-burnt-orange hover:text-burnt-orange sm:text-base"
              >
                View CV (PDF)
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Quick direct channels */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line/80 pt-6 text-sm text-text-light">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-light">
                Direct links
              </span>
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-text-medium transition-colors hover:text-burnt-orange"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
                <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={PROFILE.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-text-medium transition-colors hover:text-burnt-orange"
              >
                <ZaloIcon className="h-4 w-4" />
                Zalo ({PROFILE.phoneDisplay})
                <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-1.5 font-medium text-text-medium transition-colors hover:text-burnt-orange"
              >
                <MailIcon className="h-4 w-4" />
                Email
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative h-[380px] w-[280px] sm:h-[465px] sm:w-[345px] lg:h-[505px] lg:w-[375px]">
              <div
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border border-burnt-orange/30 bg-off-white-dark"
                aria-hidden
              />

              <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-[2rem] border-[5px] border-white bg-off-white-dark shadow-[0_24px_60px_-20px_rgb(38_24_17/0.22)]">
                <Image
                  src="/portrait.png"
                  alt={PROFILE.fullName}
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, 375px"
                  className="object-cover object-top"
                />
              </div>

              <div className="absolute -left-4 bottom-8 z-20 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_12px_30px_-10px_rgb(38_24_17/0.15)] backdrop-blur-sm sm:-left-10">
                <p className="font-display text-lg font-bold leading-none text-burnt-orange">37 → 1</p>
                <p className="mt-1 text-xs font-medium text-text-medium">Verification steps unified</p>
              </div>

              <div className="absolute -right-3 top-10 z-20 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_12px_30px_-10px_rgb(38_24_17/0.15)] backdrop-blur-sm sm:-right-8">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-text-light">
                  Domain Focus
                </p>
                <p className="mt-0.5 text-sm font-semibold text-text-dark">Corporate &amp; Retail Banking</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
