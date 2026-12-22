"use client";

import { useEffect, useRef, useState } from "react";
import { buildSignature, type SignatureFields } from "./signature";
import { buildCareerQueueSignature } from "./career-queue-signature";

export type SignatureBrand = "iis" | "career-queue";

// One tool, two signatures. A builder cannot be passed from a server page to a client
// component, so the page passes the brand key and the builder is looked up here.
const BRANDS: Record<SignatureBrand, { build: (f: SignatureFields) => string; emailPlaceholder: string }> = {
  iis: { build: buildSignature, emailPlaceholder: "you@intentioninfoservice.com" },
  "career-queue": { build: buildCareerQueueSignature, emailPlaceholder: "you@careerqueue.in" },
};

type Status = "" | "copied" | "failed" | "missing-name" | "missing-email" | "missing-both";

// The public page ships EMPTY: no name, phone or address is prefilled, so the URL gives away
// nothing about any one person. Placeholders only show the expected shape.
const EMPTY: SignatureFields = { name: "", role: "", phone: "", email: "" };

const FIELDS: {
  key: keyof SignatureFields;
  label: string;
  /** Left out for email: that one comes from the brand, see BRANDS. */
  placeholder?: string;
  autoComplete: string;
  inputMode?: "tel" | "email";
  optional?: boolean;
}[] = [
  { key: "name", label: "Full name", placeholder: "Your full name", autoComplete: "name" },
  { key: "role", label: "Designation", placeholder: "Your designation", autoComplete: "organization-title", optional: true },
  { key: "phone", label: "Phone", placeholder: "+91 00000 00000", autoComplete: "tel", inputMode: "tel", optional: true },
  { key: "email", label: "Email", autoComplete: "email", inputMode: "email" },
];

const MESSAGES: Record<Exclude<Status, "">, string> = {
  copied: "Copied. Paste it into Gmail.",
  failed: "Could not copy - select the signature above and press Ctrl+C (Cmd+C on a Mac).",
  "missing-name": "Add your full name first.",
  "missing-email": "Add your email first.",
  "missing-both": "Add your full name and email first.",
};

const labelCls = "block text-sm font-medium text-foreground";
const inputCls =
  "mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30";

/**
 * Fallback for browsers without the async clipboard API, or when it is refused: a copy
 * event handler puts the same two flavours on the clipboard, so the pasted markup is the
 * same as on the main path. Some browsers only fire the event when something is selected,
 * so the preview host is selected for the duration of the command.
 */
function legacyCopy(host: HTMLElement, html: string, text: string): boolean {
  const onCopy = (e: ClipboardEvent) => {
    e.clipboardData?.setData("text/html", html);
    e.clipboardData?.setData("text/plain", text);
    e.preventDefault();
  };
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNode(host);
  selection?.removeAllRanges();
  selection?.addRange(range);
  document.addEventListener("copy", onCopy);
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.removeEventListener("copy", onCopy);
    selection?.removeAllRanges();
  }
}

// The inputs are the source of truth, as in the brand source: every draw reads all four
// straight from the DOM. That also picks up a value that was already in an input before
// React hydrated (typed early, or restored by the browser), which state would never see.
const isComplete = (f: SignatureFields) => !!f.name.trim() && !!f.email.trim();

function readFields(container: HTMLElement | null): SignatureFields {
  const fields = { ...EMPTY };
  container?.querySelectorAll("input").forEach((input) => {
    fields[input.name as keyof SignatureFields] = input.value;
  });
  return fields;
}

export function EmailSignatureClient({ brand = "iis" }: { brand?: SignatureBrand }) {
  const { build, emailPlaceholder } = BRANDS[brand];
  const [status, setStatus] = useState<Status>("");
  // Name and email both filled. Until then the preview is inert, so its empty mailto link is
  // not a keyboard stop. It is never inert once complete: the "failed" message asks the user
  // to select the signature by hand.
  const [complete, setComplete] = useState(false);
  const fieldsRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const sigRef = useRef<HTMLDivElement | null>(null);

  // The signature renders inside a shadow root so the site's CSS cannot reach it: the
  // Tailwind reset (border-box sizing, max-width on images, collapsed table borders) would
  // otherwise shrink the logo and shift the layout, and the preview would stop matching
  // what Gmail shows. What gets copied is this node's innerHTML - markup only, no styles
  // from the page - exactly as in the brand source file.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    let box = root.firstElementChild as HTMLDivElement | null;
    if (!box) {
      box = document.createElement("div");
      root.replaceChildren(box);
    }
    sigRef.current = box;
    const fields = readFields(fieldsRef.current);
    box.innerHTML = build(fields);
    setComplete(isComplete(fields));
  }, [build]);

  function redraw() {
    const fields = readFields(fieldsRef.current);
    if (sigRef.current) sigRef.current.innerHTML = build(fields);
    setComplete(isComplete(fields));
    setStatus("");
  }

  // Clear first, then set on the next tick, so pressing Copy twice with the same result
  // still changes the live region and gets announced again.
  function announce(next: Status) {
    setStatus("");
    setTimeout(() => setStatus(next), 0);
  }

  async function copy() {
    const host = hostRef.current;
    const box = sigRef.current;
    if (!host || !box) return;
    const fields = readFields(fieldsRef.current);
    const noName = !fields.name.trim();
    const noEmail = !fields.email.trim();
    if (noName || noEmail) {
      announce(noName && noEmail ? "missing-both" : noName ? "missing-name" : "missing-email");
      document.getElementById(noName ? "sig-name" : "sig-email")?.focus();
      return;
    }
    const markup = box.innerHTML;
    const text = box.innerText;
    let ok = false;
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([markup], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" }),
        }),
      ]);
      ok = true;
    } catch {
      ok = legacyCopy(host, markup, text);
    }
    announce(ok ? "copied" : "failed");
  }

  return (
    <>
      <div ref={fieldsRef} className="mt-6 grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label htmlFor={`sig-${f.key}`} className={labelCls}>
              {f.label}
              {f.optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
            </label>
            {/* type="text" on purpose, even for phone and email: the brand source reads plain
                text inputs, and the value must reach buildSignature() untouched. */}
            <input
              id={`sig-${f.key}`}
              name={f.key}
              type="text"
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder ?? emailPlaceholder}
              aria-required={f.optional ? undefined : "true"}
              onChange={redraw}
              className={inputCls}
            />
          </div>
        ))}
      </div>

      {/* Always white, in both themes: this is a preview of an email, not part of the page. */}
      <div
        role="group"
        aria-label="Signature preview"
        className="mt-6 overflow-x-auto rounded-xl border border-border bg-white p-6"
      >
        <div ref={hostRef} inert={!complete} style={{ all: "initial", display: "block" }} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--grad-from),var(--grad-to))] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Copy signature
        </button>
        <p
          role="status"
          className={
            status === "copied"
              ? "text-sm font-medium text-emerald-700 dark:text-emerald-400"
              : "text-sm font-medium text-red-600 dark:text-red-400"
          }
        >
          {status && MESSAGES[status]}
        </p>
      </div>
    </>
  );
}
