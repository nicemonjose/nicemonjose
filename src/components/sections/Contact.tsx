"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { contact, site } from "@/data/site";
import { SplitWords } from "@/components/SplitWords";
import { KeralaClock } from "@/components/Widgets";

type Status = "idle" | "sending" | "sent" | "error";

/** "Mad-libs" enquiry form: reads like a message, posts to the existing Formspree endpoint. */
function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending");
    try {
      const res = await fetch(site.formspree, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="form-card glass">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div key="ok" className="form-done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} role="status">
            <span className="form-done-mark" aria-hidden="true">✓</span>
            <p className="display-md">Message received.</p>
            <p>Thanks for reaching out. I usually reply the same day, by email or WhatsApp.</p>
            <button type="button" className="btn btn-line btn-sm" onClick={() => setStatus("idle")}><span>Send another</span></button>
          </motion.div>
        ) : (
          <motion.form key="form" action={site.formspree} method="POST" onSubmit={onSubmit} className="madlib" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="madlib-text">
              Hi Nicemon, I&rsquo;m{" "}
              <label className="ml-field"><span className="sr-only">Your name (required)</span>
                <input name="name" required autoComplete="name" placeholder="your name" size={10} />
              </label>
              {" "}and my website is{" "}
              <label className="ml-field"><span className="sr-only">Website URL</span>
                <input name="website" type="url" inputMode="url" placeholder="https://yoursite.com" size={16} />
              </label>
              . I&rsquo;d like help with{" "}
              <label className="ml-field ml-wide"><span className="sr-only">What do you need help with? (required)</span>
                <textarea name="message" required rows={1} placeholder="ranking on Google, AI search, local SEO…" />
              </label>
              . You can reach me at{" "}
              <label className="ml-field"><span className="sr-only">Email (required)</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" size={16} />
              </label>
              {" "}or on{" "}
              <label className="ml-field"><span className="sr-only">Phone or WhatsApp</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="+91 phone / WhatsApp" size={14} />
              </label>
              .
            </p>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
            <div className="form-actions">
              <button type="submit" className="btn btn-ember" data-magnetic="0.25" disabled={status === "sending"}>
                <span>{status === "sending" ? "Sending…" : "Send message"}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
              <p className="form-note" role="status" aria-live="polite">
                {status === "error" ? (
                  <>Something went wrong. Please email <a href={`mailto:${contact.email}`}>{contact.email}</a> instead.</>
                ) : (
                  "Fields with your name, need and email are required."
                )}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={async () => {
        try { await navigator.clipboard.writeText(contact.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
      }}
      aria-label="Copy email address"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function Contact({ eyebrow = "08 — Contact" }: { eyebrow?: string }) {
  return (
    <section id="contact" className="contact theme-dark section-sheet" aria-labelledby="contact-title">
      <div className="contact-aura" aria-hidden="true" />
      <div className="container">
        <div className="contact-head" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="contact-title" className="display-xxl">
            <SplitWords text="Let’s make your brand *the answer.*" />
          </h2>
          <p className="section-sub">
            Looking for an SEO expert in Kottayam? Send your website and what you need help with. I reply the same day, by email or WhatsApp. It&rsquo;s{" "}
            <strong><KeralaClock /></strong> in Kerala right now.
          </p>
        </div>

        <div className="contact-grid">
          <ContactForm />

          <ul className="contact-links" data-reveal>
            <li>
              <span className="cl-label">Email</span>
              <a href={`mailto:${contact.email}`} data-cursor="Write">{contact.email}</a>
              <CopyEmail />
            </li>
            <li>
              <span className="cl-label">WhatsApp</span>
              <a href={contact.whatsappAudit} target="_blank" rel="noopener" data-cursor="Chat">{contact.phoneDisplay}</a>
              <span className="cl-hint">Free SEO audit request</span>
            </li>
            <li>
              <span className="cl-label">LinkedIn</span>
              <a href={contact.linkedin} target="_blank" rel="noopener me">linkedin.com/in/itsnicemonjose</a>
            </li>
            <li>
              <span className="cl-label">Everything else</span>
              <a href={contact.linktree} target="_blank" rel="noopener me">linktr.ee/itsnicemonjose</a>
            </li>
            <li>
              <span className="cl-label">Location</span>
              <span>{contact.location}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
