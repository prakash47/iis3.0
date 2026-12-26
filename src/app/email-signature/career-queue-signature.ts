/**
 * Career Queue email signature markup. Same construction as the Intention InfoService one in
 * signature.ts (table layout and inline styles only - Gmail strips everything else), in the
 * Career Queue colours: brand navy #192249 and brand cyan #22a0da (the two tokens its own
 * site is built on).
 *
 * The literal URLs are deliberate: the logo has to be a public image URL (it is the file the
 * live Career Queue site already serves), and the links must always be the production ones.
 * If that logo ever moves on careerqueue.in, this constant has to follow it.
 *
 * Career Queue is a product of Intention InfoService Private Limited, not a separate company,
 * so the legal line names the company and its CIN. No street address, on purpose.
 *
 * Two differences from signature.ts are the founder's choice (2026-12-26), so do not "sync" them:
 * - The recruiter site comes before www, which only shows a countdown until the public launch.
 * - There is no disclaimer paragraph. "Nothing in this email creates a binding commitment" reads
 *   as taking back the free plan that these emails offer to employers.
 *
 * Do NOT re-indent the template or convert it to JSX: what is here is what goes out in email.
 */

import { v, type SignatureFields } from "./signature";

const LOGO = "https://www.careerqueue.in/brand/cq-logo-color.png";

export function buildCareerQueueSignature(fields: SignatureFields): string {
  const name = v(fields.name), role = v(fields.role), phone = v(fields.phone), email = v(fields.email);
  const tel = phone.replace(/[^+\d]/g, "");
  const F = "font-family:Calibri,Arial,sans-serif;";
  const link = "color:#192249;text-decoration:none;";
  return `
<table cellpadding="0" cellspacing="0" border="0" style="${F}color:#1a2233;">
  <tr>
    <td width="140" style="width:140px;padding:0 14px 0 0;vertical-align:middle;">
      <a href="https://www.careerqueue.in"><img src="${LOGO}" width="140" height="84" alt="Career Queue" style="display:block;border:0;"></a>
    </td>
    <td style="border-left:2px solid #22a0da;padding:2px 0 2px 16px;vertical-align:middle;${F}">
      <div style="font-size:16px;font-weight:bold;color:#192249;line-height:20px;">${name}</div>
      <div style="font-size:13px;color:#5a6a7d;line-height:18px;">${role}${role ? " | " : ""}Career Queue</div>
      <div style="font-size:13px;line-height:18px;padding-top:6px;">
        ${phone ? `<a href="tel:${tel}" style="${link}">${phone}</a> | ` : ""}<a href="mailto:${email}" style="${link}">${email}</a>
      </div>
      <div style="font-size:13px;line-height:18px;">
        <a href="https://recruit.careerqueue.in" style="${link}">recruit.careerqueue.in</a> | <a href="https://www.careerqueue.in" style="${link}">www.careerqueue.in</a> | <a href="https://www.linkedin.com/company/careerqueue/" style="${link}">LinkedIn</a>
      </div>
    </td>
  </tr>
</table>
<table cellpadding="0" cellspacing="0" border="0" style="${F}">
  <tr>
    <td style="padding-top:12px;">
      <div style="border-top:1px solid #d6dfe8;padding-top:8px;max-width:560px;${F}font-size:10px;line-height:14px;color:#8a96a6;">
        Career Queue is a product of Intention InfoService Private Limited | CIN: U74999MH2016PTC283628<br>
        <b>Confidentiality notice:</b> This email and any attachments are intended only for the named recipient and may contain confidential or privileged information. If you have received it in error, please notify the sender immediately and delete it; any review, copying, disclosure or use of its contents is not permitted.
      </div>
    </td>
  </tr>
</table>`.trim();
}
