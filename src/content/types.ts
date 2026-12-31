/**
 * The shape of all site copy, for one language.
 *
 * Both `src/content/sv.ts` and `src/content/en.ts` must satisfy this type, so
 * `npm run typecheck` fails the build if a piece of copy is added in one
 * language and forgotten in the other. That is the whole point of keeping copy
 * in TypeScript rather than loose JSON.
 *
 * Editing copy: change the strings in those two files only. No component
 * should ever contain user-visible text.
 */

export type Nav = {
  home: string;
  bookRelease: string;
  /** "I media" in the main menu. Kata asked for it to stop being buried. */
  media: string;
  publications: string;
  speaking: string;
  contact: string;
  /** Accessible label for the language switcher, e.g. "Change language" */
  languageLabel: string;
  /** Accessible label for the mobile menu toggle */
  menuLabel: string;
  skipToContent: string;
};

export type Seo = {
  title: string;
  description: string;
  /** Optional override; falls back to `title` */
  ogTitle?: string;
  ogDescription?: string;
};

export type Cta = {
  label: string;
  /** Internal route key, matching `pathnames` in src/i18n/routing.ts */
  href:
    | "/"
    | "/resilience"
    | "/publications"
    | "/speaking"
    | "/contact"
    | "/media"
    | "/about"
    | "/privacy";
};

export type ExternalLink = {
  label: string;
  href: string;
  /** Shown to screen readers to explain this leaves the site */
  description: string;
};

export type Topic = {
  id: string;
  title: string;
  description: string;
};

export type HomeContent = {
  seo: Seo;
  hero: {
    eyebrow: string;
    headline: string;
    standfirst: string;
    primaryCta: Cta;
    secondaryCta: Cta;
  };
  intro: {
    heading: string;
    body: string[];
  };
  featuredBook: {
    heading: string;
    description: string;
    cta: Cta;
  };
  /**
   * One-line announcement bar, shown until `course.promoteUntil`.
   *
   * No price: it lives on the booking page, which is the one place that has
   * to be right about it. Dates, format and the book included are enough.
   */
  courseBar: {
    label: string;
    cta: string;
  };
  /** The course, on the homepage, for anyone who dismissed the bar. */
  courseTeaser: {
    heading: string;
    body: string;
    cta: Cta;
  };
  /** Kata asked for a route to the media page from the homepage, because it
   *  was only reachable through a small link under Publikationer. */
  mediaTeaser: {
    heading: string;
    body: string;
    cta: Cta;
  };
  areasOfWork: {
    heading: string;
    intro: string;
    topics: Topic[];
  };
  speakingTeaser: {
    heading: string;
    body: string;
    cta: Cta;
  };
  organisations: {
    heading: string;
    body: string;
    /** "Opens example.com in a new tab", with {site} filled from the URL. */
    linkDescription: string;
  };
};

export type BookReleaseContent = {
  seo: Seo;
  hero: {
    eyebrow: string;
    heading: string;
    /** Sits above the title now the book is published. */
    outNow: string;
  };
  aboutBook: {
    heading: string;
    synopsisHeading: string;
    themesHeading: string;
    purchaseLabel: string;
  };
  /**
   * The open course SHIFT Collective runs from the book.
   *
   * ⚠️ Time-limited. The Swedish copy says "I vår", so this needs revisiting
   * after spring 2027: either updated for the next intake or removed. A
   * course announcement that has quietly gone stale is worse than none.
   */
  course: {
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
  };
  /** Caption for the photograph from the launch evening. */
  launchPhoto: {
    caption: string;
  };
  /**
   * Kept although the page no longer renders a form.
   *
   * The launch happened on 11 November 2026 and this page became a page about
   * the book. The RSVP form, its API route, the Google Sheets store and the
   * waiting list are all intact and still tested: Kata runs events, and
   * throwing away a working, tested booking system to tidy one page would be
   * the expensive kind of neatness. Wire `RsvpForm` back in when she needs it.
   */
  rsvp: {
    heading: string;
    intro: string;
    addToCalendarLabel: string;
    downloadIcsLabel: string;
    googleCalendarLabel: string;
  };
};

export type SpeakingContent = {
  seo: Seo;
  hero: {
    heading: string;
    standfirst: string;
  };
  themes: {
    heading: string;
    intro: string;
    topics: Topic[];
  };
  formats: {
    heading: string;
    intro: string;
    items: Topic[];
  };
  /**
   * Real engagements Kata has delivered, supplied by her on 28 Sep 2026.
   *
   * No client names. She asked that any be approved before they appear, so
   * the entries describe the work rather than who bought it.
   */
  examples: {
    heading: string;
    intro: string;
    /** `label` is the theme of the work, not its format. Kata's examples do
     *  not map onto keynote/workshop/training cleanly, and the client named in
     *  the body is what a booker is actually scanning for. */
    items: { id: string; label: string; description: string }[];
    /** Heading for the run of client names below the examples. */
    furtherHeading: string;
    /** Follows the client names. Deliberately unspecific about which EU and UN
     *  bodies: Kata's call, and anyone curious can ask. */
    furtherNote: string;
  };
  credibility: {
    heading: string;
    intro: string;
    /**
     * What Kata did, not just where she appeared. Chairing a panel and being
     * interviewed are different things, and on a Speaking page the difference
     * is the whole point.
     */
    roles: Record<"moderator" | "workshop" | "interview" | "contributor", string>;
    /**
     * For the recognition entries. "Mention" rather than "Award": being named
     * on someone else's list is not a prize, and saying so would overstate it.
     */
    recognitionLabel: string;
  };
  cta: {
    heading: string;
    body: string;
    cta: Cta;
  };
  /**
   * The questions an organiser actually asks before enquiring.
   *
   * Two jobs. For a reader it answers the things the rest of the page leaves
   * implicit, above all whether Kata works in English and whether she travels.
   * For a machine it is the one piece of structured data with evidence behind
   * it: assistants parse FAQPage reliably, and these are the questions people
   * put to an assistant almost word for word.
   *
   * ⚠️ Every answer must be derivable from something already confirmed. Fees,
   * availability and lead times are NOT here, because nobody has told us what
   * they are. An invented answer to a booking question is worse than silence.
   */
  faq: {
    heading: string;
    items: { id: string; question: string; answer: string }[];
  };
};

export type PublicationsContent = {
  seo: Seo;
  hero: {
    heading: string;
    standfirst: string;
  };
  booksHeading: string;
  chaptersHeading: string;
  /** Prefixes co-authors, e.g. "with Frida Hylander". */
  withLabel: string;
  /** Prefixes the editors of a volume she contributed to. */
  editorsLabel: string;
  /** Link text out to the publisher, and the thumbnail's hover label. */
  viewLabel: string;
  currentLabel: string;
  /** Marks a title that is announced but not yet published. */
  forthcomingLabel: string;
  /** Quiet pointer to the media page at the foot of the list. */
  mediaNudge: string;
  mediaNudgeLink: string;
};

export type ContactContent = {
  seo: Seo;
  hero: {
    heading: string;
    standfirst: string;
  };
  /** Options for the "reason for contact" select */
  reasons: { value: string; label: string }[];
  directEmailHeading: string;
};

/** Shared form copy — labels, validation messages, submission states. */
/**
 * Voice rule, set with Kata on 28 Sep 2026.
 *
 * The site talks about Kata in the third person, but every transactional
 * string used to switch to "vi" / "we": the contact intro, the errors, the
 * success messages, the privacy notices. There is no we. It is her personal
 * site, and someone filling in the contact form is writing to her.
 *
 * So:
 *   - whoever reads, replies or acts is named: "Kata återkommer", not "vi"
 *   - data handling and system failures are impersonal: "Dina uppgifter
 *     används endast för...", "Något gick fel"
 *   - the one surviving "vi" is the book launch invitation, where it means
 *     the people in the room and the reader is one of them
 */
export type FormsContent = {
  fields: {
    name: string;
    email: string;
    organisation: string;
    guests: string;
    reason: string;
    message: string;
    marketingConsent: string;
  };
  optional: string;
  required: string;
  /** Placeholder option in a select, before a choice is made. */
  chooseOption: string;
  /** Honeypot field label, visually hidden but present for screen readers */
  honeypot: string;
  /**
   * Privacy wording, per form.
   *
   * These were one shared string, which meant the contact form told people we
   * might use their details to manage a place at the event. Each form should
   * describe only what it actually does with what it collects.
   */
  privacyNotice: { rsvp: string; contact: string };
  submit: {
    rsvp: string;
    contact: string;
    pending: string;
  };
  errors: {
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
    reasonRequired: string;
    guestsRange: string;
    tooLong: string;
    rateLimited: string;
    server: string;
    /** Shown above the form when one or more fields fail */
    summary: string;
  };
  success: {
    rsvpHeading: string;
    rsvpBody: string;
    /**
     * Shown instead of the confirmation once the guest list is full.
     *
     * The form itself is unchanged, so this is where someone finds out. It
     * has to match what the email says, word for word in substance: a page
     * saying "you're on the list" beside an email saying "waiting list" is
     * the same class of mistake as the invitation and the confirmation
     * disagreeing about the hour.
     */
    waitlistHeading: string;
    waitlistBody: string;
    contactHeading: string;
    contactBody: string;
  };
};

export type AboutSection = {
  heading: string;
  body: string[];
};

export type AboutContent = {
  seo: Seo;
  hero: {
    heading: string;
    standfirst: string;
  };
  intro: AboutSection;
  /** The subjects she works on, at depth. The substance of the page. */
  fieldsHeading: string;
  fields: Topic[];
  frameworkHeading: string;
  framework: {
    intro: string;
    steps: { title: string; description: string }[];
    closing: string;
  };
  booksHeading: string;
  booksIntro: string;
  booksCta: Cta;
  organisationsHeading: string;
  organisationsBody: string;
  speakingHeading: string;
  speakingBody: string;
  speakingCta: Cta;
  elsewhereHeading: string;
  elsewhereBody: string;
  recognitionHeading: string;
  mediaHeading: string;
};

export type MediaContent = {
  seo: Seo;
  hero: {
    heading: string;
    standfirst: string;
  };
  kinds: { tv: string; radio: string; print: string; web: string; podcast: string };
  /** What she did, where it was not a straight interview. */
  roles: { moderator: string; workshop: string; contributor: string };
  viewAllLabel: string;
  /** Introduces the jump links above the fold. */
  jumpIntro: string;
};

export type FooterContent = {
  contactHeading: string;
  aboutLabel: string;
  mediaLabel: string;
  organisationsHeading: string;
  followHeading: string;
  privacyLabel: string;
  /** Template containing `{year}`, e.g. "© {year} Kata Nylén". Must be a
   *  plain string: this object crosses into client components, and functions
   *  are not serialisable across that boundary. */
  copyright: string;
};

export type SiteContent = {
  locale: "sv" | "en";
  /**
   * Prefixes a photographer's credit, e.g. "Foto: Karin Boo".
   *
   * One string for the whole site rather than one per page. Three
   * photographs carry a credit and they must all word it the same way;
   * duplicating it was how the launch photo ended up owning a label the
   * portraits could not reach.
   */
  photoCreditLabel: string;
  /** BCP-47 tag used for the <html lang> attribute */
  htmlLang: string;
  nav: Nav;
  home: HomeContent;
  bookRelease: BookReleaseContent;
  speaking: SpeakingContent;
  publications: PublicationsContent;
  about: AboutContent;
  media: MediaContent;
  contact: ContactContent;
  forms: FormsContent;
  footer: FooterContent;
  notFound: {
    heading: string;
    body: string;
    cta: Cta;
  };
};
