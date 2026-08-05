"use server";

import { site } from "@/content/site";

export type FormState = {
  status: "idle" | "ok" | "error";
  message: string;
};

const MAX = { name: 120, email: 200, company: 160, message: 5000 } as const;

function clean(value: FormDataEntryValue | null, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

/** Deliberately permissive. Just enough to catch typos, not to police addresses. */
function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function sendEnquiry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // Honeypot: real people never fill this in, bots usually do.
  if (clean(formData.get("company_url"), 200)) {
    return { status: "ok", message: "" }; // Fail silently, look successful.
  }

  const name = clean(formData.get("name"), MAX.name);
  const email = clean(formData.get("email"), MAX.email);
  const company = clean(formData.get("company"), MAX.company);
  const message = clean(formData.get("message"), MAX.message);

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email and message." };
  }
  if (!looksLikeEmail(email)) {
    return { status: "error", message: "That email address doesn't look right." };
  }

  const key = process.env.RESEND_API_KEY;

  // Not configured yet. Tell the visitor the truth rather than pretending
  // to have sent something into the void.
  if (!key) {
    return {
      status: "error",
      message: `Email sending isn't switched on yet. Please email ${site.email} directly.`,
    };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(key);

    const { error } = await resend.emails.send({
      // Defaults to Resend's shared sender so this works before you verify a
      // domain. See README for switching to send.bhopstudio.com.
      from: process.env.CONTACT_FROM ?? "bhopstudio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO ?? site.email,
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` (${company})` : ""}`,
      text: [
        `Name:    ${name}`,
        `Email:   ${email}`,
        `Company: ${company || "not given"}`,
        "",
        message,
        "",
        "..",
        `Sent from ${site.domain}`,
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] resend error:", error);
      return {
        status: "error",
        message: `Something went wrong sending that. Please email ${site.email} directly.`,
      };
    }

    return { status: "ok", message: "" };
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return {
      status: "error",
      message: `Something went wrong sending that. Please email ${site.email} directly.`,
    };
  }
}
