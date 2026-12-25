"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { PROFILE } from "../data/profile";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
  ZaloIcon,
} from "./Icons";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputCls =
    "w-full rounded-xl border border-line bg-off-white/70 px-4 py-3 text-sm text-text-dark placeholder:text-text-light/70 transition focus:border-burnt-orange focus:bg-white focus:outline-none focus:ring-2 focus:ring-burnt-orange/15";

  const channels = [
    {
      key: "linkedin",
      icon: LinkedInIcon,
      label: "LinkedIn",
      value: PROFILE.fullName,
      sublabel: "Connect & view full profile",
      href: PROFILE.linkedinHref,
      external: true,
      copyValue: undefined,
    },
    {
      key: "zalo",
      icon: ZaloIcon,
      label: "Zalo / Phone",
      value: PROFILE.phoneDisplay,
      sublabel: "Click to open Zalo chat",
      href: PROFILE.zaloHref,
      external: true,
      copyValue: PROFILE.phoneRaw,
    },
    {
      key: "email",
      icon: MailIcon,
      label: "Email",
      value: PROFILE.email,
      sublabel: "Direct email",
      href: PROFILE.emailHref,
      external: false,
      copyValue: PROFILE.email,
    },
    {
      key: "location",
      icon: MapPinIcon,
      label: "Location",
      value: PROFILE.location,
      sublabel: "View on Google Maps",
      href: PROFILE.locationMapsUrl,
      external: true,
      copyValue: undefined,
    },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's"
          highlight="Connect"
          subtitle="Open to Business Analyst opportunities, product collaborations, or a conversation about digital banking."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="editorial-card p-8 lg:col-span-7 lg:p-10"
          >
            <h3 className="font-display text-2xl font-bold text-text-dark">Send a Message</h3>
            <p className="mt-1.5 text-sm text-text-light">
              Fill out the form below to open a pre-filled email, or reach out directly via LinkedIn or Zalo.
            </p>

            <div className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-medium">
                    Your Name
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                    placeholder="Nguyen Van A"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-medium">
                    Your Email
                  </span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputCls}
                    placeholder="name@company.com"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-medium">
                  Message
                </span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputCls} resize-none`}
                  placeholder="Share details about your role, team, or project..."
                />
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="btn-accent inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
                >
                  <SendIcon className="h-4 w-4" />
                  Send via Email
                </button>
                {submitted && (
                  <span className="text-xs font-medium text-burnt-orange">
                    Your email client should open shortly. You can also copy my email on the right.
                  </span>
                )}
              </div>
            </div>
          </motion.form>

          {/* Direct Channels & CV */}
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            {channels.map(({ key, icon: Icon, label, value, sublabel, href, external, copyValue }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="editorial-card group flex items-center justify-between gap-3 p-4 sm:p-5"
              >
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-burnt-orange/15 bg-burnt-orange/8 text-burnt-orange transition-colors group-hover:bg-burnt-orange group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-text-light">
                        {label}
                      </span>
                      {external && (
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-text-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-burnt-orange" />
                      )}
                    </div>
                    <p className="truncate text-sm font-semibold text-text-dark transition-colors group-hover:text-burnt-orange sm:text-base">
                      {value}
                    </p>
                    <p className="text-xs text-text-light">{sublabel}</p>
                  </div>
                </a>

                {copyValue && (
                  <button
                    type="button"
                    onClick={() => handleCopy(key, copyValue)}
                    title={`Copy ${label}`}
                    aria-label={`Copy ${label}`}
                    className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-off-white px-2.5 text-xs font-medium text-text-medium transition-colors hover:border-burnt-orange/40 hover:text-burnt-orange"
                  >
                    {copiedKey === key ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-burnt-orange" />
                        <span className="text-burnt-orange">Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                )}
              </motion.div>
            ))}

            {/* Resume / CV Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="mt-1 rounded-2xl bg-text-dark p-5 text-off-white shadow-[0_14px_34px_-14px_rgb(35_21_14/0.4)]"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mustard-light">
                  <FileTextIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-off-white">Curriculum Vitae</p>
                  <p className="text-xs text-off-white/70">Tran Ngoc Thanh Ngan · PDF</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2.5">
                <a
                  href={PROFILE.cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-burnt-orange px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-burnt-orange-light"
                >
                  View CV
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.cvHref}
                  download={PROFILE.cvDownloadName}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-off-white transition-colors hover:bg-white/15"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
