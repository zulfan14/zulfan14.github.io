import { useState } from "react";
import { MdOutlineMail, MdContentCopy, MdCheck } from "react-icons/md";

const EMAIL = "muhammadzulfan48@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      }
    } catch {
      // Ignore clipboard permission errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="contact"
      className="flex flex-col gap-4 pt-8 border-t border-divider"
    >
      <h2 className="font-display text-label-md text-kicker uppercase">
        Freelance Inquiry
      </h2>
      <p className="font-display text-title-md text-ink">
        Have a backend system or web app to build?
      </p>
      <p className="font-body text-body-sm text-ink-muted text-pretty">
        Available for freelance backend development, API integrations, and
        custom web dashboards.
      </p>
      <div className="flex flex-col gap-2.5 pt-1">
        <a
          href={`mailto:${EMAIL}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-emerald-cta text-cta-ink font-body text-body-sm font-semibold hover:bg-emerald-cta-hover transition-colors"
        >
          <MdOutlineMail className="text-[18px]" aria-hidden="true" />
          <span>Email Zulfan</span>
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-pill text-ink font-body text-body-sm font-semibold hover:bg-pill-hover transition-colors cursor-pointer"
        >
          {copied ? (
            <MdCheck className="text-[16px] text-emerald-brand" aria-hidden="true" />
          ) : (
            <MdContentCopy className="text-[16px]" aria-hidden="true" />
          )}
          <span>{copied ? "Copied!" : "Copy Email"}</span>
        </button>
      </div>
    </section>
  );
}
