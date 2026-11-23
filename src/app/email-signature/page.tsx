import type { Metadata } from "next";
import { EmailSignatureClient } from "./EmailSignatureClient";

// UNLISTED internal tool: reachable only by typing the exact URL. Four things keep it that
// way, and all four have to stay true:
//  1. robots noindex/nofollow here, plus the X-Robots-Tag header in next.config.ts.
//  2. It is NOT in the SEO registry (config/seo.ts), so it never enters sitemap.xml,
//     and it sits outside the (marketing) group, so it carries no site chrome or JSON-LD.
//  3. Nothing on the site links to it. Do not add it to a nav, a footer or any page.
//  4. It is NOT in the robots.txt Disallow list. That file is public, so listing the path
//     would publish it - and a crawler that is blocked from fetching a page never sees its
//     noindex, so the bare URL could still end up in results.
export const metadata: Metadata = {
  title: "Email signature",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

const STEPS = [
  "Gmail > Settings (gear) > See all settings > General > Signature > Create new.",
  "Click inside the signature box and paste (Ctrl+V, or Cmd+V on a Mac).",
  'Under "Signature defaults", pick it for new emails and for replies, then Save Changes at the bottom.',
];

export default function EmailSignaturePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-2xl font-bold text-foreground">Email signature</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill in your details, copy, and paste into Gmail.
      </p>

      <EmailSignatureClient />

      <ol className="mt-6 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
        {STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </main>
  );
}
