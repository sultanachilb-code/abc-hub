# Sandbox — the test copy of the hub (Dec 2026)

A second hub for testing (IT, new features) that never touches the live hub or reaches real people.

| | Live hub | Sandbox |
|---|---|---|
| Worker | `operations-hub` | `operations-hub-sandbox` |
| Link | operations-hub.…workers.dev | operations-hub-sandbox.…workers.dev |
| Database | `hub-db` | `hub-db-sandbox` — a copy of the live data |
| Files (R2) | `abc-hub-files` | `abc-hub-files-sandbox` (starts empty: old uploads/photos are not copied) |
| Deployed from | branch `main` | branch `sandbox` (`.github/workflows/sandbox.yml`, `wrangler.sandbox.jsonc`) |

## Safety (modules/sandbox.js, variable `SANDBOX = "1"`)
- **Emails**: every email goes to ONE test inbox — Cloudflare secret `SANDBOX_MAIL_TO` on `operations-hub-sandbox` — with `[SANDBOX]` in the subject and the original To / Cc / Bcc listed at the top. With no `SANDBOX_MAIL_TO`, nothing is sent. Sending needs Outlook in the sandbox: secrets `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET` and the sandbox's `/api/ms/callback` added as a redirect URI on the Entra app; the Google relay is off.
- **Pushes** to phones / laptops are off (except the user's own sign-in approval); **phone calls** (Twilio) are off.
- **Not run in the sandbox**: the report mailbox import (it belongs to the live mailbox) and the Restroom email queue (live Restroom database).
- The data copy drops push subscriptions, 2-step keys, passkeys, trusted devices, Outlook connections, the Outlook queue and paired gate / cleaning devices — people sign in with their usual password and set up 2-step again in the sandbox.
- Incidents and Restroom data are read from the live systems; opening Snaglist / Incidents / Restroom from the sandbox opens the live systems.
- Every page shows an orange "SANDBOX · test copy" ribbon.

## Using it
- **Change the sandbox**: push to branch `sandbox` (e.g. merge main into it, or a feature branch to try).
- **Fresh copy of the live data**: GitHub → Actions → "Deploy sandbox hub" → Run workflow → tick "Copy the live data again".
- Links inside emails still point to the live hub (`HUB_URL`).
