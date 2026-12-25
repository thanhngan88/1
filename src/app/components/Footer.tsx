import { PROFILE } from "../data/profile";
import { ArrowUpIcon, FileTextIcon, LinkedInIcon, MailIcon, ZaloIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-off-white-dark/40 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display text-xl font-bold text-text-dark">
              {PROFILE.shortName}
              <span className="text-burnt-orange">.</span>
            </a>
            <p className="mt-1 text-xs text-text-light">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-medium text-text-medium transition-colors hover:border-burnt-orange/40 hover:text-burnt-orange"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-medium text-text-medium transition-colors hover:border-burnt-orange/40 hover:text-burnt-orange"
            >
              <ZaloIcon className="h-3.5 w-3.5" />
              Zalo
            </a>
            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-medium text-text-medium transition-colors hover:border-burnt-orange/40 hover:text-burnt-orange"
            >
              <MailIcon className="h-3.5 w-3.5" />
              Email
            </a>
            <a
              href={PROFILE.cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-medium text-text-medium transition-colors hover:border-burnt-orange/40 hover:text-burnt-orange"
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              CV
            </a>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-text-medium transition-colors hover:text-burnt-orange"
          >
            Back to top
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 border-t border-line/70 pt-6 text-center text-xs text-text-light">
          © 2026 {PROFILE.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
