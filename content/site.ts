/**
 * All site copy lives here. Edit text in this file, never in the components.
 *
 * CLAIMS NEEDING SIGN-OFF are marked `SIGN-OFF:`.
 * Confirm each is true for you, or change/delete it.
 * Nothing here is invented proof. No fake clients, counts, or testimonials.
 */

export const site = {
  name: "bhopstudio",
  domain: "bhopstudio.com",
  email: "raf@bhopstudio.com",
  url: "https://bhopstudio.com",

  meta: {
    title: "bhopstudio | AI automation & websites",
    description:
      "I build AI automations that handle repetitive admin, and websites designed to bring in work. Years hands-on with AI, direct contact throughout.",
  },

  nav: [
    { label: "Work", href: "#what" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
  ],

  hero: {
    status: "available for work", // SIGN-OFF: change when you're booked up
    headline: "Stop doing the work a computer should be doing.",
    body: "I build AI automations that take the repetitive admin off your plate, and websites designed to bring work in. One person, years deep in this, talking to you directly the whole way.",
    ctaPrimary: { label: "Start a project", href: "#contact" },
    ctaSecondary: { label: "What I build", href: "#what" },
  },

  /** The live demo in the hero. A plausible invoice-processing run. */
  demo: {
    title: "invoice_intake",
    subtitle: "example automation",
    tasks: [
      "Watch inbox for supplier invoices",
      "Read the PDF, pull out line items",
      "Match against the purchase order",
      "Flag anything that doesn't line up",
      "File it into the accounts system",
      "Reply to confirm it's received",
    ],
    footerLabel: "manual time saved",
    footerValue: "~6 hrs/week", // SIGN-OFF: illustrative example, not a promise
    footerNote: "illustrative example",
  },

  what: {
    heading: "What I build",
    intro:
      "Two services. They work well together, but plenty of clients only ever need one.",
    items: [
      {
        id: "automation",
        title: "AI automation",
        summary: "Systems that handle the work you keep repeating.",
        body: "Most businesses lose hours every week to work a machine could do: copying data between tools, reading documents, chasing the same emails. I find those tasks and build something that handles them properly, so it keeps working when you're not watching.",
        rows: [
          ["Admin & data entry", "Moved off your desk entirely"],
          ["Document processing", "Invoices, forms, contracts, receipts"],
          ["AI assistants", "Trained on your own documents"],
          ["Tool integrations", "Connecting what you already pay for"],
        ],
      },
      {
        id: "websites",
        title: "Websites",
        summary: "Built around the job the site actually has to do.",
        body: "A website exists to do something: take bookings, get enquiries, sell. I build fast, modern sites designed around that one job rather than around whatever a template happened to look like. You can update it afterwards without calling me.",
        rows: [
          ["Designed from scratch", "No themes, no page builders"],
          ["Fast and mobile-correct", "Because most visits are on a phone"],
          ["Findable", "Built so search engines can read it"],
          ["Yours to run", "Straightforward to update"],
        ],
      },
    ],
  },

  process: {
    heading: "How it goes",
    // SIGN-OFF: honest, standard process. No timings are claimed. Add them only
    // if you're confident you can hold to them.
    steps: [
      {
        k: "talk",
        title: "We talk",
        body: "A call to work out what you do, where the time goes, and whether I'm actually useful to you. Free, and no pitch at the end.",
      },
      {
        k: "scope",
        title: "I scope it",
        body: "I write up what I'd build, what it does and what it costs. Fixed quote agreed before any work starts. No hourly surprises.",
      },
      {
        k: "build",
        title: "I build it",
        body: "You see it as it comes together instead of waiting for a reveal. Changing your mind partway through is normal, not a problem.",
      },
      {
        k: "handover",
        title: "You own it",
        body: "It goes live, you get everything, and I show you how it works. Your accounts, your code, no lock-in.",
      },
    ],
  },

  about: {
    heading: "Why me",
    body: [
      // SIGN-OFF: based on "I've been using AI for years and have a lot of experience."
      "I've been working hands-on with AI for years, well before most businesses started paying attention. That matters more than it sounds: the distance between an AI tool that demos beautifully and one that survives a real business is enormous, and knowing where that gap sits is most of what you're paying for.",
      "bhopstudio is deliberately one person. You talk to whoever is writing the code, decisions happen in a message rather than a meeting, and nothing gets passed down a chain of account managers. When a project isn't a good fit for that, I'll tell you.",
    ],
    facts: [
      ["Experience", "Years hands-on with AI"], // SIGN-OFF
      ["Team size", "One. You speak to me directly"],
      ["Quotes", "Fixed, agreed before work starts"],
      ["Ownership", "Your accounts, your code, no lock-in"],
    ],
  },

  contact: {
    heading: "Tell me what you're trying to fix",
    body: "A website that isn't pulling its weight, or a process quietly eating your week. Send a few lines and I'll tell you honestly whether I can help.",
    fields: {
      name: "Name",
      email: "Email",
      company: "Business (optional)",
      message: "What are you trying to solve?",
    },
    submit: "Send",
    submitting: "Sending",
    successTitle: "Got it.",
    successBody: "That's with me now. I'll reply to the address you gave.",
    directLabel: "or email",
  },

  /**
   * Things built here that live at their own path on this domain.
   *
   * This is also the only crawlable route into them. Search engines find pages
   * by following links, and /redock had none pointing at it from anywhere on
   * bhopstudio.com, so it was effectively invisible to Google.
   */
  products: [
    {
      label: "Redock",
      href: "/redock",
      description: "a macOS window manager",
    },
  ],

  footer: {
    note: "AI automation & websites.",
    // SIGN-OFF: add company number / registered address here if you have one.
  },
} as const;

export type Site = typeof site;
