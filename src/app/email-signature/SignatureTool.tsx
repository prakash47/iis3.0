import { EmailSignatureClient, type SignatureBrand } from "./EmailSignatureClient";

const STEPS = [
  "Gmail > Settings (gear) > See all settings > General > Signature > Create new.",
  "Click inside the signature box and paste (Ctrl+V, or Cmd+V on a Mac).",
  'Under "Signature defaults", pick it for new emails and for replies, then Save Changes at the bottom.',
];

/** Page body shared by the signature tools under /email-signature. */
export function SignatureTool({ heading, brand }: { heading: string; brand: SignatureBrand }) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-2xl font-bold text-foreground">{heading}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill in your details, copy, and paste into Gmail.
      </p>

      <EmailSignatureClient brand={brand} />

      <ol className="mt-6 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
        {STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </main>
  );
}
