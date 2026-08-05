"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { sendEnquiry, type FormState } from "@/app/actions";
import { site } from "@/content/site";

const initial: FormState = { status: "idle", message: "" };

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn" disabled={pending}>
      {pending ? site.contact.submitting : site.contact.submit}
      <span className="btn__caret" aria-hidden="true">
        ^
      </span>
    </button>
  );
}

export default function ContactForm() {
  const [state, action] = useActionState(sendEnquiry, initial);

  if (state.status === "ok") {
    return (
      <div className="done" role="status">
        <p className="done__t">{site.contact.successTitle}</p>
        <p className="done__b">{site.contact.successBody}</p>
      </div>
    );
  }

  const f = site.contact.fields;

  return (
    <form action={action} className="form" noValidate>
      <div className="field">
        <label htmlFor="name">{f.name}</label>
        <input id="name" name="name" type="text" required autoComplete="name" />
      </div>

      <div className="field">
        <label htmlFor="email">{f.email}</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className="field">
        <label htmlFor="company">{f.company}</label>
        <input id="company" name="company" type="text" autoComplete="organization" />
      </div>

      <div className="field">
        <label htmlFor="message">{f.message}</label>
        <textarea id="message" name="message" rows={5} required />
      </div>

      {/* Honeypot — hidden from people, and from screen readers. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_url">Leave this empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.message && (
        <p className="note note--err" role="alert">
          {state.message}
        </p>
      )}

      <div className="form__foot">
        <Submit />
        <span className="direct">
          {site.contact.directLabel}{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </span>
      </div>
    </form>
  );
}
