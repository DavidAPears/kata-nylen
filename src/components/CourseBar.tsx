"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import type { HomeContent } from "@/content/types";
import type { AppPathname } from "@/i18n/routing";

/** Shared with the inline script in the layout. Changing one means changing both. */
export const COURSE_BAR_DISMISSED = "katanylen:course-bar-dismissed";

/**
 * A one-line announcement for the spring course, dismissible once per device.
 *
 * Deliberately a bar and not a modal. Google treats content hidden behind an
 * interstitial on mobile as a ranking signal, and this site has had real work
 * put into being found; a bar sits above the content without covering it. It
 * also suits a psychologist's site better than something that has to be shut.
 *
 * Rendered on the server rather than revealed after hydration, so a first-time
 * visitor does not get the page shifted down under them a moment after it
 * loads. Returning visitors never see it at all: a tiny script in the layout
 * sets a class on <html> before first paint, and CSS hides the bar, so there
 * is no flash of something that is then taken away.
 *
 * Dismissal is kept in localStorage rather than against an IP address. An IP
 * is personal data, it is shared across whole offices and mobile networks, and
 * it changes constantly on a phone, so it would both hide the bar from people
 * who never dismissed it and keep showing it to people who did. localStorage
 * is per device, needs no server, and needs no cookie banner.
 */
export function CourseBar({
  copy,
  href,
}: {
  copy: HomeContent["courseBar"];
  href: AppPathname;
}) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      data-course-bar
      className="border-b border-[var(--color-line)] bg-[var(--color-surface-sunken)] text-sm"
    >
      <div className="mx-auto flex w-full max-w-5xl items-start gap-4 px-5 py-3 sm:items-center sm:px-8">
        <p className="flex-1 text-[var(--color-ink-muted)]">
          {copy.label}{" "}
          {/* Lands on the course section itself. Sending someone to the top
              of the page makes them hunt past the book for the thing the bar
              just promised them. */}
          <Link
            href={{ pathname: href, hash: "course" }}
            className="whitespace-nowrap underline underline-offset-4"
          >
            {copy.cta}
          </Link>
        </p>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            try {
              localStorage.setItem(COURSE_BAR_DISMISSED, "1");
            } catch {
              // Private browsing, or storage disabled. The bar still closes for
              // this visit; it simply returns next time, which is harmless.
            }
          }}
          /* An icon alone would be unlabelled, so the name is here for screen
             readers while the glyph does the visual work. */
          aria-label={copy.cta ? `${copy.label} — stäng` : "Stäng"}
          className="-m-1 shrink-0 p-1 text-lg leading-none text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
