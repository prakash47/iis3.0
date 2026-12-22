import type { Metadata } from "next";
import { SignatureTool } from "../SignatureTool";

// UNLISTED, exactly like /email-signature: the four rules in ../page.tsx apply here too.
// The X-Robots-Tag header in next.config.ts covers this path through its :path* pattern.
export const metadata: Metadata = {
  title: "Career Queue email signature",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function CareerQueueSignaturePage() {
  return <SignatureTool heading="Career Queue email signature" brand="career-queue" />;
}
