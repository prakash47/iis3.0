import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/config/site";
import { LegalPage, Mail, P, linkClass } from "../legal";

export const metadata: Metadata = {
  title: "Delete your data - Gada Malak: Bailgada Sharyat",
  description:
    "How a player of the Android game Gada Malak: Bailgada Sharyat deletes the data on the phone, the usage statistics and the rest.",
  alternates: { canonical: absoluteUrl("/privacy/gadamalak/data-deletion") },
  robots: { index: false, follow: true },
};

export default function GadaMalakDataDeletionPage() {
  return (
    <LegalPage title="Delete your data - Gada Malak: Bailgada Sharyat">
      <P>
        The game has no accounts, and we do not run servers for it. This is how you delete each
        kind of data:
      </P>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
        <li>
          {
            "Data on your phone: open Android Settings > Apps > Gada Malak > Storage > Clear storage, or uninstall the game. If Android's backup is switched on, a copy can be in your own Google account. You can delete it there."
          }
        </li>
        <li>
          {'Usage statistics: open Settings in the game and tap "Copy analytics ID". Send the ID to '}
          <Mail />
          {
            ' and ask us to delete the statistics. Without this ID we cannot tell which data came from your phone. After that, switch off "Share usage data". Keep to this order, because switching it off also changes the ID.'
          }
        </li>
        <li>
          {
            "Advertising data: reset or delete your advertising ID in your phone's settings, under Privacy > Ads, and check the ad settings of your Google account."
          }
        </li>
        <li>Play Games data: delete it in your Play Games profile settings.</li>
        <li>
          Purchases: Google Play keeps the records of your purchases in your Google account.
        </li>
      </ol>
      <P>
        More about your data:{" "}
        <Link href="/privacy/gadamalak" className={linkClass}>
          Privacy Policy
        </Link>
      </P>
    </LegalPage>
  );
}
