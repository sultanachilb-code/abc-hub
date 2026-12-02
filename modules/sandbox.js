/* =====================================================================
   SANDBOX (Dec 2026) — the test copy of the hub (worker operations-hub-sandbox, wrangler.sandbox.jsonc)
   Set by the variable SANDBOX = "1" (never on the live hub). In the sandbox:
   • every email goes to ONE test inbox — the secret SANDBOX_MAIL_TO — with "[SANDBOX]" in the subject and the
     original To / Cc / Bcc listed at the top; with no SANDBOX_MAIL_TO set, nothing is sent;
   • pushes to phones and laptops are off (except the user's own sign-in approval), and no phone calls / SMS;
   • the report mailbox is not read and the Restroom emails are not sent (they belong to the live hub).
   docs/FEATURE-sandbox.md
   ===================================================================== */
export const isSandbox = env => !!env && String(env.SANDBOX || "") === "1";

const list = v => (Array.isArray(v) ? v : v ? [v] : []).map(x => String(x || "").trim()).filter(Boolean);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* the email as the sandbox sends it, or null when emails are blocked (no test inbox set) */
export function sandboxMail(env, m) {
  if (!isSandbox(env)) return m;
  const to = String(env.SANDBOX_MAIL_TO || "").trim();
  if (!to) return null;
  const was = [["To", list(m.to)], ["Cc", list(m.cc)], ["Bcc", list(m.bcc)]].filter(([, l]) => l.length);
  const note = `<div style="font-family:Calibri,Arial,sans-serif;font-size:13px;background:#FFF4E0;border:1px solid #F0B44C;border-radius:8px;padding:10px 12px;margin:0 0 14px;color:#6B4400">
    <b>SANDBOX test email</b> — in the live hub this would have gone to:<br>${was.map(([k, l]) => `<b>${k}:</b> ${esc(l.join(", "))}`).join("<br>") || "(no recipient)"}</div>`;
  return { ...m, to: [to], cc: [], bcc: [], replyTo: "", subject: `[SANDBOX] ${String(m.subject || "").replace(/^\[SANDBOX\]\s*/, "")}`, html: note + String(m.html || "") };
}
