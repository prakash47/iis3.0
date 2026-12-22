/**
 * Email signature markup. OWNED BY BRAND: the single source is
 * brand/email-signature/signature.html in the ops repo (iis-ops), and the template below is
 * that file's sig() byte-for-byte - same line breaks, same indentation, same inline styles.
 * Gmail keeps exactly what is pasted and strips everything except table layout and inline
 * styles, so a "tidy-up" here changes what goes out in real email.
 *
 * Do NOT re-indent the template, convert it to JSX, or swap the literal URLs for siteConfig
 * values: the logo and links must always be the PRODUCTION ones (a signature built on staging
 * still goes out in real email), and the logo has to stay a public image URL.
 *
 * If the signature has to change, change it in brand first, then copy it here.
 */

export type SignatureFields = { name: string; role: string; phone: string; email: string };

const LOGO = "https://www.intentioninfoservice.com/logo.png";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ENTITIES[c]);
/** Trim, then escape for the HTML text and double-quoted attribute contexts the fields land in. */
export const v = (s: string) => esc(s.trim());

export function buildSignature(fields: SignatureFields): string {
  const name = v(fields.name), role = v(fields.role), phone = v(fields.phone), email = v(fields.email);
  const tel = phone.replace(/[^+\d]/g, "");
  const F = "font-family:Calibri,Arial,sans-serif;";
  const link = "color:#393185;text-decoration:none;";
  return `
<table cellpadding="0" cellspacing="0" border="0" style="${F}color:#1a2233;">
  <tr>
    <td width="150" style="width:150px;padding:0 14px 0 0;vertical-align:middle;">
      <a href="https://www.intentioninfoservice.com"><img src="${LOGO}" width="150" height="58" alt="Intention InfoService" style="display:block;border:0;"></a>
    </td>
    <td style="border-left:2px solid #00a0e3;padding:2px 0 2px 16px;vertical-align:middle;${F}">
      <div style="font-size:16px;font-weight:bold;color:#393185;line-height:20px;">${name}</div>
      <div style="font-size:13px;color:#5a6a7d;line-height:18px;">${role}${role ? " | " : ""}Intention InfoService</div>
      <div style="font-size:13px;line-height:18px;padding-top:6px;">
        ${phone ? `<a href="tel:${tel}" style="${link}">${phone}</a> | ` : ""}<a href="mailto:${email}" style="${link}">${email}</a>
      </div>
      <div style="font-size:13px;line-height:18px;">
        <a href="https://www.intentioninfoservice.com" style="${link}">www.intentioninfoservice.com</a> | <a href="https://www.linkedin.com/company/iinfoservice/" style="${link}">LinkedIn</a>
      </div>
    </td>
  </tr>
</table>
<table cellpadding="0" cellspacing="0" border="0" style="${F}">
  <tr>
    <td style="padding-top:12px;">
      <div style="border-top:1px solid #d6dfe8;padding-top:8px;max-width:560px;${F}font-size:10px;line-height:14px;color:#8a96a6;">
        Intention InfoService Private Limited | CIN: U74999MH2016PTC283628<br>
        <b>Confidentiality notice:</b> This email and any attachments are intended only for the named recipient and may contain confidential or privileged information. If you have received it in error, please notify the sender immediately and delete it; any review, copying, disclosure or use of its contents is not permitted.<br>
        <b>Disclaimer:</b> Views expressed are those of the sender unless stated to be those of Intention InfoService Private Limited. Nothing in this email creates a binding commitment unless confirmed in a signed agreement. Please scan attachments for viruses; no liability is accepted for any loss caused by this email.
      </div>
    </td>
  </tr>
</table>`.trim();
}
