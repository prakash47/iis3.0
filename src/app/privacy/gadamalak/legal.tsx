import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

/* Shared look of the legal pages of the Android game "Gada Malak: Bailgada Sharyat".

   Google Play and the game's own Settings link to these pages, so they have to stay public at
   their addresses. The text is kept in the game's repository (hub/site) and is the same here
   word for word: change it there first.

   They are not pages of the company website: noindex, not in config/seo.ts (so not in
   sitemap.xml), no link from the navigation, and outside the (marketing) group, so a player
   sees no header, no cookie banner and no analytics. */

export const linkClass =
  "break-words text-brand-700 underline underline-offset-2 hover:text-brand-500 dark:text-brand-400";

const { address } = siteConfig.contact;

export const publisher = `${siteConfig.legalName}, ${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}, India`;

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="py-10 sm:py-16">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {children}
      </Container>
    </main>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 font-display text-xl font-semibold text-foreground">{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 leading-relaxed text-muted-foreground">{children}</p>;
}

export function Mail() {
  return (
    <a href={`mailto:${siteConfig.contact.email}`} className={linkClass}>
      {siteConfig.contact.email}
    </a>
  );
}
