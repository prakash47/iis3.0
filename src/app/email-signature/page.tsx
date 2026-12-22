import type { Metadata } from "next";
import { SignatureTool } from "./SignatureTool";

// UNLISTED internal tool (and so is /email-signature/career-queue beside it): reachable only
// by typing the exact URL. Four things keep it that way, and all four have to stay true:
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

export default function EmailSignaturePage() {
  return <SignatureTool heading="Email signature" brand="iis" />;
}
