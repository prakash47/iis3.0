/**
 * Builds syndication-ready copies of our guides for dev.to and Hashnode.
 *
 *   node sanity-seed/make-syndication.mjs
 *
 * What it does per guide:
 *   1. strips the `<!-- category: ... -->` seed header
 *   2. rewrites every site-relative link (/glossary#x, /services/y) to an
 *      ABSOLUTE https://www.intentioninfoservice.com/... url, because relative
 *      links are dead on someone else's domain
 *   3. adds an "originally published at" attribution line under the H1
 *   4. writes TWO files:
 *        <slug>.devto.md    - with dev.to front matter incl. canonical_url
 *        <slug>.hashnode.md - plain body (Hashnode takes the canonical in its
 *                             own dashboard field, not in front matter)
 *
 * Medium is NOT generated on purpose: Medium must be syndicated with its
 * IMPORT tool (paste the URL), which sets the canonical automatically.
 * Pasting the text into Medium loses the canonical and creates a duplicate.
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://www.intentioninfoservice.com";
const SRC = "sanity-seed/guides";
const OUT = "sanity-seed/syndication";

// The four strongest for a developer audience + the queries the AI-citation
// baseline showed dev.to already dominating (app cost, website cost, CWV).
const GUIDES = [
  {
    slug: "nextjs-vs-wordpress-for-seo",
    title: "Next.js vs WordPress for SEO: an honest decision guide",
    tags: "nextjs, wordpress, seo, webdev",
    description:
      "Both can rank. The choice is about who edits the site and how much control you need over performance, not about which logo Google prefers.",
  },
  {
    slug: "what-drives-app-cost",
    title: "What actually drives the cost of a mobile app",
    tags: "mobile, reactnative, flutter, startup",
    description:
      "A plain breakdown of what makes an app quote go up or down, and which line items you can cut without wrecking the product.",
  },
  {
    slug: "core-web-vitals-playbook",
    title: "A Core Web Vitals playbook: fix the right things, in the right order",
    tags: "webperf, seo, webdev, javascript",
    description:
      "LCP, INP and CLS explained in the order you should actually fix them, with the checks that tell you whether it worked.",
  },
  {
    slug: "how-to-choose-a-headless-cms",
    title: "How to choose a headless CMS without regretting it later",
    tags: "cms, nextjs, webdev, jamstack",
    description:
      "The decision axes that matter - who owns the software, how content is modelled, and how much governance you need - not a feature checklist.",
  },
];

mkdirSync(OUT, { recursive: true });

for (const g of GUIDES) {
  const raw = readFileSync(join(SRC, `${g.slug}.md`), "utf8");
  const canonical = `${SITE}/guides/${g.slug}`;

  let body = raw
    // drop the seed metadata comment
    .replace(/<!--[\s\S]*?-->\s*/g, "")
    // relative -> absolute links (markdown link targets only)
    .replace(/\]\((\/[^)]*)\)/g, (_m, path) => `](${SITE}${path})`)
    .trim();

  // attribution line right under the H1
  const lines = body.split("\n");
  const h1Index = lines.findIndex((l) => l.startsWith("# "));
  const attribution = `*Originally published at [intentioninfoservice.com](${canonical}).*`;
  if (h1Index !== -1) {
    lines.splice(h1Index + 1, 0, "", attribution);
    body = lines.join("\n");
  } else {
    body = `${attribution}\n\n${body}`;
  }

  const frontMatter = [
    "---",
    `title: ${g.title}`,
    "published: false",
    `description: ${g.description}`,
    `tags: ${g.tags}`,
    `canonical_url: ${canonical}`,
    "---",
    "",
  ].join("\n");

  // dev.to renders the title from front matter, so drop the duplicate H1
  const devtoBody = body.replace(/^# .*\n/, "").trim();

  writeFileSync(join(OUT, `${g.slug}.devto.md`), `${frontMatter}${devtoBody}\n`, "utf8");
  // dev.to's v2 (rich) editor takes title/tags/canonical in its own fields, so
  // it needs the body WITHOUT front matter.
  writeFileSync(join(OUT, `${g.slug}.devto-body.md`), `${devtoBody}\n`, "utf8");
  writeFileSync(join(OUT, `${g.slug}.hashnode.md`), `${body}\n`, "utf8");

  const relLeft = (devtoBody.match(/\]\((\/(?!\/)[^)]*)\)/g) || []).length;
  console.log(
    `${g.slug}: devto ${devtoBody.length} chars, hashnode ${body.length} chars, unresolved relative links: ${relLeft}`
  );
}

console.log(`\nWritten to ${OUT}. Medium: use its Import tool with the canonical URL, never paste.`);
