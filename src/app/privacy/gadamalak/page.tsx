import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/config/site";
import { H2, LegalPage, Mail, P, linkClass, publisher } from "./legal";

export const metadata: Metadata = {
  title: "Privacy Policy - Gada Malak: Bailgada Sharyat",
  description:
    "What the Android game Gada Malak: Bailgada Sharyat keeps on the phone, what it sends, and how to switch it off or delete it.",
  alternates: { canonical: absoluteUrl("/privacy/gadamalak") },
  robots: { index: false, follow: true },
};

const list = "mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground";

export default function GadaMalakPrivacyPage() {
  return (
    <LegalPage title="Privacy Policy - Gada Malak: Bailgada Sharyat">
      <P>Effective date: 28 December 2026</P>

      <H2>Who we are</H2>
      <P>
        The game Gada Malak: Bailgada Sharyat is made by {publisher}. For questions, requests and
        complaints about privacy, write to <Mail />.
      </P>

      <H2>In short</H2>
      <ul className={list}>
        <li>The game has no accounts. Your progress is saved on your phone.</li>
        <li>
          The game sends usage statistics and crash reports, without your name. You can switch this
          off in Settings.
        </li>
        <li>
          The game shows ads from Google AdMob. We ask Google for ads that are not personalised.
        </li>
        <li>We do not sell personal data.</li>
      </ul>

      <H2>What stays on your phone</H2>
      <P>
        Your progress, your settings and the names you type in the game. None of this is sent to
        us.
      </P>
      <P>
        A backup code that you make in Settings contains your progress. It stays with you unless
        you share it.
      </P>
      <P>
        {
          "If Android's backup is switched on, Android can keep a copy of this data in your own Google account. We cannot see that copy."
        }
      </P>

      <H2>What is sent from your phone</H2>
      <ul className={list}>
        <li>
          {
            'Usage statistics: an ID for your copy of the game, what happens in the game (for example "game opened", "came back the next day" or "purchase screen shown"), your phone model, your Android version and your approximate location (country, region and city), which comes from your IP address. Google Firebase Analytics handles this data.'
          }
        </li>
        <li>
          Crash reports: technical details of the crash, an installation ID, your phone model and
          your Android version. Google Firebase Crashlytics handles this data.
        </li>
        <li>
          Game settings: the game downloads its settings from Google Firebase Remote Config, which
          uses an installation ID.
        </li>
        <li>
          Ads: the Android advertising ID and app set ID, your IP address (approximate location),
          how you use the ads, and technical data about how the app runs. Google AdMob and its
          advertising partners handle this data. We ask for ads that are not personalised and that
          suit a general audience with parental guidance.
        </li>
        <li>
          Purchases: Google Play handles them. We learn which item was bought, but never your
          payment details.
        </li>
        <li>
          Scores: if you are signed in to Google Play Games, your scores go to Google and are shown
          with your Play Games name. Who can see them depends on your Play Games profile settings.
        </li>
      </ul>

      <H2>How the data is protected</H2>
      <P>
        The data is encrypted while it is being sent. We do not run servers of our own for this
        game. Google stores the statistics and crash reports, and only the people who work on the
        game can open them.
      </P>

      <H2>Age</H2>
      <P>
        The game is not directed at children under 13, and we do not ask for your age. The ad
        requests are the same for every player and are not personalised.
      </P>

      <H2>Your choices</H2>
      <ul className={list}>
        <li>
          {
            'Switch off "Share usage data" in the game\'s Settings. This stops the statistics and crash reports and resets the analytics ID.'
          }
        </li>
        <li>
          {"Reset or delete your advertising ID in your phone's settings, under Privacy > Ads."}
        </li>
        <li>
          {
            'Where the law requires it, the game\'s Settings also show "Privacy options". There you can change your consent.'
          }
        </li>
        <li>
          To delete data, see{" "}
          <Link href="/privacy/gadamalak/data-deletion" className={linkClass}>
            https://www.intentioninfoservice.com/privacy/gadamalak/data-deletion
          </Link>
        </li>
      </ul>

      <H2>How long data is kept</H2>
      <P>
        {
          "Usage statistics that belong to one copy of the game are kept for 2 months, crash reports for 90 days. Data on your phone stays until you clear the app's storage or uninstall the game."
        }
      </P>

      <H2>Contact and complaints</H2>
      <P>
        Write to <Mail />.
      </P>

      <H2>Changes</H2>
      <P>When this policy changes, we update this page and the date at the top.</P>
    </LegalPage>
  );
}
