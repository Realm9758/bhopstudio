/**
 * All site copy lives here. Edit text in this file, never in the components.
 *
 * Every Floodtide fact below comes from the Floodtide site itself
 * (lib/commercial.json and the hero on bhopstudio.com/floodtide). When the
 * price, the trial or the requirements change there, change them here too.
 * Nothing here is invented proof: no reviews, no counts, no customers.
 */

export const site = {
  name: "bhopstudio",
  domain: "bhopstudio.com",
  email: "raf@bhopstudio.com",
  url: "https://bhopstudio.com",

  meta: {
    title: "bhopstudio | Mac apps by one person",
    description:
      "I make small, careful Mac apps. The first one is Floodtide, which keeps the apps on your Mac up to date from one place.",
  },

  hero: {
    /** The part of the headline printed in shelf-ticket yellow. */
    headline: ["I make", "Mac apps."],
    body: "bhopstudio is one person building small utilities for the Mac. Each one does a single job and tells you plainly what it is doing.",
    turn: { front: "Turn the box over", back: "Turn it back" },
  },

  /**
   * The apps, one box each. The homepage renders every entry as a box on the
   * shelf, so adding an app is adding an entry here.
   *
   * Each href is an absolute path on this domain, served by that app's own
   * deployment through ZONES in next.config.ts. Anything added here must be
   * added there too, or the link points at a 404. These links are also the
   * only crawlable route into the product paths, which is why they sit on the
   * homepage rather than behind a menu.
   */
  apps: [
    {
      id: "floodtide",
      name: "Floodtide",
      href: "/floodtide",
      icon: "/floodtide-icon.webp",
      /** The printed art behind the box front's live text (scripts/make-textures.py). */
      boxArt: "/tex/floodtide-front.webp",
      tagline: "Keeps the apps on your Mac up to date, from one place.",
      summary:
        "A Mac app updater. It checks each app against its own update source, whether that is Sparkle, Homebrew or GitHub, and updates the ones you choose. There is no hand-kept database to go stale.",
      cta: "See Floodtide",
      platform: "for macOS 13 or later",
      sticker: ["Try it free", "14 days"],
      sources: ["Sparkle", "Homebrew", "GitHub"],
      price: "£10.99",
      priceNote: "once, for 3 Macs",
      ticketNote: "14-day free trial, no card",
      back: {
        headline: "Every app. Its own update source.",
        screenshot: {
          src: "/floodtide-updates.webp",
          alt: "Floodtide's Updates page: 15 updates ready, two needing attention, thirteen it can handle without asking.",
          width: 1400,
          height: 880,
        },
        points: [
          "Finds outdated apps across every source at once",
          "Updates the ones you pick, together",
          "Keeps a backup you can restore",
        ],
        requirements: [
          ["Runs on", "macOS 13 Ventura or later"],
          ["Chips", "Apple silicon and Intel"],
          ["Licence", "£10.99 once, 3 Macs, all 1.x updates"],
          ["Trial", "14 days, no card or account"],
        ],
      },
    },
  ],

  /**
   * The Read Me First card. The note is Raf's, in the first person. The
   * release note is quoted verbatim from Floodtide 1.2.11, the current build
   * when this page was written; swap it for a newer one when you like, but
   * keep it a real one.
   */
  readme: {
    title: "Read me first",
    note: [
      "I'm Raf, and bhopstudio is me. One person, so whoever wrote the app is whoever reads your email.",
      "My rule is that an app should always tell you what it is doing and why. The release notes follow the same rule: they say plainly what was broken, even when the mistake was mine.",
    ],
    sign: "Raf",
    quoteLabel: "From the Floodtide 1.2.11 release notes",
    quote:
      "Show in Homebrew selects the package. It never did: moving to the Homebrew page cleared the selection the command had just made, so the command opened the page and then showed nothing.",
    more: { label: "Read every release note", href: "/floodtide/changelog" },
  },

  footer: {
    note: "Mac apps by one person.",
  },
} as const;

export type Site = typeof site;
export type App = (typeof site.apps)[number];
