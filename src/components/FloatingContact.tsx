import { contact } from "@/data/site";

// Floating contact buttons on the right edge of every page.
// WhatsApp shows everywhere; Call only on phone-sized screens (see .fab-call in globals.css).
// Plain links, no JavaScript needed.
const tel = "tel:" + contact.phoneDisplay.replace(/\s+/g, "");

export function FloatingContact() {
  return (
    <div className="fab-stack">
      <a
        href={tel}
        className="fab fab-call"
        aria-label={`Call Nicemon Jose on ${contact.phoneDisplay}`}
        id="fab-call"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        <span className="fab-label">Call</span>
      </a>
      <a
        href={contact.whatsapp}
        className="fab fab-wa"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nicemon Jose on WhatsApp (opens in a new tab)"
        id="fab-whatsapp"
        style={{ "--ember": "#0dc143" } as React.CSSProperties}
      >
        <img src="/images/whatsapp-icon.webp" alt="" width={160} height={160} decoding="async" style={{ position: "relative", display: "block", width: "100%", height: "100%", borderRadius: "50%" }} />
        <span className="fab-label">WhatsApp</span>
      </a>
    </div>
  );
}
