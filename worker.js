import { GLA } from "./data/gla-data.js";
import { isSandbox, sandboxMail } from "./modules/sandbox.js";   // test copy of the hub (Dec 2026) — docs/FEATURE-sandbox.md
import { layoutsSchema, layoutsRoute, layoutsImage } from "./modules/layouts.js";   // Mall Layouts feature — see docs/FEATURE-layouts.md
import { propertySchema, propertyRoute } from "./modules/property.js";   // Property Details feature — see docs/FEATURE-property-details.md
import { remindersSchema, remindersRoute, remindersRun, reminderDone } from "./modules/reminders.js";   // Reminders feature — see docs/FEATURE-reminders.md
import { formsSchema, formsRoute } from "./modules/forms.js";   // Operations Forms feature — see docs/FEATURE-forms.md
import { emergencySchema, emergencyRoute, emergencyRun, emergencyDeps } from "./modules/emergency.js";   // Emergency Alert feature — see docs/FEATURE-emergency.md
export { EmergencyPager } from "./modules/emergency.js";
import { phoneSchema, phoneRoute, phoneDeps, extEnsure, extSet } from "./modules/phone.js";   // Hub Phone — see docs/FEATURE-hub-phone.md
export { PhoneHub } from "./modules/phone.js";
import { chatSchema, chatRoute, chatDeps, chatSync, chatRun, chatPostTeam } from "./modules/chat.js";
import { cleanSchema, cleanRoute, cleanPublic, cleanGate, cleanDay, cleanRun, clMode } from "./modules/cleaners.js";   // Cleaner Access (the Cleaner QR system in the hub) — docs/FEATURE-cleaner-access.md
import { ffSchema, ffRoute, ffPublic, ffRun } from "./modules/footfall.js";   // Footfall: Liban Park daily car counts per flagship — docs/FEATURE-footfall.md
import { posCfg, posCfgNow, posAdmin, toolOverride, toolOverrides, posPersonTool, posKeyOf as posKeyOfU, posSiteOf as posSiteOfU, autoRecipients, incAdmin, incServer, AUTO_MAILS } from "./modules/positions.js";   // Positions & landing pages + Incident Report settings — docs/FEATURE-positions.md
import { ssoSchema, SSO_APPS, sysAccess, sysSummary, cleanSys, ssoServer, ssoEnd, extAllowed, ssoPolicy, ssoPolicySet, SNAG_ROLES, INC_ROLES, INC_POSITIONS } from "./modules/hubsso.js";   // One hub account for every system — docs/FEATURE-hub-sign-in.md
import { rrMailRun } from "./modules/rrmail.js";   // Restroom Inspection emails through Outlook   // Hub Chat — see docs/FEATURE-hub-chat.md
import { budgetSchema, budgetRoute } from "./modules/budget.js";
import { accuracyRoute } from "./modules/accuracy.js";   // Data Accuracy Score feature — see docs/FEATURE-accuracy.md
import { performanceRoute } from "./modules/performance.js";   // Performance routes
import { tenantsSchema, tenantsRoute, repeatCheck, announcementsOn } from "./modules/tenants.js";
import { directorySchema, directoryRoute, directoryPublic } from "./modules/directory.js";
import { worksSchema, worksInbox, worksFile, worksRoute } from "./modules/works.js";   // Tenant Works Forms feature — see docs/FEATURE-tenant-works.md   // Tenants Directory feature — see docs/FEATURE-directory.md
import { profileSchema, profileRoute, coversAdmin } from "./modules/profile.js";
import { twofaSchema, twofaOn, twofaGate, twofaPublic, twofaRoute, twofaAdmin, twofaClean, requiredRoles } from "./modules/twofa.js";   // Two-step login feature — see docs/FEATURE-two-step.md   // Profile feature — see docs/FEATURE-profile.md
import { leadershipRoute, siteOverview } from "./modules/leadership.js";   // Leadership dashboards feature — see docs/FEATURE-leadership.md
import { automationSchema, automationRun, backupData, eodEmailHtml } from "./modules/automation.js";   // Automation feature (EOD email, daily snapshot, weekly backup) — see docs/FEATURE-automation.md   // Tenant Management feature — see docs/FEATURE-tenant-management.md
import { calendarSchema, calendarRoute, calendarRun, calendarDayEvents, CAL_KINDS, DOC_TYPES } from "./modules/calendar.js";   // Operations Calendar feature — see docs/FEATURE-calendar.md
import { historySchema, makeAudit, historyClean, historyList, historyOf } from "./modules/history.js";   // Change history feature — see docs/FEATURE-history.md
import { evacSchema, evacRoute } from "./modules/evac.js";   // Tenant Evacuation Plan feature — see docs/FEATURE-evacuation.md
import { projectsSchema, projectsRoute, projectsRun } from "./modules/projects.js";   // Projects feature — see docs/FEATURE-projects.md
import { addinSchema, addinPair, addinUser, addinAllowed, addinRoute, addinIssue } from "./modules/addin.js";   // Outlook add-in feature — see docs/FEATURE-outlook-addin.md
import { mailInbox } from "./modules/inbox.js";   // Email inbox: MOM, calendar and contracts report by email — see docs/FEATURE-email-inbox.md
import { contractsSchema, contractsRoute, contractsRun } from "./modules/contracts.js";
import { portalSchema, portalRoute, lkAlertRun, setMkHandover } from "./modules/portal.js";   // Tenant portal follow-up — see docs/FEATURE-portal-followup.md
import { t360Route } from "./modules/tenant360.js";   // Tenant 360 — see docs/FEATURE-tenant-360.md
import { findRoute } from "./modules/find.js";   // Hub search across content — see docs/FEATURE-hub-search.md
import { malfunctionsSchema, malfunctionsRoute } from "./modules/malfunctions.js";   // Malfunction Records — see docs/FEATURE-malfunctions.md
import { cleaningSchema, cleaningRoute } from "./modules/cleaning.js";   // Cleaning headcount control — see docs/FEATURE-cleaning-control.md
import { ccSchema, ccHubRoute, ccHandover, ccDay } from "./modules/cleanctl.js";   // Cleaning Control: schedule, cleaner app, before/after photos — see docs/FEATURE-cleaning-app.md
import { trainingSchema, trainingRoute, trainingStatus } from "./modules/training.js";
import { guideSchema, guideRoute, guideFile } from "./modules/guide.js";   // Hub Guidebooks — see docs/FEATURE-guide.md   // Training tracker — see docs/FEATURE-training.md
import { digestSchema, digestFor, digestHtml, digestRun } from "./modules/digest.js";
import { snagReport, snagReportRun } from "./modules/snagreport.js";   // Snaglist consolidated report — see docs/FEATURE-snaglist-report.md   // Weekly digest per person — see docs/FEATURE-weekly-digest.md
import { storageStatus, storageRun, d1Traffic, d1Top, gql } from "./modules/storage.js";   // Cloudflare storage (R2 / D1) meter for the admin — see docs/FEATURE-storage-meter.md   // Contracts near ending — see docs/FEATURE-email-inbox.md
import { schedMailRoute, schedCcAdmin, schedMailRun } from "./modules/schedmail.js";   // Weekly schedule email — see docs/FEATURE-schedule-email.md
import { todayRoute } from "./modules/today.js";   // Day to Day Operations timeline — see docs/FEATURE-day-to-day.md
import { packRoute } from "./modules/pack.js";   // Monthly operations pack feature — see docs/FEATURE-ops-pack.md
import { contractorsSchema, contractorsRoute, contractorsRun, dayList as conDayList, conImportRows } from "./modules/contractors.js";
import { siteOf as ptSiteOf } from "./modules/portal.js";
import { gateSchema, gateRoute, gateDay, gatePublic } from "./modules/gate.js";   // Loading Gate QR scanner — see docs/FEATURE-gate.md
import { quickPassSchema, qpRoute, qpPublic, qpDay } from "./modules/quickpass.js";   // Quick Access Pass — see docs/FEATURE-quick-pass.md
import { aiRoute, aiSchema, embedTexts } from "./modules/ai.js";
import { extFacts } from "./modules/extdb.js";
import { crmSchema, crmRoute } from "./modules/crm.js";
import { inductionSchema, inductionRoute, inductionCover } from "./modules/induction.js";
import { readSheet } from "./modules/sheetread.js";   // Excel / CSV reader (Preventive Maintenance setup)
import { pmSchema, pmRoute, pmPublic, pmRun } from "./modules/pm.js";
import { qcIngest, qcRoute, qcRun } from "./modules/qc.js";   // QC Snaglists from ABC Audit (Nov 2026)
import { tlSchema, tlRoute } from "./modules/tlist.js";   // Tenant List (YES / NO per tenant, SKU from the CRM sheet) — docs/FEATURE-tenant-list.md
import { mkSchema, mkRoute, mkPublic, mkRun, extCfg, mailPreview, EMAIL_STYLES } from "./modules/mkt.js";
import { memoSchema, memoRoute, memoPublic, memoRun } from "./modules/memo.js";   // Memo — docs/FEATURE-memo.md
import { mbSchema, mbRoute, mbRun } from "./modules/mailbox.js";   // Report mailbox (Outlook, read only) — docs/FEATURE-report-mailbox.md
import { admSchema, admRoute, admRun, logSignin, lockedMsg, passwordFailed, passwordOk, touchSeen, toolsCfg, toolsCfgNow, VIEWAS_MIN, ADMIN_UNLOCK_H } from "./modules/admincc.js";   // Admin Control Center — docs/FEATURE-admin-cc.md   // Marketing Participation (activation memos + Yes/No answers) — docs/FEATURE-mkt.md   // Preventive Maintenance (tenant certificates) — docs/FEATURE-pm.md
import { keyboxSchema, keyboxRoute, keyboxRun } from "./modules/keybox.js";   // Key Box: vacant units' keys — docs/FEATURE-keybox.md
import { followupSchema, followupRoute, followupRun } from "./modules/followups.js";   // Follow-ups: personal flags from the Outlook add-in — docs/FEATURE-followups.md
import { mailCtlSchema, mailCtlRoute, mailGate, mailLog } from "./modules/mailctl.js";   // Email Control — docs/FEATURE-email-control.md
import { outlookSchema, outlookSend, outlookRun, outlookCallback, outlookRoute, outlookAdmin, outlookAddinStart, outlookBulk } from "./modules/outlook.js";   // Outlook sending (Microsoft Graph, each user's own mailbox) — docs/FEATURE-outlook-send.md   // Operations Induction deck per flagship
import { roleBriefRoute } from "./modules/rolebrief.js";
import { lpAdmin, hasLanding, homeAdmin, homeFor } from "./modules/landing.js";
import { roSchema, roRoute, roRun } from "./modules/rollout.js";   // Hub Training & Rollout — docs/FEATURE-rollout.md
import { rpSchema, rpRoute, rpRun } from "./modules/reports.js";   // Report builder — docs/FEATURE-reports.md   // Landing pages by position (Admin Control → Landing pages) — docs/FEATURE-landing-pages.md   // Brief by role: Manager action brief · Advisor / Director / CDSO KPI brief — see docs/FEATURE-brief-by-role.md   // CRM handhelds sheet (Operations Tools) — see docs/FEATURE-crm.md   // ABCON: read-only summaries from Snaglist, Incidents, Restroom and Audit databases
import { polSchema, polRoute, polSearch, polEmbedPending } from "./modules/policies.js";   // Policies & Procedures library (ABCON reads it) — see docs/FEATURE-policies.md   // Hub Assistant on Workers AI — see docs/FEATURE-ai.md
import { hotspots } from "./modules/hotspots.js";   // Hotspot map — see docs/FEATURE-hotspots.md
import { seasonsFor, seasonsAdmin } from "./modules/seasons.js";   // Seasonal decorations (admin) — see docs/FEATURE-seasons.md
import { momentFor, momentsAdmin } from "./modules/moments.js";   // Message of the moment — see docs/FEATURE-moments.md
import { patrolSchema, patrolRoute, patrolPublic, patrolRun, patrolDay } from "./modules/patrol.js";   // Security Patrol — see docs/FEATURE-security-patrol.md
import { execSchema, execRoute } from "./modules/exec.js";   // Executive Report feature — see docs/FEATURE-exec-report.md   // Budget (CAPEX / OPEX) feature — see docs/FEATURE-budget.md   // Emergency Alert feature: the 10-second pager (Durable Object)
/* =====================================================================
   ABC Property Hub — backend (Cloudflare Worker + D1)
   Handles: hub accounts & roles, announcements, the daily brief,
   live tile badges, and single sign-in into connected systems.
   Static files (index.html, apps.js, icons…) are served as assets.
   ===================================================================== */

const audit = makeAudit(() => new Date().toISOString());   // Change history feature
phoneDeps({ sendPush: (...a) => sendPush(...a) });
chatDeps({ sendPush: (...a) => sendPush(...a) });   // Hub Chat: a push for every message   // Hub Phone: push for incoming and missed calls
emergencyDeps({ raiseEvent: (...a) => raiseEvent(...a), sendPush: (...a) => sendPush(...a), now: () => new Date().toISOString(), siteName: s => siteName(s) });   // Emergency Alert feature

const SITES = {
  VRM: "Verdun Mall",
  ACM: "Achrafieh Mall",
  DBS: "Dbayeh Department Store",
  ACS: "Achrafieh Department Store",
  VRS: "Verdun Department Store"
};
/* ---------- account hierarchy ----------
   Per flagship : MANAGER    = flagship management (Mall Manager / Senior Mall Manager, Operations Manager / Deputy) — everything at their flagship
                  SUPERVISOR = operations team (Mall Officer, Mall Supervisor, Senior Mall Supervisor)
                  SECURITY   = security
   Across flagships : ADVISOR  = Property Advisor — every flagship, full access
                      DIRECTOR = Mall Director — the flagships ticked for them, full access
                      CDSO     = Chief Department Store Operations Officer — the flagships ticked for her, full access
   ADMIN runs the hub (Hub administration) and sees everything. */
const ROLES = {
  ADMIN: "Admin",
  ADVISOR: "Property Advisor",
  DIRECTOR: "Mall Director",
  CDSO: "Chief Department Store Operations Officer",
  MANAGER: "Flagship Management",
  SUPERVISOR: "Operations Team",
  SECURITY: "Security",
  TECHNICAL: "Technical",   // Nov 2026: Technical Manager (mall + its DS, like security) · Head of Technical (every flagship)
  EXTERNAL: "External account"   // outside operations: sees and opens only the systems given to them (Oct 2026)
};
const FULL_ROLES = ["ADMIN", "ADVISOR", "DIRECTOR", "CDSO", "MANAGER"];   // full access at the flagships they can reach
const MULTI_ROLES = ["DIRECTOR", "CDSO"];                                 // flagships chosen with check boxes
const ALL_SITE_ROLES = ["ADMIN", "ADVISOR"];                              // every flagship
/* Operations team positions, highest first. They decide who appears on the schedule and in what order. */
const POSITIONS = {
  SMS: { label: "Senior Mall Supervisor", rank: 1 },
  MS:  { label: "Mall Supervisor", rank: 2 },
  MO:  { label: "Mall Officer", rank: 3 },
  WH:  { label: "Warehouse", rank: 4, viewOnly: true }   // linked to a flagship, sees its data, not on the schedule, changes nothing
};
const isWarehouse = u => !!u && u.role === "SUPERVISOR" && u.position === "WH";
/* Flagship management titles. Each flagship has one person per slot. */
const TITLES = {
  SMM: { label: "Senior Mall Manager", slot: "MM", rank: -4 },
  MM:  { label: "Mall Manager", slot: "MM", rank: -3 },
  OM:  { label: "Operations Manager", slot: "OM", rank: -2 },
  DOM: { label: "Deputy Operations Manager", slot: "OM", rank: -1 }
};
const SLOTS = { MM: "Mall Manager / Senior Mall Manager", OM: "Operations Manager / Deputy Operations Manager" };
/* Nov 2026: the Security Manager of a mall is also responsible for security at the department store of the same site.
   Verdun Mall → Verdun DS · Achrafieh Mall → Achrafieh DS. Dbayeh DS has its own Security Manager. */
const SEC_COVER = { VRM: ["VRS"], ACM: ["ACS"] };
const SEC_POSITIONS = { SM: { label: "Security Manager" }, HOS: { label: "Head of Security" }, SV: { label: "Site Visit Officer" } };   // Nov 2026: Site Visit Officer — one person, every flagship   // Nov 2026: Security Manager (one flagship) · Head of Security (every flagship)   // Security role: the Head of Security sees every flagship
const TECH_POSITIONS = { TM: { label: "Technical Manager" }, HOT: { label: "Head of Technical" } };   // Nov 2026: same coverage as security (SEC_COVER)
/* Dec 2026: the department stores (Dbayeh, Achrafieh, Verdun DS) call the operations team by store titles —
   same position, same rights, only the name shown: Senior Mall Supervisor → Floor Manager, Mall Supervisor → Deputy Floor Manager */
const DS_SITES = ["DBS", "ACS", "VRS"], DS_TITLES = { SMS: "Floor Manager", MS: "Deputy Floor Manager" };
const posLabel = (p, site) => (site && DS_SITES.includes(site) && DS_TITLES[p]) || (POSITIONS[p] || TITLES[p] || SEC_POSITIONS[p] || TECH_POSITIONS[p] || {}).label || "";
/* Which flagships an account can open */
function sitesOf(u) {
  if (!u) return [];
  if (ALL_SITE_ROLES.includes(u.role)) return Object.keys(SITES);
  if (MULTI_ROLES.includes(u.role)) {
    const list = String(u.sites || "").split(",").filter(c => SITES[c]);
    return list.length ? list : (SITES[u.site_code] ? [u.site_code] : []);
  }
  if (u.role === "SECURITY" && (u.position === "HOS" || u.position === "SV")) return Object.keys(SITES);
  if (u.role === "TECHNICAL" && u.position === "HOT") return Object.keys(SITES);
  if (u.role === "TECHNICAL" && SEC_COVER[u.site_code]) return [u.site_code, ...SEC_COVER[u.site_code]].filter(c => SITES[c]);   // Technical Manager: the mall + its department store
  if (u.role === "SECURITY" && u.position === "SM" && SEC_COVER[u.site_code]) return [u.site_code, ...SEC_COVER[u.site_code]].filter(c => SITES[c]);   // the mall's Security Manager also covers its department store   // Head of Security, Site Visit Officer: every flagship   // Head of Security: every flagship (Oct 2026)
  return SITES[u.site_code] ? [u.site_code] : [];
}
const canSite = (u, site) => sitesOf(u).includes(site);
const isFull = u => FULL_ROLES.includes(u.role);
const sitesMap = u => Object.fromEntries(sitesOf(u).map(c => [c, SITES[c]]));
const SESSION_HOURS = 12;
const ROUNDS = 100000;
const SSO_SECONDS = 60;
const BRIEF_CACHE_MS = 90 * 1000;

/* Systems connected to the hub. The key must match the system's id in apps.js.
   stats: path that returns badge + brief figures   ({site} is filled in)
   sso:   path that signs the person in              ({token} is filled in)
   binding: systems on THIS Cloudflare account must be reached through a
   Service Binding (declared in wrangler.jsonc) — Cloudflare blocks direct
   workers.dev → workers.dev calls between Workers on the same account. */
const CONNECTORS = {
  snaglist: {
    base: "https://abc-snaglist.sultanalachi-work.workers.dev",
    stats: "/api?hubstats=1&site={site}",
    notify: "/api?hubnotify=1&site={site}&since={since}",
    day: "/api?hubsv=1&site={site}&date={date}",
    sso: "/api?sso={token}"
  },
  incidents: {
    base: "https://abc-incident-system.sultanachi-lb-61f.workers.dev",
    binding: "INCIDENTS",
    stats: "/api/hubstats?site={site}",
    notify: "/api/hubnotify?site={site}&since={since}",
    day: "/api/hubday?site={site}&date={date}",
    sso: "/api/sso?token={token}"
  },
  restroom: {
    base: "https://abc-restroom-report.sultanachi-lb-61f.workers.dev",
    binding: "RESTROOM",
    stats: "/api/hubstats?site={site}",
    notify: "/api/hubnotify?site={site}&since={since}",
    day: "/api/hubday?site={site}&date={date}",
    sso: "/api/sso?token={token}", probe: true   // automatic sign-in once connectors/hub-sso-connector.js is added to that system
  },
  /* "cleaner-qr" is now inside the hub (tools/cleaners.html) — no connector; Footfall Hub removed 2 Nov 2026 */
};
/* SSO probe: a system answers /api/sso?probe=1 with {"ok":true,"sso":true} once its connector is in place —
   until then the tile simply opens the system's own sign-in page. Cached 10 minutes. */
const ssoProbeCache = new Map();
async function ssoReady(env, id, c) {
  if (!c.probe) return true;
  const hit = ssoProbeCache.get(id);
  if (hit && Date.now() - hit.at < 600e3) return hit.ok;
  let okk = false;
  try {
    const target = c.base + "/api/sso?probe=1";
    const r = c.binding && env[c.binding] ? await env[c.binding].fetch(target) : await fetch(target);
    const j = await r.json().catch(() => null);
    okk = !!(r.ok && j && j.ok && j.sso);
  } catch {}
  ssoProbeCache.set(id, { at: Date.now(), ok: okk });
  return okk;
}

/* Systems the hub checks for the health dots (id = apps.js id).
   internal: true → on the office network, which the cloud cannot reach,
   so the hub reports "unknown" (grey) instead of a false "down". */
const HEALTH = {
  snaglist:       { name: "Snaglist Manager", url: "https://abc-snaglist.sultanalachi-work.workers.dev/api?health=1" },
  restroom:       { name: "Restroom Inspection Dashboard", url: "https://abc-restroom-report.sultanachi-lb-61f.workers.dev/", binding: "RESTROOM" },
  incidents:      { name: "Incident Report System", url: "https://abc-incident-system.sultanachi-lb-61f.workers.dev/", binding: "INCIDENTS" },
  "cleaner-qr":   { name: "Cleaner QR Access", url: "https://abcv-admin-access.sultanachi-lb-61f.workers.dev/", binding: "CLEANER" },
  "abc-connect":  { name: "ABC Connect", url: "https://abclebanon.my.site.com/abcemployee/s/" },
  successfactors: { name: "SAP SuccessFactors", url: "https://performancemanager8.successfactors.com/login" },
  jde:            { name: "JD Edwards", internal: true },
  archibus:       { name: "Archibus", internal: true }
};
const HEALTH_CACHE_MS = 60 * 1000;

/* Notifications & push */
const NOTIFY_DAYS = 7;
const NOTIFY_CACHE_MS = 60 * 1000;
const VAPID_SUBJECT = "mailto:salaachi@abc.com.lb";
/* Who may receive each system's events, by position — the same list as ACCESS in apps.js
   (systems not listed go to everyone; Admins always receive everything). */
const APP_ACCESS = {
  schedule: ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "SEC", "SECM", "HOS", "LEAD"],   // Dec 2026: security keeps the CCTV team roster here
  mom: ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "LEAD"],
  handover: ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "LEAD"],
  contractors: ["OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],
  gate: ["OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],
  "contractor-access": ["OM", "SMS", "MS", "MO", "SEC","SECM", "HOS", "LEAD"],
  "schedule-calendar": ["MM", "OM", "SMS", "MS", "MO", "WH", "LEAD"],
  "projects-budget": ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  quickpass: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  patrol: ["MM", "OM", "SMS", "MS", "MO", "SEC","SECM", "HOS", "LEAD"],   // push only: "Quick Pass to approve" goes to the operations team (anyone can open the tile and ask)
  leadership: ["LEAD"],
  perf: ["MM", "OM", "SMS", "LEAD"],   // Performance Dashboard
  tdash: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],   // Tenant Dashboard (Nov 2026): Portal Dashboard + Tenant Sales & Score Card + Tenant 360 + Tenant Compliance
  eod: ["MM",  "OM"],
  forms: ["MM",  "OM",  "SMS",  "MS",  "MO"],
  emergency: ["MM",  "OM",  "SMS",  "MS",  "MO", "SECM", "HOS"],
  reminders: ["MM",  "OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],   // each title has its own reminder list (modules/reminders.js)
  calendar: ["MM",  "OM",  "SMS",  "MS",  "MO"],
  tenants: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  feedback: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  compliance: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  fitout: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  contracts: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  portal: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  tenant360: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  tpdb: ["MM", "OM", "LEAD"],   // Tenant Portal Database
  malfunctions: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  cleaning: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  cleanctl: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],   // Cleaning Control (Upcoming - Testing)
  beforeafter: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],   // Before / After (Upcoming - Testing)
  crm: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],   // CRM handhelds (Operations Tools)
  induction: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],   // Operations Induction deck
  sales: ["MM", "OM", "LEAD"],
  training: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  works: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  directory: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  gla: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  property: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  layouts: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  exec: ["MM",  "OM",  "LEAD"],
  accuracy: ["MM",  "OM"],
  projects: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],
  "keybox-late": ["MM", "OM", "SMS", "MS", "MO"],
  "pm-ops": ["MM", "OM", "SMS", "MS", "MO"],
  "mkt-ops": ["MM", "OM", "SMS", "MS", "MO"],   // Marketing Participation: end-of-reply summaries → operations team   // Preventive Maintenance: launches, extensions to approve, breaches → operations team   // Key Box: late-key alerts go to the operations team only
  budget: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  snaglist: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  snagreport: ["MM", "OM", "SMS", "LEAD"],
  restroom: ["MM",  "OM",  "LEAD"],
  evacuation: ["MM",  "OM",  "SMS",  "MS",  "MO"],
  incidents: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD", "SECM", "HOS"],
  "cleaner-qr": ["MM",  "OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS",  "LEAD"],
  footfall: ["MM", "OM", "SMS", "MS", "MO", "LEAD"],   // Footfall: operations team + Directors
  "ff-ops": ["MM", "OM", "SMS", "MS", "MO"],   // Footfall: "day missing" notices → operations team
  "abc-connect": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "tenant-connect": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  jde: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  archibus: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "pm-portal": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  successfactors: ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "sign-in-help": [],
  pack: ["MM",  "OM",  "LEAD"],
  downloads: ["MM",  "OM",  "SMS",  "MS",  "MO"],
  policies: ["MM", "OM", "SMS", "MS", "MO", "WH", "SEC","SECM", "HOS", "LEAD"],
  "form-am": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "form-pm": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "form-dbank": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "form-open": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "form-close": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
  "qc-snag": ["MM", "OM", "SMS", "MS", "MO", "LEAD", "TECM", "HOT"]   // QC Snaglists from ABC Audit (Nov 2026) — each department sees its own packs
};
const accessKey = u => ["ADVISOR", "DIRECTOR", "CDSO"].includes(u.role) ? "LEAD"
  : u.role === "MANAGER" ? (["OM", "DOM"].includes(u.position) ? "OM" : "MM")
  : u.role === "SUPERVISOR" ? (["SMS", "MS", "MO", "WH"].includes(u.position) ? u.position : "MO")
  : u.role === "SECURITY" ? (u.position === "SM" ? "SECM" : u.position === "HOS" ? "HOS" : "SEC")
  : u.role === "TECHNICAL" ? (u.position === "HOT" ? "HOT" : "TECM") : u.role;

/* Hub Training & Rollout */
const RO_DEPS = { posKey: u => accessKey(u), posName: u => posLabel(u.position, u.site_code) || ROLES[u.role] || u.role, siteName: s => siteName(s), today: () => beirutToday() };
/* Morning email */
const MB_DEPS = { get SITES() { return SITES; }, canSite: (...a) => canSite(...a), isFull: (...a) => isFull(...a), now: () => nowIso(), today: () => beirutToday(),
  raiseEvent: (...a) => raiseEvent(...a), audit: (...a) => audit(...a), notifyAdmins: (...a) => notifyAdmins(...a),
  hoReport: (...a) => hoReportImport(...a), isHoReport: rows => !!hoReadRows(rows, true) };   // Report mailbox (+ Handover Report → Shift Handover, Nov 2026)
const HUB_URL = "https://operations-hub.sultanachi-lb-61f.workers.dev";
const beirutHM = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()).replace(/^24/, "00");
const MAIL_HOUR = 8;   // Beirut time
/* Weekly digest per person (modules/digest.js) */
const DIGEST_DEPS = { today: () => beirutToday(), sitesOf: u => sitesOf(u), staff: (env, s) => siteStaff(env, s), posKey: u => accessKey(u), isFull: u => isFull(u), siteName: s => siteName(s), relay: (env, m) => relay(env, m), hubUrl: HUB_URL };
const SYSTEM_NAMES = { snaglist: "Snaglist Manager", incidents: "Incident Report System", restroom: "Restroom Inspections" };

/* ---------- helpers ---------- */
const enc = new TextEncoder();
const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
});
const fail = (message, status = 400, extra) => Object.assign(new Error(message), { status, extra });
function b64url(bytes) {
  let s = ""; const a = new Uint8Array(bytes);
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64url(str) {
  const s = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}
async function derive(password, salt, rounds) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: rounds, hash: "SHA-256" }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const randomId = (n = 16) => b64url(crypto.getRandomValues(new Uint8Array(n)));
const nowIso = () => new Date().toISOString();
/* Beirut wall-clock "YYYY-MM-DDTHH:MM" — announcements are entered in local time */
const nowLocal = () => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Beirut", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false
}).format(new Date()).replace(" ", "T");
const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

/* ---------- schema (created automatically on first request) ---------- */
let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS users (
      email TEXT PRIMARY KEY, full_name TEXT NOT NULL, role TEXT NOT NULL, site_code TEXT,
      salt TEXT NOT NULL, hash TEXT NOT NULL, iterations INTEGER NOT NULL,
      must_change INTEGER NOT NULL DEFAULT 1, active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT, last_login_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT, message TEXT NOT NULL, level TEXT NOT NULL DEFAULT 'info',
      site TEXT NOT NULL DEFAULT 'ALL', starts_at TEXT NOT NULL DEFAULT '', ends_at TEXT NOT NULL DEFAULT '',
      created_by TEXT, created_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS control_sheet (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'Systems',
      live_url TEXT NOT NULL DEFAULT '', github_url TEXT NOT NULL DEFAULT '', cloudflare_url TEXT NOT NULL DEFAULT '',
      app_id TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', sort INTEGER NOT NULL DEFAULT 0)`)
  ]);
  await seedControlSheet(env);
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS push_subs (
      endpoint TEXT PRIMARY KEY, email TEXT NOT NULL, p256dh TEXT NOT NULL, auth TEXT NOT NULL,
      level TEXT NOT NULL DEFAULT 'important', device TEXT, created_at TEXT, last_ok_at TEXT)`).run();
  const cols = await env.DB.prepare("PRAGMA table_info(users)").all();
  const has = n => (cols.results || []).some(c => c.name === n);
  if (!has("morning_email")) await env.DB.prepare("ALTER TABLE users ADD COLUMN morning_email INTEGER NOT NULL DEFAULT 1").run();
  if (!has("notif_read_at")) await env.DB.prepare("ALTER TABLE users ADD COLUMN notif_read_at TEXT NOT NULL DEFAULT ''").run();
  if (!has("position")) await env.DB.prepare("ALTER TABLE users ADD COLUMN position TEXT NOT NULL DEFAULT ''").run();
  if (!has("sites")) await env.DB.prepare("ALTER TABLE users ADD COLUMN sites TEXT NOT NULL DEFAULT ''").run();   // Mall Director / CDSO flagships
  await layoutsSchema(env);   // Mall Layouts feature
  await propertySchema(env);  // Property Details feature
  await remindersSchema(env); // Reminders feature
  await formsSchema(env);     // Operations Forms feature
  await emergencySchema(env); // Emergency Alert feature
  await phoneSchema(env);     // Hub Phone (adds users.ext)
  await chatSchema(env);      // Hub Chat
  await budgetSchema(env);    // Budget (CAPEX / OPEX) feature
  await execSchema(env);      // Executive Report feature
  await tenantsSchema(env);   // Tenant Management feature
  await directorySchema(env);   // Tenants Directory feature
  await worksSchema(env);   // Tenant Works Forms feature
  await calendarSchema(env);   // Operations Calendar feature
  await historySchema(env);   // Change history feature
  await evacSchema(env);   // Tenant Evacuation Plan feature
  await contractorsSchema(env);   // Contractors feature
  await gateSchema(env);   // Loading Gate feature (after Contractors: adds sf_id to contractor_visits)
  await quickPassSchema(env);   // Quick Access Pass
  await patrolSchema(env);   // Security Patrol
  await projectsSchema(env);   // Projects feature
  await addinSchema(env);   // Outlook add-in feature
  await contractsSchema(env);   // Contracts near ending
  await portalSchema(env);   // Tenant portal follow-up
  await malfunctionsSchema(env);   // Malfunction Records
  await cleaningSchema(env);   // Cleaning headcount control
  await ccSchema(env);   // Cleaning Control (cleaner app)
  await polSchema(env);   // Policies & Procedures library
  await aiSchema(env);   // ABCON: taught facts, feedback, chat history
  await crmSchema(env);   // CRM handhelds sheet
  await inductionSchema(env);   // Operations Induction
  await outlookSchema(env);   // Outlook sending
  await followupSchema(env);   // Follow-ups
  await keyboxSchema(env);   // Key Box
  await pmSchema(env);   // Preventive Maintenance
  await mkSchema(env);   // Marketing Participation
  await memoSchema(env);   // Memo
  await mailCtlSchema(env);   // Email Control
  await tlSchema(env);   // Tenant List
  await admSchema(env);   // Admin Control Center
  await mbSchema(env);   // Report mailbox
  /* D1 reads (Oct 2026): indexes for the tables read on every check — without them each query read the whole table.
     Created once (meta idx:v1): checking them again on every start also counts as reads. */
  const idx = await env.DB.prepare("SELECT v FROM meta WHERE k = 'idx:v1'").first().catch(() => null);
  if (!idx) await env.DB.batch([
    "CREATE INDEX IF NOT EXISTS hub_events_at ON hub_events (at)", "CREATE INDEX IF NOT EXISTS hub_events_site_at ON hub_events (site, at)",
    "CREATE INDEX IF NOT EXISTS sched_cells_site_day ON sched_cells (site, day)", "CREATE INDEX IF NOT EXISTS handovers_site_day ON handovers (site, day)",
    "CREATE INDEX IF NOT EXISTS mom_actions_meeting ON mom_actions (meeting_id)", "CREATE INDEX IF NOT EXISTS mom_actions_site ON mom_actions (site, status)",
    "CREATE INDEX IF NOT EXISTS contractors_ins ON contractors (ins_expiry)",
    "INSERT OR REPLACE INTO meta (k, v) VALUES ('idx:v1', '1')"
  ].map(q => env.DB.prepare(q))).catch(e => console.error("indexes", e && e.message));
  await trainingSchema(env);   // Training tracker
  await guideSchema(env);   // Hub Guidebooks
  await digestSchema(env);   // Weekly digest per person
  await profileSchema(env);     // Profile feature
  await twofaSchema(env);       // Two-step login feature
  await ssoSchema(env);         // One hub account for every system
  await cleanSchema(env);       // Cleaner Access
  await ffSchema(env);          // Footfall
  await rpSchema(env);          // Report builder
  await roSchema(env);          // Hub Training & Rollout
  await automationSchema(env); // Automation feature
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS hub_events (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL,
      site TEXT NOT NULL DEFAULT '', app TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '',
      tone TEXT NOT NULL DEFAULT 'info', email TEXT NOT NULL DEFAULT '')`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS usage_log (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL,
      email TEXT NOT NULL, site TEXT NOT NULL DEFAULT '', role TEXT NOT NULL DEFAULT '', app TEXT NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sched_cells (site TEXT NOT NULL, day TEXT NOT NULL, email TEXT NOT NULL,
      val TEXT NOT NULL, updated_by TEXT, updated_at TEXT, PRIMARY KEY (site, day, email))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sched_notes (site TEXT NOT NULL, day TEXT NOT NULL, note TEXT NOT NULL, PRIMARY KEY (site, day))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS mom_meetings (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL,
      title TEXT NOT NULL, meet_date TEXT NOT NULL, week_no TEXT NOT NULL DEFAULT '', location TEXT NOT NULL DEFAULT '',
      next_date TEXT NOT NULL DEFAULT '', last_date TEXT NOT NULL DEFAULT '', participants TEXT NOT NULL DEFAULT '[]',
      points TEXT NOT NULL DEFAULT '[]', prepared_by TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft',
      created_by TEXT, created_at TEXT, updated_at TEXT, published_at TEXT NOT NULL DEFAULT '')`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS mom_actions (id INTEGER PRIMARY KEY AUTOINCREMENT, meeting_id INTEGER NOT NULL,
      site TEXT NOT NULL, seq INTEGER NOT NULL DEFAULT 0, text TEXT NOT NULL, owner_email TEXT NOT NULL DEFAULT '',
      owner_name TEXT NOT NULL DEFAULT '', due TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'Open',
      done_at TEXT NOT NULL DEFAULT '', notified_at TEXT NOT NULL DEFAULT '', created_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS gla_units (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL, level TEXT NOT NULL,
      code TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'Open', section TEXT NOT NULL DEFAULT 'Leasing',
      dept TEXT NOT NULL DEFAULT '', area REAL NOT NULL DEFAULT 0, seq INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT, updated_by TEXT)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS gla_units_site ON gla_units (site, active)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS gla_events (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL, unit_id INTEGER NOT NULL,
      kind TEXT NOT NULL, eff_date TEXT NOT NULL, before TEXT NOT NULL DEFAULT '{}', after TEXT NOT NULL DEFAULT '{}', note TEXT NOT NULL DEFAULT '',
      by_name TEXT, by_email TEXT, created_at TEXT, date_edited_at TEXT NOT NULL DEFAULT '', date_edited_by TEXT NOT NULL DEFAULT '')`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS gla_events_site ON gla_events (site, eff_date)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS tenant_feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL,
      tenant TEXT NOT NULL, day TEXT NOT NULL, time TEXT NOT NULL DEFAULT '', category TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
      action TEXT NOT NULL DEFAULT '', action_desc TEXT NOT NULL DEFAULT '', created_by TEXT, created_name TEXT, created_at TEXT, updated_at TEXT)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS tf_site_day ON tenant_feedback (site, day)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS ops_settings (site TEXT NOT NULL, k TEXT NOT NULL, v TEXT NOT NULL, PRIMARY KEY (site, k))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS handovers (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL, day TEXT NOT NULL,
      shift TEXT NOT NULL DEFAULT 'AM', doc TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'draft',
      created_by TEXT, created_name TEXT, created_at TEXT, updated_at TEXT,
      submitted_at TEXT NOT NULL DEFAULT '', received_by TEXT NOT NULL DEFAULT '', received_at TEXT NOT NULL DEFAULT '')`)
  ]);
  const hcols = (await env.DB.prepare("PRAGMA table_info(handovers)").all()).results || [];   // one shared handover per day
  if (hcols.length && !hcols.some(c => c.name === "handoffs")) await env.DB.prepare("ALTER TABLE handovers ADD COLUMN handoffs TEXT NOT NULL DEFAULT '[]'").run();
  if (hcols.length && !hcols.some(c => c.name === "updated_name")) await env.DB.prepare("ALTER TABLE handovers ADD COLUMN updated_name TEXT NOT NULL DEFAULT ''").run();
  const mcols = await env.DB.prepare("PRAGMA table_info(mom_meetings)").all();   // MOM meeting type (for reports)
  if ((mcols.results || []).length && !(mcols.results || []).some(c => c.name === "meeting_type"))
    await env.DB.prepare("ALTER TABLE mom_meetings ADD COLUMN meeting_type TEXT NOT NULL DEFAULT ''").run();
  const gcols = await env.DB.prepare("PRAGMA table_info(gla_units)").all();
  if ((gcols.results || []).length && !(gcols.results || []).some(c => c.name === "contract_start"))
    await env.DB.prepare("ALTER TABLE gla_units ADD COLUMN contract_start TEXT NOT NULL DEFAULT ''").run();
  schemaReady = true;
}

/* ---------- sessions ---------- */
const cookieFor = t => `hub_session=${t}; Path=/; Max-Age=${SESSION_HOURS * 3600}; HttpOnly; Secure; SameSite=Lax`;
const CLEAR = "hub_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax";
async function makeSession(env, email) {
  const body = b64url(enc.encode(JSON.stringify({ e: email, i: Date.now(), exp: Date.now() + SESSION_HOURS * 3600e3 })));
  return `${body}.${await hmac(env.SESSION_SECRET, body)}`;
}
async function readSession(request, env) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)hub_session=([^;]+)/);
  if (!m) return null;
  const [body, sig] = m[1].split(".");
  if (!body || !sig || !same(await hmac(env.SESSION_SECRET, body), sig)) return null;
  const p = JSON.parse(new TextDecoder().decode(unb64url(body)));
  if (!p.exp || p.exp < Date.now()) return null;
  /* Always re-read the account so role changes and switch-offs apply at once */
  const u = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(p.e).first();
  if (!u || !u.active) return null;
  if (u.signout_at && (Number(p.i) || 0) < Number(u.signout_at)) return null;   // Admin Control: "sign out everywhere"
  u._sid = String(p.i || "");   // hub session: the systems opened from it ask whether it is still signed in
  const isAdm = u.role === "ADMIN" || !!u.is_admin;   // Admin Control: an administrator may also have a real role (e.g. Mall Supervisor)
  if (isAdm) u._admUnlocked = await admUnlocked(request, env, u.email);
  /* Admin Control: "View as" — an administrator sees the hub as another person, read-only */
  if (isAdm) {
    const v = (request.headers.get("cookie") || "").match(/(?:^|;\s*)hub_viewas=([^;]+)/);
    if (v) {
      const [vb, vs] = v[1].split(".");
      if (vb && vs && same(await hmac(env.SESSION_SECRET, "va." + vb), vs)) {
        const q = JSON.parse(new TextDecoder().decode(unb64url(vb)));
        if (q.a === u.email && q.exp > Date.now()) {
          const t = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(q.t).first();
          if (t && t.active) return Object.assign(t, { _viewAs: { email: u.email, name: u.full_name, until: q.exp } });
        }
      }
    }
  }
  await touchSeen(env, u);
  /* An admin with a real role (e.g. Mall Supervisor · Verdun) keeps every administrator access in the hub at all times — all flagships, all tools, all edits —
     and is shown with the real position. The ABC logo + password only opens the Admin Control Center (administrator mode, /api/admin/*). */
  if (u.is_admin && u.role !== "ADMIN") {
    u._real = { role: u.role, position: u.position, site: u.site_code || "", roleLabel: posLabel(u.position, u.site_code) || ROLES[u.role] || u.role };
    u.role = "ADMIN"; u._adminMode = !!u._admUnlocked;
  }
  return u;
}
const isAdminUser = u => !!u && (u.role === "ADMIN" || !!u.is_admin);
async function admUnlocked(request, env, email) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)hub_adm=([^;]+)/); if (!m) return false;
  const [vb, vs] = m[1].split("."); if (!vb || !vs || !same(await hmac(env.SESSION_SECRET, "adm." + vb), vs)) return false;
  try { const q = JSON.parse(new TextDecoder().decode(unb64url(vb))); return q.e === email && q.exp > Date.now(); } catch { return false; }
}
async function viewAsCookie(env, admin, target) {
  const exp = Date.now() + VIEWAS_MIN * 60000, body = b64url(enc.encode(JSON.stringify({ a: admin, t: target, exp })));
  return `hub_viewas=${body}.${await hmac(env.SESSION_SECRET, "va." + body)}; Path=/; Max-Age=${VIEWAS_MIN * 60}; HttpOnly; Secure; SameSite=Lax`;
}
const userOut = u => {
  const list = sitesOf(u);
  return {
    email: u.email, name: u.full_name, role: u.role, roleLabel: ROLES[u.role] || u.role,
    site: u.site_code || "", siteName: u.site_code ? SITES[u.site_code] || u.site_code
      : ALL_SITE_ROLES.includes(u.role) ? "All flagships" : "",
    sites: list, sitesLabel: list.length === Object.keys(SITES).length ? "All flagships" : list.map(c => SITES[c]).join(", "),
    full: isFull(u), mustChange: !!u.must_change,
    position: u.position || "", positionLabel: posLabel(u.position, u.site_code), photoAt: u.photo_at || ""
  };
};

/* ---------- entry ---------- */
/* ===== Sultan's Head Office: read-only summary =====
   GET /hq/summary?key=<HQ_KEY>[&tenants=VRM]
   Storage/usage figures for the Hub Admin agent, plus the active GLA units of
   one flagship (brand, unit, level, area, status) for the Records Officer.
   No users' names, emails or passwords leave here.                         */
async function hqSummary(request, env, url) {
  const key = request.headers.get("X-HQ-Key") || url.searchParams.get("key") || "";
  if (!env.HQ_KEY || key !== env.HQ_KEY) return new Response("Forbidden", { status: 403 });
  const size = async db => { try { const r = await db.prepare("SELECT 1").run(); return Number(r.meta?.size_after || 0); } catch (e) { return null; } };
  const count = async (db, t) => { try { return Number((await db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).first()).n || 0); } catch (e) { return null; } };
  const out = { generated: new Date().toISOString(), d1: {}, r2: null, rows: {}, tenants: [] };
  out.d1.hub = await size(env.DB);
  if (env.INC_DB) out.d1.incidents = await size(env.INC_DB);
  if (env.RR_DB) out.d1.restroom = await size(env.RR_DB);
  for (const t of ["users", "gla_units", "handovers", "form_runs", "tenant_feedback", "mom_meetings", "tm_announcements"]) out.rows[t] = await count(env.DB, t);
  if (env.FILES) {
    let bytes = 0, objects = 0, cursor, pages = 0, truncated = true;
    while (truncated && pages < 20) {
      const l = await env.FILES.list({ cursor, limit: 1000 });
      for (const o of l.objects) { bytes += o.size; objects++; }
      truncated = l.truncated; cursor = l.cursor; pages++;
    }
    out.r2 = { bytes, objects, complete: !truncated };
  }
  const site = String(url.searchParams.get("tenants") || "").toUpperCase();
  if (site) {
    const r = await env.DB.prepare("SELECT code, level, brand, status, section, dept, area FROM gla_units WHERE site = ? AND active = 1 ORDER BY seq, id").bind(site).all();
    out.tenants = r.results || [];
  }
  return new Response(JSON.stringify(out), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/hq/summary") return hqSummary(request, env, url);   // Sultan's Head Office (read-only)
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      try { return await route(request, env, ctx, url); }
      catch (e) { return json({ ok: false, error: e.message || String(e), ...(e.extra || {}) }, e.status || 500); }
    }
    /* Tenants Directory feature: the reception link opens the directory page (no hub account) */
    /* Security Patrol: the guards' shared link opens the patrol page (no hub account; works offline once opened) */
    if (/^\/patrol\/[A-Za-z0-9]{24}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/patrol", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-cache");
      return new Response(r.body, { status: r.status, headers: h });
    }
    /* Cleaner Access: a cleaner badge scanned by any phone camera — information card only */
    if (url.pathname === "/cp" || url.pathname === "/cp/") {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/cpass", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    /* Footfall: the Liban Park daily link opens the figures form (no hub account) */
    if (/^\/ff\/[A-Za-z0-9]{24}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/ffentry", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    /* Quick Access Pass: the link sent by WhatsApp opens the pass page with the QR (no hub account) */
    if (/^\/qp\/[A-Za-z0-9]{20,40}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/qpass", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    /* "Sign in with ABC Hub" from a system's own website: signed in → straight back with a pass; otherwise the hub's sign-in first */
    if (url.pathname === "/sso") return ssoPage(request, env, url);
    if (url.pathname === "/go/audit") {   // ABC Audit (Nov 2026): its address is set in Admin → Systems & jobs
      const a = await env.DB.prepare("SELECT v FROM meta WHERE k = 'audit:url'").first().catch(() => null);
      return new Response(null, { status: 302, headers: { location: a && /^https:\/\//.test(a.v) ? a.v : "/admin#sy", "cache-control": "no-store" } });
    }
    if (url.pathname === "/viewas-stop") return new Response(null, { status: 302, headers: { location: "/admin", "cache-control": "no-store", "set-cookie": "hub_viewas=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" } });   // View as: way out from any screen
    /* Admin Control Center */
    if (url.pathname === "/admin" || url.pathname === "/admin/") return env.ASSETS.fetch(new Request(new URL("/tools/admin", url), request));
    /* Marketing Participation: the tenant's answer page (no hub account) */
    if (/^\/mk\/[A-Za-z0-9]{18}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/mktenant", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    /* Memo: the tenant's page (no hub account) */
    if (/^\/memo\/[A-Za-z0-9]{18}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/memotenant", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    /* Preventive Maintenance: the tenant's link opens the upload page (no hub account) */
    if (/^\/pm\/[A-Za-z0-9]{18}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/pmtenant", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    if (/^\/reception\/[\w-]{16,40}\/?$/.test(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/tools/directory", url), request));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex"); h.set("referrer-policy", "no-referrer"); h.set("cache-control", "no-store");
      return new Response(r.body, { status: r.status, headers: h });
    }
    return env.ASSETS.fetch(request);
  },
  /* One cron trigger, every 2 minutes (free plan allows 5 per account):
     • pushes new events to subscribed phones and laptops
     • sends the morning email once, in the 08:00 Beirut hour (safe through summer/winter time) */
  async scheduled(event, env, ctx) {
    ctx.waitUntil((async () => {
      if (!env.DB) return;
      await ensureSchema(env);
      await toolsCfg(env).catch(() => {}); await posCfg(env).catch(() => {});   // who sees what, for the automatic emails and alerts
      await taskReminders(env).catch(e => console.error("tasks", e && e.message));
      await remindersRun(env, { raiseEvent, pullDay, now: nowIso }).catch(e => console.error("reminders", e && e.message));   // Reminders feature
      await emergencyRun(env, { raiseEvent, sendPush, now: nowIso, siteName }).catch(e => console.error("emergency", e && e.message));   // Emergency Alert feature
      await automationRun(env, { SITES, eodReport, relay, hubUrl: HUB_URL, canSite, isFull }).catch(e => console.error("automation", e && e.message));   // Automation feature
      await calendarRun(env, { today: beirutToday, now: nowIso, raiseEvent }).catch(e => console.error("calendar", e && e.message));   // Operations Calendar feature
      await schedMailRun(env, { today: beirutToday, hour: beirutHour, now: nowIso, raiseEvent, SITES }).catch(e => console.error("schedmail", e && e.message));   // Weekly schedule email reminders
      await contractsRun(env, { today: beirutToday, now: nowIso, raiseEvent }).catch(e => console.error("contracts", e && e.message));   // Contracts near ending
      await contractorsRun(env, { today: beirutToday, now: nowIso, raiseEvent }).catch(e => console.error("contractors", e && e.message));   // Contractors feature
      await patrolRun(env, { raiseEvent, relay, siteName, hubUrl: HUB_URL, recipients: patrolRecipients }).catch(e => console.error("patrol", e && e.message));   // Security Patrol: round reports
      await storageRun(env, { today: beirutToday, hour: beirutHour, now: nowIso, raiseEvent }).catch(e => console.error("storage", e && e.message));   // Cloudflare storage meter
      await digestRun(env, DIGEST_DEPS).catch(e => console.error("digest", e && e.message));
      await snagReportRun(env, { base: CONNECTORS.snaglist.base, relay: (e, m) => relay(e, m), hubUrl: HUB_URL }).catch(e => console.error("snagreport", e && e.message));   // Snaglist weekly email   // Weekly digest per person
      if (beirutHour() >= 8) await projectsRun(env, { today: beirutToday, now: nowIso, raiseEvent }).catch(e => console.error("projects", e && e.message));   // Projects feature
      if (beirutHour() >= 8) await ccPackNotice(env).catch(e => console.error("cleanpack", e && e.message));   // Cleaning Control: the monthly cleaning pack is ready
      await polEmbedPending(env, t => embedTexts(env, t), { limit: 48, cron: true }).catch(e => console.error("pol embed", e && e.message));   // ABCON meaning search: finish passages not embedded yet
      await outlookRun(env, { today: beirutToday, notifyAdmins, fallback: relayScript }).catch(e => console.error("outlook", e && e.message));   // Outlook sending: queue + secret expiry
      await pmRun(env, { ...PM_DEPS, hour: beirutHour, raiseEvent }).catch(e => console.error("pm", e && e.message));   // Preventive Maintenance
      await qcRun(env, { hour: beirutHour, today: beirutToday, now: nowIso, SITES, raiseEvent }).catch(e => console.error("qc", e && e.message));   // QC action reminders
      await mkRun(env, { ...PM_DEPS, hour: beirutHour, raiseEvent }).catch(e => console.error("mk", e && e.message));   // Marketing Participation: daily reminders
      await memoRun(env, { ...PM_DEPS, hour: beirutHour, raiseEvent }).catch(e => console.error("memo", e && e.message));   // Memo: automatic reminders
      await keyboxRun(env, { today: beirutToday, hour: beirutHour, raiseEvent }).catch(e => console.error("keybox", e && e.message));   // Key Box: late keys
      await followupRun(env, { today: beirutToday, hour: beirutHour, raiseEvent }).catch(e => console.error("followups", e && e.message));   // Follow-ups: reminders
      if (!isSandbox(env)) await mbRun(env, MB_DEPS).catch(e => console.error("mailbox", e && e.message));   // sandbox: the live report mailbox is not read   // Report mailbox: 07:00–08:00 import + 08:05 missing check
      await pushRun(env).catch(e => console.error("push", e && e.message));
      await chatRun(env).catch(e => console.error("chat", e && e.message));
      if (!isSandbox(env)) await rrMailRun(env, { outlookSend: outlookSendG, notifyAdmins }).catch(e => console.error("rrmail", e && e.message));   // sandbox: Restroom emails stay with the live hub
      await lkAlertRun(env, { today: beirutToday, hour: beirutHour, SITES, notifyAdmins }).catch(e => console.error("lkalert", e && e.message));   // Portal: tenants not linked to the account hierarchy (daily, admins)
      await roRun(env, { ...RO_DEPS, outlookSend: outlookSendG, hubUrl: HUB_URL }).catch(e => console.error("rollout", e && e.message));   // Hub Training & Rollout: session reminders
      await rpRun(env, { SITES, siteName, sitesOf, today: beirutToday, hm: beirutHM, opsGroups, outlookSend: outlookSendG, hubUrl: HUB_URL }).catch(e => console.error("reports", e && e.message));   // Report builder: scheduled reports
      await ffRun(env, { SITES, today: beirutToday, hour: beirutHour, outlookSend: outlookSendG, raiseEvent, hubUrl: HUB_URL }).catch(e => console.error("footfall", e && e.message));   // Footfall: Liban Park emails 09:00 → 14:00
      await cleanRun(env, { SITES, today: beirutToday, hour: beirutHour, opsGroups, outlookSend: outlookSendG }).catch(e => console.error("cleaners", e && e.message));   // Cleaner Access: 21:00 reports, monthly verification   // Restroom Inspection emails through Outlook   // Hub Chat: messages and files kept 1 month
      await admRun(env, { CONNECTORS, today: beirutToday, hour: beirutHour, MAIL_HOUR, requiredRoles, d1Traffic, storageStatus, gql, notifyAdmins, raiseEvent }).catch(e => console.error("admincc", e && e.message));   // Admin Control: heartbeat + hourly health check
      if (beirutHour() === 3) await historyClean(env);   // Change history feature
      await twofaClean(env).catch(() => {});   // Two-step login feature
      if (beirutHour() === MAIL_HOUR) await morningRun(env, { force: false }).catch(e => console.error("mail", e && e.message));
    })());
  }
};

/* Cleaning Control: on the 1st of each month, tell each flagship that last month's cleaning pack is ready in Downloads */
async function ccPackNotice(env) {
  const today = beirutToday(); if (today.slice(8) !== "01") return;
  const prev = new Date(Date.parse(today + "T12:00:00Z") - 2 * 864e5).toISOString().slice(0, 7), k = `cc:pack:${prev}`;
  if (await env.DB.prepare("SELECT v FROM meta WHERE k = ?").bind(k).first()) return;
  await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)").bind(k, nowIso()).run();
  const { results } = await env.DB.prepare("SELECT site, COUNT(*) AS n FROM cc_jobs WHERE substr(day,1,7) = ? GROUP BY site").bind(prev).all().catch(() => ({ results: [] }));
  const mn = new Date(prev + "-15T12:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  for (const r of results || []) await raiseEvent(env, { site: r.site, app: "cleanctl", tone: "info", title: `Monthly cleaning pack · ${mn} is ready`,
    body: `${siteName(r.site)} · ${r.n} cleaning jobs with before / after photos — Downloads → Monthly cleaning packs` });
}

async function route(request, env, ctx, url) {
  if (!env.DB) throw fail("The hub database is not connected (D1 binding DB is missing).", 500);
  if (!env.SESSION_SECRET) throw fail("SESSION_SECRET is not set on the hub.", 500);
  await ensureSchema(env);
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/+$/, "");
  const method = request.method;
  if (method === "POST") {
    const origin = request.headers.get("origin");
    if (origin && origin !== url.origin) throw fail("Request blocked", 403);
  }
  const body = method === "POST" ? await request.json().catch(() => ({})) : {};

  /* ----- public routes ----- */
  if (path === "login" && method === "POST") return login(env, body, request);
  if (path.startsWith("login/2fa/")) { const r = await twofaPublic(env, twofaDeps, path, method, body, request); return r instanceof Response ? r : json(r); }   // Two-step login feature
  if (path === "logout" && method === "POST") {   // the systems opened from this hub session are signed out too
    const s = await readSession(request, env).catch(() => null); if (s && s._sid && !s._viewAs) await ssoEnd(env, s.email, s._sid);
    return json({ ok: true, data: {} }, 200, { "set-cookie": CLEAR });
  }
  if (path === "sso/alive" || path === "sso/policy" || path === "sso/inc-cfg") {   // asked by Snaglist / Incidents / Restroom, server to server
    if (!env.HUB_KEY || !same(request.headers.get("x-hub-key") || "", env.HUB_KEY)) throw fail("Not authorised", 403);
    if (path === "sso/inc-cfg") return ok(await incServer(env, { sitesOf }));   // the Incident system's email recipients (Incident Report settings)
    await posCfg(env).catch(() => {});
    return ok(await ssoServer(env, path, url, ssoDeps));
  }
  if (path === "viewas-stop" && method === "POST") return json({ ok: true, data: {} }, 200, { "set-cookie": "hub_viewas=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" });   // Admin Control: back to my admin
  if (path === "setup" && method === "POST") return setup(env, body);
  if (path === "inbox/mail" && method === "POST") return ok(await mailInbox(env, request, body, { SITES, canSite, isFull, now: nowIso, today: beirutToday, raiseEvent, audit }));   // Email inbox: MOM · calendar · contracts report
  /* Monthly backup to Google Drive: the Apps Script (same INBOX_KEY as the email inbox) pulls every table and saves an Excel file in Drive */
  if (path === "inbox/backup" && method === "POST") {
    if (!env.INBOX_KEY) throw fail("The hub inbox is not set up (INBOX_KEY secret is missing)", 503);
    const key = request.headers.get("x-inbox-key") || "";
    if (key.length !== env.INBOX_KEY.length || key !== env.INBOX_KEY) throw fail("Wrong inbox key", 403);
    const data = await backupData(env);
    for (const t of ["mf_photos", "patrol_photos", "push_subs", "sessions", "twofa_codes", "twofa_keys", "addin_pairs", "gate_devices"]) delete data.tables[t];   // pictures and secrets stay out of Drive
    return ok(data);
  }
  if (path === "inbox/works" && method === "POST") return ok(await worksInbox(env, request, body, { SITES, canSite, now: nowIso, raiseEvent }));   // Tenant Works Forms feature: Gmail inbox script
  if (path.startsWith("gate-ext/")) return ok(await gatePublic(env, request, path.slice(9), method, body, url,   // Loading Gate app (separate link): service binding + GATE_KEY + paired phone
    { siteName, now: nowIso, today: beirutToday, raiseEvent, markHandover: gateMarkHandover,
      cleanGate: (e2, p2, m2, b2, u2, x) => cleanGate(e2, p2, m2, b2, u2, { ...x, SITES, today: beirutToday }) }));   // Cleaner Access: cleaner badges at the gate
  if (path === "cl-pass" && method === "GET") return json({ ok: true, data: await cleanPublic(env, url, { SITES }) }, 200, { "cache-control": "no-store", "x-robots-tag": "noindex" });   // Cleaner badge scanned by any phone: information only
  if (path.startsWith("ff-ext/")) return json({ ok: true, data: await ffPublic(env, path.slice(7), method, body, { SITES, today: beirutToday }) }, 200, { "cache-control": "no-store", "x-robots-tag": "noindex" });   // Footfall: Liban Park's link
  if (path === "cl-mode" && method === "GET") return ok({ mode: await clMode(env) });   // the old Cleaner QR links: forward to the hub once switched
  if (path.startsWith("patrol-ext/")) return ok(await patrolPublic(env, path.slice(11), method, body, { siteName, today: beirutToday, raiseEvent }));   // Security Patrol: the guards' shared link
  if (path === "ext-cfg") { const c = await extCfg(env); return json({ ok: true, data: { theme: c.theme } }, 200, { "cache-control": "no-cache" }); }   // tenant & visitor pages: Light / Dark / Auto (Admin Control)
  if (path.startsWith("mk-ext/")) { const r = await mkPublic(env, path.slice(7), method, body, { siteName, now: nowIso, today: beirutToday }); return r instanceof Response ? r : ok(r); }   // Marketing Participation: the tenant's link
  if (path.startsWith("memo-ext/")) { const r = await memoPublic(env, path.slice(9), method, body, { siteName, now: nowIso, today: beirutToday }); return r instanceof Response ? r : ok(r); }   // Memo: the tenant's link
  if (path === "qc/ingest" && method === "POST") return ok(await qcIngest(env, request, body, { SITES, sitesOf, now: nowIso, raiseEvent }));   // QC Snaglists: ABC Audit shares a Snaglist (modules/qc.js)
  if (path.startsWith("pm-ext/")) return ok(await pmPublic(env, path.slice(7), method, body, { siteName, now: nowIso, today: beirutToday }));   // Preventive Maintenance: the tenant's link
  if (path.startsWith("qp-pass/") && method === "GET") return ok(await qpPublic(env, path.slice(8), { siteName }));   // Quick Access Pass: the visitor's page (the token is the key)
  if (path.startsWith("rx/")) return ok(await directoryPublic(env, path, method, body, url, { siteName, now: nowIso }));   // Tenants Directory feature: reception link

  if (path === "ms/callback" && method === "GET") return outlookCallback(env, url, HUB_URL, { addinIssue });
  if (path === "ms/addin-start" && method === "GET") return outlookAddinStart(env, HUB_URL);   // Outlook add-in: "Sign in with Microsoft" (Office dialog)   // Outlook sending: Microsoft sends the browser back here
  if (path === "addin/pair" && method === "POST") return ok(await addinPair(env, body, request));   // Outlook add-in: email + 6-digit code → token
  let me = await readSession(request, env);
  if (!me) {   // Outlook add-in: the panel signs in with its own token (limited to /me, /ops/* and /addin/*)
    me = await addinUser(env, request);
    if (me && !addinAllowed(path)) throw fail("This is not available from Outlook — open the hub", 403);
  }
  if (!me) {
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
    throw fail("Not signed in", 401, { needsSetup: Number(n.n) === 0 });
  }

  /* ----- signed-in routes ----- */
  await toolsCfg(env).catch(() => {});   // Admin Control: tools switched off / moved / limited (kept 60 s in memory)
  await posCfg(env).catch(() => {});   // Admin Control: Positions & landing pages (kept 30 s in memory)
  if (me.role === "EXTERNAL" && !extAllowed(path)) throw fail("External accounts open only the systems given to them", 403);
  /* View as → hide / show a tile right from the person's home screen (saved as the administrator, not as the person) */
  if (me._viewAs && path === "viewas/tool" && method === "POST") {
    const adm = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(me._viewAs.email).first();
    if (!adm || !adm.active || !isAdminUser(adm)) throw fail("Administrator access only", 403);
    const app = String(body.app || ""), scope = String(body.scope || ""), val = typeof body.show === "boolean" ? body.show : null;
    if (!/^[a-z0-9-]{2,40}$/.test(app)) throw fail("Unknown tool");
    if (scope === "person") await posPersonTool(env, me.email, app, val, adm, { audit });
    else {
      const key = posKeyOfU(me); if (!key) throw fail("This person has no position — use “Just this person”");
      const site = scope === "site" ? posSiteOfU(me) : "ALL"; if (scope === "site" && !site) throw fail("This person has no flagship — use “This position, all flagships”");
      await posAdmin(env, "POST", { key, site, part: "tools", id: app, value: val }, adm, { SITES, audit, legacyAllows: (u, a2) => legacyAllows(u, a2), appIds: () => [], offApps: () => [] });
    }
    await posCfg(env, true);
    return ok({ ov: toolOverrides(me) });
  }
  if (me._viewAs && (method !== "GET" || path === "sso")) throw fail(`View as ${me.full_name} is read-only — press “Back to my admin” to make changes`, 403);
  if (path === "me") {
    const [roles, on] = await Promise.all([requiredRoles(env), twofaOn(env, me.email).catch(() => false)]);
    const effRole = me._real ? me._real.role : me.role;   // administrator mode: two-step follows the person's real role
    return ok({ user: { ...userOut(me), ...(me._adminMode ? { positionLabel: "Administrator", roleLabel: "Administrator" } : {}), twofa: { on, required: roles.includes(effRole), setupNeeded: !me._viewAs && roles.includes(effRole) && !on }, sys: sysSummary(me, ssoDeps) }, sites: SITES, roles: ROLES,
      tools: toolsCfgNow(), toolsOv: toolOverrides(me), viewAs: me._viewAs ? { ...me._viewAs, pos: posKeyOfU(me), site: posSiteOfU(me), siteName: SITES[posSiteOfU(me)] || "" } : null, landing: await hasLanding(env, me).catch(() => false), home: await homeFor(env, me).catch(() => null),
      lkAlert: isAdminUser(me) ? await env.DB.prepare("SELECT v FROM meta WHERE k = 'pt:lkalert'").first().then(r => r ? JSON.parse(r.v) : null).catch(() => null) : null,
      admin: isAdminUser(me) ? { mode: !!me._adminMode || (me.role === "ADMIN" && !!me._admUnlocked), unlocked: !!me._admUnlocked, real: me._real || null, split: !!me.is_admin && (me._real ? me._real.role : me.role) !== "ADMIN" } : null });
  }
  if (path.startsWith("fu/")) return ok(await followupRoute(env, path, method, method === "GET" ? Object.fromEntries(url.searchParams) : body, me, { today: beirutToday, now: nowIso }));   // Follow-ups
  if (path.startsWith("ms/")) return ok(await outlookRoute(env, path, method, method === "GET" ? Object.fromEntries(url.searchParams) : body, me, HUB_URL));   // Outlook sending
  if (path.startsWith("addin/")) {   // Outlook add-in feature
    const r = await addinRoute(env, path, method, body, request, me, { context: u => ({ user: userOut(u), sites: sitesMap(u), today: beirutToday(),
      feedback: { categories: FEEDBACK.categories, actions: FEEDBACK.actions }, calKinds: CAL_KINDS, docTypes: DOC_TYPES,
      can: Object.fromEntries(sitesOf(u).map(c => [c, rights(u, c)])) }) });
    if (r) return ok(r);
  }
  if (path.startsWith("2fa/")) { const r = await twofaRoute(env, twofaDeps, path, method, body, url, request, me); if (r) return ok(r); }   // Two-step login feature
  if (path === "profile" || path.startsWith("profile/")) {   // Profile feature
    const r = await profileRoute(env, path, method, body, url, { me, SITES, sitesOf, userOut, now: nowIso });
    if (r instanceof Response) return r;
    if (r) return ok(r);
  }
  if (path === "password" && method === "POST") return ok(await changePassword(env, me, body));
  if (path === "announcements") return ok(await activeAnnouncements(env, me));
  if (path.startsWith("pol/")) {   // Policies & Procedures: everyone reads; Admin, Mall Manager and Operations Manager change the library
    if (!roleAllows(me, "policies")) throw fail("Not allowed", 403);
    const r = await polRoute(env, path, method, body, url, request, { me, now: nowIso, canEdit: me.role === "ADMIN" || me.role === "MANAGER", embed: t => embedTexts(env, t) });
    return r instanceof Response ? r : ok(r);
  }
  if (path.startsWith("phone/")) {   // Hub Phone: calls between hub users
    if (me._viewAs) throw fail("Hub Phone is not available in View as", 403);
    if (!roleAllows(me, "phone")) throw fail("Not allowed", 403);
    const r = await phoneRoute(env, path, method, body, url, request, { me, siteName, posLabel, roleLabel: r2 => ROLES[r2] || r2 });
    if (r instanceof Response) return r;
    if (r) return ok(r);
  }
  if (path.startsWith("chat/")) {   // Hub Chat: groups and one-to-one chats (inside Hub Phone)
    if (me._viewAs) throw fail("Hub Chat is not available in View as", 403);
    if (!roleAllows(me, "chat")) throw fail("Not allowed", 403);
    const r = await chatRoute(env, path, method, body, url, ctx, { me, SITES, siteName, posLabel, roleLabel: r2 => ROLES[r2] || r2 });
    if (r instanceof Response) return r;
    if (r) return ok(r);
  }
  if (path.startsWith("ai/")) {   // ABCON, the Hub Assistant (free Workers AI): chat over the hub's data, shift summary
    const site = opsSite(me, method === "GET" ? url.searchParams.get("site") : body.site);
    const sub = (p, s2, extra = "") => opsRoute(env, me, p, "GET", {}, new URL(`${url.origin}/api/ops/${p}?site=${s2}${extra}`));
    const r = await aiRoute(env, path, method, body, url, { me, site, can: rights(me, site), canSite, siteName, today: beirutToday, hm: beirutHM, posLabel: posLabel(me.position, me.site_code),
      canTeach: me.role === "ADMIN" || me.role === "MANAGER", sites: sitesMap(me), full: isFull(me),
      /* ABCON data router: hub users — name, position and flagships only (never email shown, phone or login data) */
      people: async want => { const { results } = await env.DB.prepare("SELECT email, full_name, role, position, site_code, sites FROM users WHERE active = 1 AND role <> 'ADMIN'").all();
        const rk = u => ({ ADVISOR: -10, DIRECTOR: -9, CDSO: -8 })[u.role] ?? ((TITLES[u.position] || POSITIONS[u.position] || {}).rank ?? 5);
        return (results || []).map(u => ({ email: u.email, name: u.full_name, role: u.role, pos: posLabel(u.position, u.site_code) || ROLES[u.role] || u.role, sites: sitesOf(u), rk: rk(u) }))
          .filter(u => u.sites.some(s3 => want.includes(s3))).sort((a, b2) => a.rk - b2.rk); },
      snagReport: (from, to) => snagReport(env, CONNECTORS.snaglist.base, from, to),
      roleAllows: (u, app) => roleAllows(u, app),   // the same "who sees which tile" list as the hub (APP_ACCESS)
      policies: q2 => polSearch(env, q2, { limit: 5, embed: t => embedTexts(env, t) }),
      ext: s2 => extFacts(env, s2, beirutToday(), app => roleAllows(me, app), isFull(me)),
      todayData: s2 => sub("today", s2), handoverLive: (s2, day) => sub("handover/live", s2, `&day=${day}`),
      systems: async s2 => { const ids = ["snaglist", "incidents", "restroom"].filter(id => CONNECTORS[id] && CONNECTORS[id].stats);
        const r = await Promise.all(ids.map(id => pull(env, id, CONNECTORS[id], s2))); return Object.fromEntries(ids.map((id, i) => [id, r[i]])); } });
    return r instanceof Response ? r : ok(r);
  }
  if (path === "seasons") return ok(await seasonsFor(env, me));   // Seasonal decorations (admin only)
  if (path === "moment") return ok({ moment: await momentFor(env, me, beirutHM()) });   // Message of the moment (operations team)
  if (path === "brief") return ok(await brief(env, me, url.searchParams.get("fresh") === "1"));
  if (path.startsWith("ro/")) {   // Hub Training & Rollout (modules/rollout.js): Admin edits, everyone in the hub sees
    if (me.role === "EXTERNAL") throw fail("Not allowed", 403);
    return ok(await roRoute(env, path, method, body, url, { me, isAdmin: isAdminUser, ...RO_DEPS }));
  }
  if (path.startsWith("rp/")) {   // Report builder (modules/reports.js): Admin builds; people with access subscribe and open the runs
    if (me.role === "EXTERNAL") throw fail("Not allowed", 403);
    return ok(await rpRoute(env, path, method, body, url, { me, isAdmin: isAdminUser, SITES, siteName, sitesOf, today: beirutToday, hm: beirutHM, opsGroups, outlookSend: outlookSendG, hubUrl: HUB_URL }));
  }
  if (path.startsWith("brief/")) return ok(await roleBriefRoute(env, path, method, body, url, { me, today: beirutToday, siteName, sitesOf,
    system: async (id, s2) => CONNECTORS[id] && CONNECTORS[id].stats ? pull(env, id, CONNECTORS[id], s2) : null,
    snagReport: (from, to) => snagReport(env, CONNECTORS.snaglist.base, from, to),
    dayList: (s2, day) => conDayList(env, s2, day, day), ccDay: (s2, day) => ccDay(env, s2, day),
    allows: (u, app) => roleAllows(u, app), cleanersCount: (e2, s2, day) => cleanersCount(e2, s2, day) }));
  if (path === "sso") return ok(await ssoLink(env, me, url.searchParams.get("app")));
  if (path === "health") return ok(await health(env));
  if (path === "notifications") return ok(await notificationsFor(env, me));
  if (path === "notifications/read" && method === "POST") {
    await env.DB.prepare("UPDATE users SET notif_read_at = ? WHERE email = ?").bind(nowIso(), me.email).run();
    return ok({ read: true });
  }
  if (path === "push/key") return ok({ key: (await vapidKeys(env)).pub });
  if (path === "push/status") return ok(await pushStatus(env, me, url.searchParams.get("endpoint")));
  if (path === "push/subscribe" && method === "POST") return ok(await pushSubscribe(env, me, body, request));
  if (path === "push/unsubscribe" && method === "POST") {
    await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ? AND email = ?").bind(String(body.endpoint || ""), me.email).run();
    return ok({ removed: true });
  }
  if (path === "push/test" && method === "POST") return ok(await pushTest(env, me, body));
  if (path === "usage" && method === "POST") { await logUsage(env, me, String(body.app || "").slice(0, 40)); return ok({ logged: true }); }
  if (path === "ops/layouts/image") return layoutsImage(env, opsSite(me, url.searchParams.get("site")), url);   // Mall Layouts feature
  if (path === "ops/works/file") return worksFile(env, me, url, { canSite });
  if (path === "ops/ind/cover" && method === "GET") {   // Operations Induction: the cover photo
    const s2 = opsSite(me, url.searchParams.get("site"));
    if (!roleAllows(me, "induction") || !canSite(me, s2)) return new Response("", { status: 403 });
    return inductionCover(env, s2);
  }   // Tenant Works Forms feature: the PDF
  if (path === "ops/guide/file" && method === "GET") return guideFile(env, url, request);   // Hub Guidebooks: pictures / videos (byte ranges for iPhone)
  if (path.startsWith("ops/")) {
    const out = await opsRoute(env, me, path.slice(4), method, body, url);
    if (out instanceof Response) return out;   // files streamed from storage (e.g. PM certificates)
    if (method === "POST") await auditOps(env, me, path.slice(4), body || {}, out).catch(() => {});   // Change history feature
    return ok(out);
  }

  /* ----- admin ----- */
  if (path.startsWith("admin/")) {
    if (!isAdminUser(me)) throw fail("Administrator access only", 403);
    const a = path.slice(6);
    /* everything in administration needs the admin password again (ABC logo) — kept 2 hours on the device */
    if (a !== "unlock" && a !== "lock" && !me._admUnlocked) throw fail("Enter your admin password to open the Admin Control Center", 428, { needsAdminPassword: true });
    if (a === "unlock" && method === "POST") {   // Admin Control Center: the admin's password again (ABC logo / /admin) — opens it for 2 hours on this device
      const lk = lockedMsg(me); if (lk) throw fail(lk, 423);
      if (!same(await derive(String(body.password || ""), me.salt, me.iterations || ROUNDS), me.hash)) {
        await logSignin(env, request, me.email, false, "Admin password wrong");
        if (await passwordFailed(env, me, notifyAdmins)) throw fail(lockedMsg({ locked_until: new Date(Date.now() + 15 * 60000).toISOString() }), 423);
        throw fail("Wrong password", 403);
      }
      await passwordOk(env, me); await logSignin(env, request, me.email, true, "Admin Control Center opened");
      const exp = Date.now() + ADMIN_UNLOCK_H * 3600e3, vb = b64url(enc.encode(JSON.stringify({ e: me.email, exp })));
      return json({ ok: true, data: { until: exp } }, 200, { "set-cookie": `hub_adm=${vb}.${await hmac(env.SESSION_SECRET, "adm." + vb)}; Path=/; Max-Age=${ADMIN_UNLOCK_H * 3600}; HttpOnly; Secure; SameSite=Strict` });
    }
    if (a === "lock" && method === "POST") return json({ ok: true, data: {} }, 200, { "set-cookie": "hub_adm=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict" });
    if (a === "cc/ext" && method === "GET") return ok({ ...(await extCfg(env)), styles: EMAIL_STYLES });   // Admin Control: tenant pages & emails
    if (a === "cc/ext" && method === "POST") {
      const cur = await extCfg(env), next = { theme: ["light", "dark", "auto"].includes(body.theme) ? body.theme : cur.theme, emailStyle: EMAIL_STYLES[body.emailStyle] ? body.emailStyle : cur.emailStyle, arabic: "arabic" in body ? !!body.arabic : cur.arabic };
      await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('ext:cfg', ?)").bind(JSON.stringify(next)).run();
      await audit(env, { me, site: "", tool: "admin", ref: "ext", label: `Tenant pages ${next.theme} · email design ${EMAIL_STYLES[next.emailStyle]}${next.arabic ? " · Arabic line" : ""}`, action: "edit", changes: [] }).catch(() => {});
      return ok(next);
    }
    if (a === "cc/ext/preview" && method === "GET") {
      const m = mailPreview({ hubUrl: HUB_URL, siteName: s => SITES[s] || s }, url.searchParams.get("style") || "B", url.searchParams.get("kind") === "reminder" ? "reminder" : "launch", url.searchParams.get("arabic") !== "0");
      return new Response(`<!doctype html><meta charset="utf-8"><body style="margin:0;background:#F1EEF4"><div style="font:12px Segoe UI,Arial;color:#6D6479;padding:10px 14px;background:#fff;border-bottom:1px solid #E6E1EC"><b>Subject:</b> ${m.subject.replace(/</g, "&lt;")}</div>${m.html}</body>`, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (a.startsWith("cc/mailctl/")) return ok(await mailCtlRoute(env, a.slice(3), method, body, { isAdmin: true, me, today: beirutToday, audit }));   // Email Control
    if (a.startsWith("cc/mailbox")) return ok(await mbRoute(env, a, method, body, me, { ...MB_DEPS, hubUrl: HUB_URL }));   // Report mailbox
    if (a === "cc/home") return ok(await homeAdmin(env, method, body, me));   // Home layout by position (Landing pages → Home layout)
    if (a === "cc/lp") return ok(await lpAdmin(env, method, body, me, { allows: (u, app) => roleAllows(u, app), SITES }));   // Landing pages by position (and by flagship)
    if (a === "cc/pos") return ok(await posAdmin(env, method, body, me, { SITES, audit, legacyAllows: (u, app) => legacyAllows(u, app),
      appIds: () => (url.searchParams.get("apps") || "").split(",").filter(x => /^[a-z0-9-]{2,40}$/.test(x)).slice(0, 300),
      offApps: () => Object.entries(toolsCfgNow()).filter(([, c]) => c && c.off).map(([k]) => k) }));   // Positions & landing pages
    if (a === "cc/inc") return ok(await incAdmin(env, method, body, me, { audit, incFetch: async path => {   // Incident Report settings (moved from the Incident system)
      const c = CONNECTORS.incidents, init = { headers: { "x-hub-key": env.HUB_KEY || "" } };
      const r = c.binding && env[c.binding] ? await env[c.binding].fetch(c.base + path, init) : await fetch(c.base + path, init);
      const j = await r.json().catch(() => null); return j && j.ok ? j.data : null; } }));
    if (a.startsWith("cc/")) {   // Admin Control Center (modules/admincc.js)
      const r = await admRoute(env, a, method, body, url, { me, listUsers, requiredRoles, d1Traffic, storageStatus, mailQuota, gql, audit, notifyAdmins, viewAsCookie, ssoAdmin: { apps: SSO_APPS, policy: ssoPolicy, set: ssoPolicySet, ready: id => ssoReady(env, id, CONNECTORS[id]) },
        CONNECTORS, today: beirutToday, hour: beirutHour, MAIL_HOUR, pmRun, mkRun, jobDeps: { ...PM_DEPS, hour: () => 10, raiseEvent },
        outlookRun: e => outlookRun(e, { today: beirutToday, notifyAdmins, fallback: relayScript }) });
      if (r && r.cookie) return json({ ok: true, data: { name: r.name } }, 200, { "set-cookie": r.cookie });
      return r instanceof Response ? r : ok(r);
    }
    if (a === "seasons") return ok(await seasonsAdmin(env, method, body, me, nowIso));   // Seasonal decorations
    if (a === "moments") return ok(await momentsAdmin(env, method, body, me, nowIso));   // Message of the moment
    if (a === "ms") return ok(await outlookAdmin(env, method, body, me));   // Outlook sending: settings + connected people
    if (a === "users" && method === "GET") return ok(await listUsers(env));
    if (a === "users" && method === "POST") {   // Change history: people & roles
      const before = await env.DB.prepare("SELECT email, full_name AS name, role, site_code AS site, position FROM users WHERE email = ?").bind(String(body.email || "").trim().toLowerCase()).first().catch(() => null);
      const r = await saveUser(env, me, body);
      const after = await env.DB.prepare("SELECT email, full_name AS name, role, site_code AS site, position FROM users WHERE email = ?").bind(String(body.email || "").trim().toLowerCase()).first().catch(() => null);
      await audit(env, { me, site: (after && after.site) || "", tool: "people", ref: (after || before || {}).email || "", label: (after || before || {}).name || "", action: before ? "edit" : "add", before, after });
      return ok(r);
    }
    if (a === "users/welcome" && method === "POST") { const r = await sendWelcome(env, body.email, me); await audit(env, { me, tool: "people", ref: String(body.email || ""), label: String(body.email || ""), action: "edit", changes: [{ field: "welcoming email", before: "", after: "sent" }] }).catch(() => {}); return ok(r); }
    if (a === "users/welcome-bulk" && method === "POST") {   // the welcoming email to existing people (chosen in the list)
      const list = [...new Set((Array.isArray(body.emails) ? body.emails : []).map(x => String(x).trim().toLowerCase()).filter(Boolean))].slice(0, 300);
      if (!list.length) throw fail("Choose at least one person");
      const sent = [], failed = [];
      for (const e of list) { try { await sendWelcome(env, e, me); sent.push(e); } catch (er) { failed.push({ email: e, error: er.message }); } }
      await audit(env, { me, tool: "people", ref: "welcome", label: "Welcoming email", action: "edit", changes: [{ field: "welcoming email", before: "", after: `sent to ${sent.length}` }] }).catch(() => {});
      return ok({ sent: sent.length, failed });
    }
    if (a === "users/sys-preview" && method === "POST") {   // what this person gets in each system, worked out from role + position + flagship (nothing saved)
      const u = { email: "preview@abc.com.lb", role: ROLES[body.role] ? body.role : "SUPERVISOR", site_code: SITES[body.site] ? body.site : "",
        sites: (Array.isArray(body.sites) ? body.sites : []).filter(c => SITES[c]).join(","), position: String(body.position || ""), sys: "" };
      return ok({ sys: sysSummary(u, ssoDeps), sites: SITES });
    }
    if (a === "users/welcome-preview" && method === "POST") {   // the email as it will look, from the form (nothing saved)
      const u = { email: String(body.email || "name@abc.com.lb").toLowerCase(), full_name: String(body.name || "New colleague"), role: ROLES[body.role] ? body.role : "SUPERVISOR",
        site_code: body.site || null, sites: (Array.isArray(body.sites) ? body.sites : []).join(","), position: String(body.position || "") };
      return ok({ html: welcomeMail(u, me, String(body.password || "")).html });
    }
    if (a === "users/reset" && method === "POST") { const r = await resetUser(env, body); await audit(env, { me, tool: "people", ref: String(body.email || ""), label: String(body.email || ""), action: "edit", changes: [{ field: "password", from: "", to: "reset" }] }); return ok(r); }
    if (a === "users/active" && method === "POST") { const r = await setActive(env, me, body); await audit(env, { me, tool: "people", ref: String(body.email || ""), label: String(body.email || ""), action: "edit", changes: [{ field: "active", from: "", to: String(!!body.active) }] }); return ok(r); }
    if (a === "usage" && method === "GET") return ok(await usageReport(env, Number(url.searchParams.get("days")) || 30));
    if (a === "control" && method === "GET") return ok(await listControl(env));
    if (a === "control" && method === "POST") return ok(await saveControl(env, body));
    if (a === "control/delete" && method === "POST") {
      await env.DB.prepare("DELETE FROM control_sheet WHERE id = ?").bind(Number(body.id) || 0).run();
      return ok({ deleted: true });
    }
    if (a === "morning-test" && method === "POST") return ok(await morningTest(env, me));
    if (a === "morning-status" && method === "GET") return ok(await morningStatus(env));
    if (a === "mail-quota" && method === "GET") return ok(await mailQuota(env));   // Mail quota feature
    if (a === "storage" && method === "GET") return ok(await storageStatus(env, url.searchParams.get("fresh") === "1"));
    if (a === "d1use" && method === "GET") return ok(await d1Traffic(env, url.searchParams.get("fresh") === "1"));   // Database usage: rows read / written today (all D1 databases)
    if (a === "d1top" && method === "GET") return ok(await d1Top(env, url.searchParams.get("period")));            // Database usage: the queries reading the most   // Cloudflare storage meter (R2 / D1)
    if (a === "schedcc") return ok(await schedCcAdmin(env, method, body, SITES));   // Weekly schedule email: Cc per flagship
    if (a === "history" && method === "GET") return ok(await historyList(env, url));   // Change history feature
    /* Automation feature: backup download, backup status, End of Day email test */
    if (a === "covers") return ok(await coversAdmin(env, method, body, { me, SITES, now: nowIso }));
    if (a.startsWith("2fa/")) { const r = await twofaAdmin(env, a, method, body); if (r) return ok(r); }   // Two-step login feature   // Profile feature: flagship covers
    if (a === "backup" && method === "GET") {
      const data = await backupData(env);
      return new Response(JSON.stringify(data), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store",
        "content-disposition": `attachment; filename="abc-hub-backup-${beirutDate()}.json"` } });
    }
    if (a === "backup-status" && method === "GET") {
      const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'backup:last'").first();
      const counts = Object.fromEntries(await Promise.all(["users", "gla_units", "handovers", "form_runs", "tenant_feedback", "mom_meetings", "tm_announcements"].map(async t =>
        [t, Number((await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${t}`).first().catch(() => ({ n: 0 }))).n || 0)])));
      return ok({ last: r ? JSON.parse(r.v) : null, relay: !!env.MAIL_RELAY_URL, counts });
    }
    if (a === "opsgroups" && method === "POST") return ok(await saveOpsGroup(env, body));   // ABC Operations Groups
    if (a === "eod-test" && method === "POST") {
      const site = SITES[String(body.site || "").toUpperCase()] ? String(body.site).toUpperCase() : (me.site_code || "VRM");
      if (!env.MAIL_RELAY_URL) throw fail("Mail relay not set up — add MAIL_RELAY_URL and MAIL_RELAY_KEY to the hub");
      const R = await eodReport(env, me, site, beirutDate());
      const r = await relay(env, { from: me.email, to: [me.email], kind: "eod", subject: `End of Day Report — ABC ${SITES[site]} — ${beirutDate()} (test)`, html: eodEmailHtml(R, HUB_URL) });
      if (!r.ok) throw fail(r.error || "The email could not be sent");
      return ok({ to: me.email });
    }
    if (a === "announcements" && method === "GET") return ok(await listAnnouncements(env));
    if (a === "announcements" && method === "POST") return ok(await saveAnnouncement(env, me, body));
    if (a === "announcements/delete" && method === "POST") {
      await env.DB.prepare("DELETE FROM announcements WHERE id = ?").bind(Number(body.id) || 0).run();
      return ok({ deleted: true });
    }
  }
  throw fail("Unknown endpoint", 404);
}
const ok = data => json({ ok: true, data });

/* ---------- accounts ---------- */
async function hashFor(password) {
  const salt = randomId(12);
  return { salt, hash: await derive(password, salt, ROUNDS), iterations: ROUNDS };
}
async function setup(env, b) {
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
  if (Number(n.n) > 0) throw fail("The hub is already set up. Sign in instead.", 409);
  const email = String(b.email || "").trim().toLowerCase();
  const name = String(b.name || "").trim();
  const password = String(b.password || "");
  if (!validEmail(email)) throw fail("Enter a valid email address");
  if (!name) throw fail("Enter your full name");
  if (password.length < 8) throw fail("Password must be at least 8 characters");
  const h = await hashFor(password);
  await env.DB.prepare(`INSERT INTO users (email, full_name, role, site_code, salt, hash, iterations, must_change, active, created_at)
    VALUES (?,?, 'ADMIN', NULL, ?,?,?, 0, 1, ?)`).bind(email, name, h.salt, h.hash, h.iterations, nowIso()).run();
  return json({ ok: true, data: { created: true } }, 200, { "set-cookie": cookieFor(await makeSession(env, email)) });
}
/* Two-step login feature: what the module needs from the hub */
const twofaDeps = {
  hmac, cookieFor: t => cookieFor(t), makeSession: (env, e) => makeSession(env, e), userOut: u => userOut(u),
  sendPush: (env, sub, msg) => sendPush(env, sub, msg),
  relay: (env, m) => relay(env, m),   // email sign-in codes
  checkPassword: async (me, p) => !!p && same(await derive(p, me.salt, me.iterations || ROUNDS), me.hash),
  alertAdmins: async (env, title, body) => {
    const { results } = await env.DB.prepare("SELECT p.* FROM push_subs p JOIN users u ON u.email = p.email WHERE (u.role = 'ADMIN' OR u.is_admin = 1) AND u.active = 1").all();
    await Promise.all((results || []).map(sub => sendPush(env, sub, { title, body, url: "/#/admin", tone: "alert", tag: "twofa-denied" })));
  }
};
async function login(env, b, request) {
  const email = String(b.email || "").trim().toLowerCase();
  const password = String(b.password || "");
  if (!email || !password) throw fail("Enter your email and password");
  const u = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  const lk = lockedMsg(u); if (lk) { await logSignin(env, request, email, false, "Blocked — account locked"); throw fail(lk, 423); }
  const attempt = u ? await derive(password, u.salt, u.iterations || ROUNDS) : "";
  if (!u || !same(attempt, u.hash)) {
    await logSignin(env, request, email, false, u ? "Wrong password" : "Unknown email");
    if (u && await passwordFailed(env, u, notifyAdmins)) throw fail(lockedMsg({ locked_until: new Date(Date.now() + 15 * 60000).toISOString() }), 423);
    throw fail("Email or password is incorrect", 401);
  }
  if (!u.active) { await logSignin(env, request, email, false, "Account switched off"); throw fail("This account is switched off. Contact your administrator.", 403); }
  await passwordOk(env, u);
  if (request) { const gate = await twofaGate(env, twofaDeps, request, u, b); if (gate) { await logSignin(env, request, email, true, "Password OK → two-step"); return gate; } }   // Two-step login feature: second step needed
  await logSignin(env, request, email, true, "Signed in");
  await env.DB.prepare("UPDATE users SET last_login_at = ? WHERE email = ?").bind(nowIso(), email).run();
  await logUsage(env, u, "signin").catch(() => {});
  return json({ ok: true, data: { user: userOut(u) } }, 200, { "set-cookie": cookieFor(await makeSession(env, email)) });
}
async function changePassword(env, me, b) {
  const current = String(b.current || ""), next = String(b.next || "");
  if (next.length < 8) throw fail("New password must be at least 8 characters");
  if (next === current) throw fail("The new password must be different");
  if (!same(await derive(current, me.salt, me.iterations || ROUNDS), me.hash)) throw fail("Your current password is incorrect", 401);
  const h = await hashFor(next);
  await env.DB.prepare("UPDATE users SET salt=?, hash=?, iterations=?, must_change=0 WHERE email=?")
    .bind(h.salt, h.hash, h.iterations, me.email).run();
  return { changed: true };
}
async function listUsers(env) {
  await extEnsure(env).catch(() => {});   // Hub Phone: everyone has an extension
  const { results } = await env.DB.prepare(
    "SELECT email, full_name, role, site_code, sites, active, must_change, last_login_at, morning_email, position, is_admin, ext, sys FROM users ORDER BY role, full_name").all();
  const W = new Map(((await env.DB.prepare("SELECT k, v FROM meta WHERE k LIKE 'welcome:%'").all().catch(() => ({ results: [] }))).results || [])
    .map(r => { try { return [r.k.slice(8), JSON.parse(r.v)]; } catch { return [r.k.slice(8), {}]; } }));
  return {
    users: (results || []).map(u => ({ ...userOut(u), ext: u.ext || "", active: !!u.active, lastLoginAt: u.last_login_at || "", isAdmin: u.role === "ADMIN" || !!u.is_admin, welcomed: W.get(u.email) || null,
      morningEmail: !!u.morning_email, morningEligible: isFull(u), sysCfg: (() => { try { return JSON.parse(u.sys || "{}"); } catch { return {}; } })(), sys: sysSummary(u, ssoDeps) })),
    ssoApps: Object.fromEntries(Object.entries(SSO_APPS).map(([k, v]) => [k, v.name])), snagRoles: SNAG_ROLES, incRoles: INC_ROLES, incPositions: INC_POSITIONS,
    sites: SITES, roles: ROLES, secCover: SEC_COVER,
    positions: Object.fromEntries(Object.entries(POSITIONS).map(([k, v]) => [k, v.label])),
    titles: Object.fromEntries(Object.entries(TITLES).map(([k, v]) => [k, { label: v.label, slot: v.slot }])),
    slots: SLOTS, multiRoles: MULTI_ROLES, allSiteRoles: ALL_SITE_ROLES, opsGroups: await opsGroups(env)
  };
}
async function saveUser(env, me, b) {
  const email = String(b.email || "").trim().toLowerCase();
  const name = String(b.name || "").trim();
  const role = String(b.role || "").toUpperCase();
  let site = String(b.site || "").toUpperCase();
  if (!validEmail(email)) throw fail("Enter a valid email address");
  if (!name) throw fail("Enter the full name");
  if (!ROLES[role]) throw fail("Choose a role");
  const pos = String(b.position || "").toUpperCase();
  let position = "", sites = "";
  if (role === "ADMIN") { if (!SITES[site]) site = ""; }
  else if (role === "ADVISOR" || role === "EXTERNAL") { site = ""; }
  else if (MULTI_ROLES.includes(role)) {
    const list = [...new Set((Array.isArray(b.sites) ? b.sites : []).map(x => String(x).toUpperCase()).filter(c => SITES[c]))];
    if (!list.length) throw fail(`Tick the flagships the ${ROLES[role]} looks after`);
    list.sort((a, c) => Object.keys(SITES).indexOf(a) - Object.keys(SITES).indexOf(c));
    sites = list.join(","); site = SITES[site] && list.includes(site) ? site : list[0];
  } else {
    if (!SITES[site]) throw fail("Choose the flagship for this person");
    if (role === "MANAGER") {
      if (!TITLES[pos]) throw fail("Choose the position: Mall Manager, Senior Mall Manager, Operations Manager or Deputy Operations Manager");
      position = pos;
    } else if (role === "SUPERVISOR") {
      if (!POSITIONS[pos]) throw fail("Choose the position: Mall Officer, Mall Supervisor, Senior Mall Supervisor or Warehouse");
      position = pos;
    } else if (role === "SECURITY") position = SEC_POSITIONS[pos] ? pos : "";
    else if (role === "TECHNICAL") { if (!TECH_POSITIONS[pos]) throw fail("Choose the position: Technical Manager or Head of Technical"); position = pos; }
  }
  /* one person per management slot at each flagship */
  if (role === "MANAGER") {
    const slot = TITLES[position].slot;
    const { results } = await env.DB.prepare("SELECT email, full_name, position FROM users WHERE active = 1 AND role = 'MANAGER' AND site_code = ? AND email != ?")
      .bind(site, email).all();
    const taken = (results || []).find(u => TITLES[u.position] && TITLES[u.position].slot === slot);
    if (taken) throw fail(`${SITES[site]} already has a ${SLOTS[slot]}: ${taken.full_name}. Change their position or switch them off first.`);
  }
  const ext = String(b.ext == null ? "" : b.ext).trim();   // Hub Phone: extension (empty = automatic)
  if (ext) { if (!/^\d{3,4}$/.test(ext)) throw fail("The extension is 3 or 4 digits, e.g. 104");
    const t = await env.DB.prepare("SELECT full_name FROM users WHERE ext = ? AND email <> ?").bind(ext, email).first();
    if (t) throw fail(`Extension ${ext} is already ${t.full_name}'s`); }
  const exists = await env.DB.prepare("SELECT email, sys FROM users WHERE email = ?").bind(email).first();
  const morning = b.morningEmail === false || role === "EXTERNAL" ? 0 : 1;
  const sys = "sys" in b || role === "EXTERNAL" ? cleanSys(b.sys || (exists ? JSON.parse(exists.sys || "{}") : {}), role, SITES) : null;   // the "Systems" part of the user window
  if (exists) {
    if (b.isNew) throw fail("That email already has an account");
    const adminFlag = "isAdmin" in b ? (b.isAdmin || role === "ADMIN" ? 1 : 0) : null;
    if (email === me.email && role !== "ADMIN" && adminFlag === 0) throw fail("You cannot remove your own administrator access");
    if (email === me.email && role !== "ADMIN" && adminFlag === null && !(await env.DB.prepare("SELECT is_admin FROM users WHERE email = ?").bind(email).first()).is_admin) throw fail("You cannot remove your own administrator access — tick “Hub administrator”");
    await env.DB.prepare("UPDATE users SET full_name=?, role=?, site_code=?, sites=?, morning_email=?, position=?, is_admin = COALESCE(?, is_admin), sys = COALESCE(?, sys) WHERE email=?")
      .bind(name, role, site || null, sites, morning, position, adminFlag, sys, email).run();
    if (ext) await extSet(env, email, ext);
    await chatSync(env, { SITES }, true).catch(() => {});   // Hub Chat: groups follow the new role / flagship
    return { email, created: false };
  }
  const password = String(b.password || "") || DEFAULT_PASSWORD;
  if (password.length < 8) throw fail("Set a temporary password of at least 8 characters");
  const h = await hashFor(password);
  await env.DB.prepare(`INSERT INTO users (email, full_name, role, site_code, sites, salt, hash, iterations, must_change, active, created_at, morning_email, position, is_admin, sys)
    VALUES (?,?,?,?,?,?,?,?,1,1,?,?,?,?,?)`).bind(email, name, role, site || null, sites, h.salt, h.hash, h.iterations, nowIso(), morning, position, b.isAdmin || role === "ADMIN" ? 1 : 0, sys || "").run();
  if (ext) await extSet(env, email, ext); else await extEnsure(env).catch(() => {});
  await chatSync(env, { SITES }, true).catch(() => {});   // Hub Chat: the new person joins their flagship's groups
  if (b.welcome !== false) {   // Welcoming email (default on)
    try { const w = await sendWelcome(env, email, me, password); return { email, created: true, welcome: w }; }
    catch (e) { return { email, created: true, welcome: { sent: false, error: e.message } }; }
  }
  return { email, created: true, welcome: { sent: false, skipped: true } };
}
/* ---------- Welcoming email (Oct 2026): sent when a person is added, or again from People & roles ----------
   The first password is never written in the email — the person who added them gives it. */
const WELCOME_TOOLS = {
  SUPERVISOR: "Shift Handover, Operations Forms, Tenant Management, Contractors and more",
  MANAGER: "your flagship's dashboards and reports, Shift Handover, Tenant 360, Contractors and more",
  SECURITY: "Security Patrol, Contractors, the Loading Gate and the Emergency Alert",
  ADVISOR: "the dashboards, reports and Tenant 360 of the five flagships",
  DIRECTOR: "the dashboards, reports and Tenant 360 of your flagships",
  CDSO: "the dashboards, reports and Tenant 360 of your department stores",
  ADMIN: "every tool of the hub and the Admin Control Center",
  EXTERNAL: "the systems given to you (Snaglist, Incidents or the Restroom dashboard) — they open with this account, no other password"
};
const DEFAULT_PASSWORD = "Abc@2026";   // the first password of new accounts (changed at the first sign-in)
function welcomeMail(u, by, pw = "") {
  const first = escH(String(u.full_name || "").split(" ")[0] || "there"), F = "font-family:Calibri,Arial,sans-serif;";
  const sites = sitesOf(u), where = u.role === "ADVISOR" || u.role === "ADMIN" && !u.site_code ? "All flagships" : sites.map(c => "ABC " + (SITES[c] || c)).join(", ");
  const pos = posLabel(u.position, u.site_code) || ROLES[u.role] || u.role, at = u.site_code ? " at " + (SITES[u.site_code] || u.site_code) : "";
  const dot = (n, gold) => `<div style="width:24px;height:24px;border-radius:12px;background:${gold ? "#C8A24A" : "#4A1F73"};color:${gold ? "#2A0F45" : "#fff"};text-align:center;line-height:24px;font-weight:700;font-size:13px">${n}</div>`;
  const step = (n, b, t, gold) => `<tr><td valign="top" style="width:34px;padding:6px 0">${dot(n, gold)}</td><td style="${F}padding:6px 0;font-size:14px"><b>${b}</b> ${t}</td></tr>`;
  const row = (k, v) => `<tr><td style="${F}color:#6D6479;padding:3px 0;width:150px;font-size:14px">${k}</td><td style="${F}font-weight:700;font-size:14px">${v}</td></tr>`;
  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1EEF4;padding:24px 0"><tr><td align="center">
<table role="presentation" width="620" cellpadding="0" cellspacing="0" style="${F}color:#22163A;background:#fff;border-radius:14px;border:1px solid #E3DCEC">
<tr><td style="background:#2A0F45;padding:26px 30px;border-radius:14px 14px 0 0">
  <table role="presentation" width="100%"><tr><td><img src="${HUB_URL}/icons/abc-logo-white.png" height="42" alt="ABC"></td><td align="right" style="${F}color:#E9CF8A;font-size:12px;letter-spacing:2px;font-weight:700">ABC PROPERTY HUB</td></tr></table>
  <div style="${F}color:#fff;font-size:26px;font-weight:700;margin-top:18px">Welcome to the hub, ${first}</div>
  <div style="${F}color:#D9CCEA;font-size:15px;margin-top:4px">Every flagship. One hub.</div></td></tr>
<tr><td style="${F}padding:26px 30px 8px;font-size:15px;line-height:1.55">
  <p style="margin:0 0 14px">Dear ${first},</p>
  <p style="margin:0 0 14px">Your account on the <b>ABC Property Hub</b> is ready. The hub brings the daily operations of the five flagships together in one place — shift handover, checklists, tenants, contractors, reports and the ABC platforms — on your phone and on your computer.</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F4F9;border-radius:10px;margin:6px 0 18px"><tr><td style="padding:14px 18px"><table role="presentation" width="100%">
    ${row("Your sign-in email", escH(u.email))}${row("Position", escH(pos))}${row("Flagship", escH(where || "—"))}${pw ? row("Password", `<span style="font-family:Consolas,Menlo,monospace;background:#fff;border:1px solid #E3DCEC;border-radius:6px;padding:2px 8px">${escH(pw)}</span><br><span style="font-weight:400;color:#6D6479;font-size:12px">You choose your own at the first sign-in</span>`) : row("Password", "Your current hub password")}</table></td></tr></table>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px"><tr><td style="background:#4A1F73;border-radius:10px"><a href="${HUB_URL}" style="${F}display:inline-block;padding:13px 26px;color:#fff;text-decoration:none;font-weight:700;font-size:15px">Open the ABC Property Hub</a></td></tr></table>
  <div style="${F}font-size:13px;letter-spacing:1.5px;font-weight:700;color:#7B4BB0;margin-bottom:8px">YOUR FIRST 5 MINUTES</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${step(1, "Sign in", pw ? "with your email and the password above." : "with your email and your current password.")}${pw ? step(2, "Choose your own password", "— the hub asks you at the first sign-in.") : step(2, "Forgot it?", "— ask " + escH(by.full_name) + " to set a new one.")}
    ${step(3, "Install it on your phone", "— Share › Add to Home Screen (iPhone) or Install app (Android).")}${step(4, "Allow notifications", "and set up Face ID / fingerprint so the next sign-ins take one tap.", true)}</table>
  <p style="margin:20px 0 6px;font-size:14px">You will see ${escH(WELCOME_TOOLS[u.role] || "the tools of your position")}${escH(at)}.</p>
</td></tr>
<tr><td style="${F}padding:18px 30px 24px;font-size:13px;color:#6D6479;border-top:1px solid #EEE9F4">Questions or trouble signing in? Reply to this email or contact <b style="color:#4A1F73">${escH(by.full_name)}</b> · ${escH(by.email)}<br>
  <span style="font-size:12px">Keep your password private and do not forward this email.</span></td></tr></table></td></tr></table>`;
  return { kind: "welcome", to: [u.email], from: by.email, replyTo: by.email, subject: "Welcome to the ABC Property Hub", html };
}
async function sendWelcome(env, email, by, password = "") {
  const u = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(String(email || "").toLowerCase()).first();
  if (!u) throw fail("No such user", 404);
  if (!u.active) throw fail("This account is switched off");
  /* the password goes in the email only when the hub knows it: just set (new person), or the person never signed in
     (then it is set to the default first password). People who chose their own keep it and the email says so. */
  let pw = String(password || "");
  if (!pw && u.must_change && !u.last_login_at) {
    const h = await hashFor(DEFAULT_PASSWORD);
    await env.DB.prepare("UPDATE users SET salt=?, hash=?, iterations=?, must_change=1 WHERE email=?").bind(h.salt, h.hash, h.iterations, u.email).run();
    pw = DEFAULT_PASSWORD;
  }
  const r = await relay(env, welcomeMail(u, by, pw));
  if (r && r.ok === false) throw fail("The welcoming email could not be sent: " + (r.error || "mail relay"));
  await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)").bind("welcome:" + u.email, JSON.stringify({ at: nowIso(), by: by.full_name })).run().catch(() => {});
  return { sent: true, to: u.email, via: r && r.via || "relay", withPassword: !!pw };
}
async function resetUser(env, b) {
  const email = String(b.email || "").trim().toLowerCase();
  const password = String(b.password || "");
  if (password.length < 8) throw fail("Set a temporary password of at least 8 characters");
  const h = await hashFor(password);
  const r = await env.DB.prepare("UPDATE users SET salt=?, hash=?, iterations=?, must_change=1 WHERE email=?")
    .bind(h.salt, h.hash, h.iterations, email).run();
  if (!r.meta || !r.meta.changes) throw fail("No such user", 404);
  return { email, reset: true };
}
async function setActive(env, me, b) {
  const email = String(b.email || "").trim().toLowerCase();
  if (email === me.email) throw fail("You cannot switch off your own account");
  if (b.active) {
    const u = await env.DB.prepare("SELECT role, site_code, position FROM users WHERE email = ?").bind(email).first();
    if (u && u.role === "MANAGER" && TITLES[u.position]) {
      const { results } = await env.DB.prepare("SELECT full_name, position FROM users WHERE active = 1 AND role = 'MANAGER' AND site_code = ? AND email != ?").bind(u.site_code, email).all();
      const slot = TITLES[u.position].slot, taken = (results || []).find(x => TITLES[x.position] && TITLES[x.position].slot === slot);
      if (taken) throw fail(`${SITES[u.site_code]} already has a ${SLOTS[slot]}: ${taken.full_name}. Switch them off first.`);
    }
  }
  await env.DB.prepare("UPDATE users SET active=? WHERE email=?").bind(b.active ? 1 : 0, email).run();
  return { email, active: !!b.active };
}

/* ---------- announcements ---------- */
const annOut = r => ({ id: r.id, message: r.message, level: r.level, site: r.site,
  siteName: r.site === "ALL" ? "All flagships" : SITES[r.site] || r.site,
  startsAt: r.starts_at, endsAt: r.ends_at, createdBy: r.created_by, createdAt: r.created_at });
async function activeAnnouncements(env, me) {
  const now = nowLocal();
  const list = me.email ? sitesOf(me) : (me.site_code ? [me.site_code] : Object.keys(SITES));
  const every = list.length === Object.keys(SITES).length && !(me.role === "MANAGER" && me.site_code);
  const siteSql = every ? "" : ` AND (site = 'ALL' OR site IN (${list.map(() => "?").join(",") || "''"}))`;
  const binds = every ? [] : list;
  const { results } = await env.DB.prepare(
    `SELECT * FROM announcements WHERE (starts_at = '' OR starts_at <= ?) AND (ends_at = '' OR ends_at >= ?)${siteSql}
     ORDER BY CASE level WHEN 'urgent' THEN 0 WHEN 'warning' THEN 1 ELSE 2 END, id DESC LIMIT 5`
  ).bind(now, now, ...binds).all();
  return { announcements: (results || []).map(annOut) };
}
async function listAnnouncements(env) {
  const { results } = await env.DB.prepare("SELECT * FROM announcements ORDER BY id DESC LIMIT 100").all();
  const now = nowLocal();
  return {
    now, sites: SITES,
    announcements: (results || []).map(r => ({ ...annOut(r),
      state: r.ends_at && r.ends_at < now ? "Ended" : r.starts_at && r.starts_at > now ? "Scheduled" : "Live" }))
  };
}
async function saveAnnouncement(env, me, b) {
  const message = String(b.message || "").trim().slice(0, 280);
  const level = ["info", "warning", "urgent"].includes(b.level) ? b.level : "info";
  const site = SITES[String(b.site || "").toUpperCase()] ? String(b.site).toUpperCase() : "ALL";
  const dt = v => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(String(v || "")) ? String(v) : "";
  const startsAt = dt(b.startsAt), endsAt = dt(b.endsAt);
  if (!message) throw fail("Write the announcement");
  if (startsAt && endsAt && endsAt < startsAt) throw fail("The end time is before the start time");
  if (b.id) {
    await env.DB.prepare("UPDATE announcements SET message=?, level=?, site=?, starts_at=?, ends_at=? WHERE id=?")
      .bind(message, level, site, startsAt, endsAt, Number(b.id)).run();
    return { id: Number(b.id), saved: true };
  }
  const r = await env.DB.prepare(`INSERT INTO announcements (message, level, site, starts_at, ends_at, created_by, created_at)
    VALUES (?,?,?,?,?,?,?)`).bind(message, level, site, startsAt, endsAt, me.full_name, nowIso()).run();
  return { id: r.meta && r.meta.last_row_id, saved: true };
}

/* ---------- daily brief + badges ---------- */
const briefCache = new Map();
const homeSite = me => (ALL_SITE_ROLES.includes(me.role) && !me.site_code) ? "ALL" : (me.site_code || sitesOf(me)[0] || "ALL");
async function brief(env, me, fresh) {
  const site = homeSite(me);
  const hit = briefCache.get(site);
  if (!fresh && hit && Date.now() - hit.at < BRIEF_CACHE_MS) return hit.data;
  const ids = Object.keys(CONNECTORS).filter(id => CONNECTORS[id].stats);
  const results = await Promise.all(ids.map(id => pull(env, id, CONNECTORS[id], site)));
  const data = {
    site, siteName: site === "ALL" ? "All flagships" : SITES[site] || site,
    generatedAt: nowIso(), keyMissing: !env.HUB_KEY,
    systems: Object.fromEntries(ids.map((id, i) => [id, results[i]]))
  };
  briefCache.set(site, { at: Date.now(), data });
  return data;
}
async function pull(env, id, c, site, extra = "") {
  if (!env.HUB_KEY) return { ok: false, error: "HUB_KEY is not set on the hub" };
  const target = c.base + c.stats.replace("{site}", encodeURIComponent(site)) + extra;
  const init = { headers: { "x-hub-key": env.HUB_KEY }, signal: AbortSignal.timeout(6000) };
  try {
    const r = c.binding && env[c.binding] ? await env[c.binding].fetch(target, init) : await fetch(target, init);
    const j = await r.json().catch(() => null);
    if (!j || !j.ok) throw new Error((j && j.error) || `HTTP ${r.status}`);
    return { ok: true, badge: j.data.badge || null, brief: Array.isArray(j.data.brief) ? j.data.brief.slice(0, 4) : [] };
  } catch (e) {
    return { ok: false, error: String(e && e.message || e) };
  }
}

/* Performance Dashboard (white, Nov 2026): malfunctions and parking footfall of a flagship — this month vs last month */
async function perfExtra(env, site, today) {
  const m0 = today.slice(0, 8) + "01", d = new Date(Date.parse(m0 + "T12:00:00Z") - 864e5).toISOString().slice(0, 10), pm0 = d.slice(0, 8) + "01";
  const q1 = (sql, ...b) => env.DB.prepare(sql).bind(...b).first().catch(() => null);
  const qa = (sql, ...b) => env.DB.prepare(sql).bind(...b).all().then(r => r.results || []).catch(() => []);
  const [mfOpen, mfFixed, mfFixedLast, mfDays, ff] = await Promise.all([
    q1("SELECT COUNT(*) AS n FROM mf_records WHERE site = ? AND deleted = 0 AND status NOT IN ('Fixed','Closed')", site),
    q1("SELECT COUNT(*) AS n FROM mf_records WHERE site = ? AND deleted = 0 AND status IN ('Fixed','Closed') AND COALESCE(NULLIF(fixed_at,''), NULLIF(closed_at,''), updated_at) >= ?", site, m0),
    q1("SELECT COUNT(*) AS n FROM mf_records WHERE site = ? AND deleted = 0 AND status IN ('Fixed','Closed') AND COALESCE(NULLIF(fixed_at,''), NULLIF(closed_at,''), updated_at) >= ? AND COALESCE(NULLIF(fixed_at,''), NULLIF(closed_at,''), updated_at) < ?", site, pm0, m0),
    q1("SELECT AVG(julianday(COALESCE(NULLIF(fixed_at,''), NULLIF(closed_at,''))) - julianday(found_at)) AS d FROM mf_records WHERE site = ? AND deleted = 0 AND status IN ('Fixed','Closed') AND COALESCE(NULLIF(fixed_at,''), NULLIF(closed_at,'')) >= ?", site, m0),
    qa("SELECT day, entries FROM ff_days WHERE site = ? AND day >= ? AND day <= ? ORDER BY day", site, pm0, today)
  ]);
  const ffThis = ff.filter(r => r.day >= m0), ffLast = ff.filter(r => r.day < m0);
  const sum = L => L.reduce((a, r) => a + (r.entries || 0), 0);
  return { mfOpen: mfOpen ? mfOpen.n : null, mfFixed: mfFixed ? mfFixed.n : null, mfFixedLast: mfFixedLast ? mfFixedLast.n : null, mfDays: mfDays && mfDays.d != null ? Math.round(mfDays.d * 10) / 10 : null,
    ffMonth: ffThis.length ? sum(ffThis) : null, ffDaysThis: ffThis.length, ffLastMonth: ffLast.length ? sum(ffLast) : null, ffDaysLast: ffLast.length,
    ffSeries: ffThis.map(r => [Number(r.day.slice(8)), r.entries || 0]), ffSeriesLast: ffLast.map(r => [Number(r.day.slice(8)), r.entries || 0]) };
}

/* ---------- single sign-in ---------- */
async function ssoLink(env, me, appId) {
  const c = CONNECTORS[String(appId || "")];
  if (!c || !c.sso) throw fail("This system does not support hub sign-in yet", 404);
  if (!env.HUB_KEY) throw fail("HUB_KEY is not set on the hub", 500);
  await posCfg(env).catch(() => {});   // the position's rights travel in the pass
  const acc = SSO_APPS[appId] ? sysAccess(me, appId, ssoDeps) : { acct: null, force: false };
  if (!acc) throw fail(`Your hub account has no access to ${SSO_APPS[appId].name} — ask the administrator`, 403);
  if (!(await ssoReady(env, String(appId), c))) throw fail("This system does not accept hub sign-in yet — opening its own sign-in page", 404);
  const payload = { e: me.email, n: me.full_name, aud: appId, site: me.site_code || "", iat: Date.now(),
    exp: Date.now() + SSO_SECONDS * 1000, nonce: randomId(9),
    sid: me._sid || "", sx: me._sid ? Number(me._sid) + SESSION_HOURS * 3600e3 : 0, acct: acc.acct, force: acc.force, hub: HUB_URL };
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const token = `${body}.${await hmac(env.HUB_KEY, body)}`;
  return { url: c.base + c.sso.replace("{token}", encodeURIComponent(token)) };
}

const ssoDeps = { sitesOf, posLabel, sessionMs: SESSION_HOURS * 3600e3 };
/* "Sign in with ABC Hub": /sso?app=snaglist — the browser comes from the system's own sign-in page */
async function ssoPage(request, env, url) {
  const app = String(url.searchParams.get("app") || "");
  if (!SSO_APPS[app]) return Response.redirect(new URL("/", url).toString(), 302);
  const me = await readSession(request, env).catch(() => null);
  if (!me || me._viewAs || me.must_change) return Response.redirect(new URL("/?sso=" + encodeURIComponent(app), url).toString(), 302);
  if ((await requiredRoles(env).catch(() => [])).includes(me.role) && !(await twofaOn(env, me.email).catch(() => false)))
    return Response.redirect(new URL("/?sso=" + encodeURIComponent(app), url).toString(), 302);   // two-step to set up first
  try { const r = await ssoLink(env, me, app); return new Response(null, { status: 302, headers: { location: r.url, "cache-control": "no-store", "referrer-policy": "no-referrer" } }); }
  catch (e) {
    return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ABC Hub</title>
<body style="font-family:Segoe UI,system-ui,sans-serif;background:#F5F3F8;color:#221A2E;display:grid;place-items:center;min-height:100vh;margin:0;padding:16px">
<div style="background:#fff;border-radius:18px;padding:26px;max-width:380px;text-align:center;box-shadow:0 10px 30px rgba(42,15,69,.12)">
<div style="width:56px;height:56px;border-radius:16px;background:#2A0F45;display:grid;place-items:center;margin:0 auto 12px"><img src="/icons/abc-logo-white.png" alt="ABC" style="height:32px"></div>
<b>${String(e.message).replace(/[<>&]/g, "")}</b><p><a href="/" style="color:#4A1F73;font-weight:700">Open the hub</a></p></div>`, { status: 403, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  }
}

/* ---------- health dots ---------- */
let healthCache = null;
async function health(env) {
  if (healthCache && Date.now() - healthCache.at < HEALTH_CACHE_MS) return healthCache.data;
  const ids = Object.keys(HEALTH);
  const results = await Promise.all(ids.map(id => probe(env, HEALTH[id])));
  const data = { checkedAt: nowIso(), systems: Object.fromEntries(ids.map((id, i) => [id, results[i]])) };
  healthCache = { at: Date.now(), data };
  return data;
}
async function probe(env, t) {
  if (t.internal) return { state: "unknown", note: "Office network — not checked from the cloud" };
  const started = Date.now();
  try {
    const init = { method: "GET", redirect: "manual", signal: AbortSignal.timeout(8000), headers: { "user-agent": "ABC-Operations-Hub-Health/1.0" } };
    const r = t.binding && env[t.binding] ? await env[t.binding].fetch(t.url, init) : await fetch(t.url, init);
    try { await r.body?.cancel(); } catch {}
    const ms = Date.now() - started;
    /* Anything below 500 means the system answered (a login page or redirect is "up") */
    return r.status < 500 ? { state: "up", ms, status: r.status } : { state: "down", ms, status: r.status };
  } catch (e) {
    return { state: "down", ms: Date.now() - started, error: String(e && e.name === "TimeoutError" ? "No response in 8 seconds" : (e && e.message) || e) };
  }
}

/* ---------- morning email ---------- */
function beirutParts(d = new Date()) {
  return Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Beirut", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false
  }).formatToParts(d).map(p => [p.type, p.value]));
}
const beirutHour = () => Number(beirutParts().hour) % 24;
const beirutDate = () => { const p = beirutParts(); return `${p.year}-${p.month}-${p.day}`; };

/* Mail quota feature — how many email recipients the relay (Google Apps Script) can still send today.
   Asks the relay live (its /exec page answers {remainingToday}); falls back to the figure saved after the last send. */
async function mailQuota(env) {
  if (!env.MAIL_RELAY_URL) return { relay: false };
  let live = null, error = null;
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch(env.MAIL_RELAY_URL, { redirect: "follow", signal: ctl.signal });
    clearTimeout(t);
    const j = JSON.parse(await r.text());
    if (j && j.ok && Number.isFinite(Number(j.remainingToday))) live = { remaining: Number(j.remainingToday), account: j.account || null, at: nowIso() };
    else error = (j && j.error) || "Unexpected answer from the relay";
  } catch (e) { error = e.name === "AbortError" ? "The relay did not answer in time" : "The relay could not be reached"; }
  if (live) await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('mail:quota', ?)").bind(JSON.stringify(live)).run().catch(() => {});
  const row = live ? null : await env.DB.prepare("SELECT v FROM meta WHERE k = 'mail:quota'").first().catch(() => null);
  const q = live || (row ? JSON.parse(row.v) : null);
  return { relay: true, key: !!env.MAIL_RELAY_KEY, live: !!live, error, remaining: q ? q.remaining : null, account: q && q.account || null, at: q ? q.at : null,
    limit: q && q.remaining > 100 ? 1500 : 100 };
}
async function morningStatus(env) {
  const row = await env.DB.prepare("SELECT v FROM meta WHERE k = ?").bind("mail:last").first();
  return { last: row ? JSON.parse(row.v) : null, relay: !!(env.MAIL_RELAY_URL && env.MAIL_RELAY_KEY), hour: MAIL_HOUR };
}
async function morningTest(env, me) {
  const res = await morningRun(env, { only: me });
  if (!res.sent) throw fail(res.errors[0] || "The test email could not be sent", 502);
  return { sent: res.sent, to: me.email };
}

async function morningRun(env, { only = null, force = false } = {}) {
  if (!env.MAIL_RELAY_URL || !env.MAIL_RELAY_KEY) return { sent: 0, errors: ["MAIL_RELAY_URL / MAIL_RELAY_KEY are not set on the hub"] };
  const today = beirutDate();
  if (!only && !force) {
    const claim = await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES (?, ?)").bind("mail:" + today, nowIso()).run();
    if (!claim.meta || claim.meta.changes !== 1) return { sent: 0, errors: ["Already sent today"] };
  }
  let people;
  if (only) people = [only];
  else {
    const { results } = await env.DB.prepare(
      "SELECT * FROM users WHERE active = 1 AND morning_email = 1 AND role IN ('ADMIN','ADVISOR','DIRECTOR','CDSO','MANAGER')").all();
    people = results || [];
  }
  const bySite = new Map();
  for (const u of people) { const k = homeSite(u); if (!bySite.has(k)) bySite.set(k, []); bySite.get(k).push(u); }

  const hs = await health(env).catch(() => null);
  const down = hs ? Object.entries(hs.systems).filter(([, v]) => v.state === "down").map(([id]) => (HEALTH[id] && HEALTH[id].name) || id) : [];
  let sent = 0; const errors = [];
  for (const [site, list] of bySite) {
    const ids = Object.keys(CONNECTORS).filter(id => CONNECTORS[id].stats);
    const figures = await Promise.all(ids.map(id => pull(env, id, CONNECTORS[id], site, "&day=yesterday")));
    const anns = await activeAnnouncements(env, { role: site === "ALL" ? "ADMIN" : "MANAGER", site_code: site === "ALL" ? null : site });
    for (const u of list) {
      const html = morningHtml({ user: u, site, ids, figures, down, anns: anns.announcements });
      const subject = `Morning brief — ${site === "ALL" ? "All flagships" : SITES[site] || site} — ${new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Beirut", weekday: "short", day: "numeric", month: "short" })}`;
      const r = await relay(env, { kind: "morning", to: [u.email], subject, html });
      r.ok ? sent++ : errors.push(`${u.email}: ${r.error}`);
    }
  }
  const summary = { date: today, at: nowIso(), sent, failed: errors.length, test: !!only, errors: errors.slice(0, 5) };
  if (!only) await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('mail:last', ?)").bind(JSON.stringify(summary)).run();
  return { sent, errors };
}
/* ABC Operations Groups — each flagship's operations group email (Admin → People & roles).
   The handover is emailed automatically when it is handed over: To = the group, Cc = the flagship's
   Mall Manager / Senior Mall Manager and Operations Manager / Deputy Operations Manager. */
const EMAIL_RE = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
async function opsGroups(env) {
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'opsgroups'").first().catch(() => null);
  let g = {}; try { g = r ? JSON.parse(r.v) : {}; } catch {}
  /* Nov 2026: two recipient lists — OPS handover (AM · Mid · Night) = emails; OPS+CCTV handover (PM) = pm.
     Before the split, PM went to emails + cctv: that is the starting PM list until it is saved. */
  return Object.fromEntries(Object.keys(SITES).map(c => { const x = g[c] || {}, emails = x.emails || [], cctv = x.cctv || [];
    return [c, { emails, auto: g[c] ? x.auto !== false : true, cctv, pm: Array.isArray(x.pm) ? x.pm : [...new Set([...emails, ...cctv])] }]; }));
}
async function saveOpsGroup(env, b) {
  const site = String(b.site || "").toUpperCase();
  if (!SITES[site]) throw fail("Choose the flagship");
  const emails = [...new Set(String(b.emails || "").split(/[\s,;]+/).map(e => e.trim().toLowerCase()).filter(Boolean))];
  const bad = emails.find(e => !EMAIL_RE.test(e));
  if (bad) throw fail(`Not a valid email: ${bad}`);
  if (emails.length > 15) throw fail("Up to 15 emails for the OPS handover");
  /* CCTV room emails: added to the PM handover email (Oct 2026) */
  const cctv = [...new Set(String(b.cctv || "").split(/[\s,;]+/).map(e => e.trim().toLowerCase()).filter(Boolean))];
  const badC = cctv.find(e => !EMAIL_RE.test(e));
  if (badC) throw fail(`Not a valid CCTV email: ${badC}`);
  if (cctv.length > 5) throw fail("Up to 5 CCTV emails per flagship");
  const g = await opsGroups(env);
  let pm = b.pm === undefined ? g[site].pm : [...new Set(String(b.pm || "").split(/[\s,;]+/).map(e => e.trim().toLowerCase()).filter(Boolean))];
  const badP = pm.find(e => !EMAIL_RE.test(e)); if (badP) throw fail(`Not a valid email (OPS+CCTV handover): ${badP}`);
  if (pm.length > 15) throw fail("Up to 15 emails for the OPS+CCTV handover");
  g[site] = { emails, auto: !!b.auto, cctv: b.cctv === undefined ? (g[site] && g[site].cctv) || [] : cctv, pm };
  await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('opsgroups', ?)").bind(JSON.stringify(g)).run();
  return { opsGroups: g };
}
async function handoverRecipients(env, site, shift) {
  const g = (await opsGroups(env))[site];
  const cctv = shift === "PM" ? g.pm.filter(e => !g.emails.includes(e)) : [];   // PM = OPS+CCTV handover (its own list)
  const { results } = await env.DB.prepare("SELECT email, full_name, position FROM users WHERE active = 1 AND role = 'MANAGER' AND site_code = ?").bind(site).all();
  const mgrs = (results || []).filter(u => TITLES[u.position]).sort((a, b) => TITLES[a.position].rank - TITLES[b.position].rank);
  const to = shift === "PM" ? [...g.pm] : [...g.emails], cc = mgrs.map(u => u.email.toLowerCase()).filter(e => !to.includes(e));
  return { auto: g.auto, relay: !!(env.MAIL_RELAY_URL && env.MAIL_RELAY_KEY), to: to.length ? to : cc.slice(0, 1), cc: to.length ? cc : cc.slice(1), cctv,
    names: mgrs.map(u => ({ email: u.email, name: u.full_name, title: TITLES[u.position].label })), group: g.emails };
}

/* every hub email goes through here: the sender's own Outlook (or the automatic sender) when connected — modules/outlook.js —
   otherwise the old mail relay (Google Apps Script, ~100 recipients a day). m.from = the person who pressed send. */
/* Preventive Maintenance: shared helpers (bulk tenant emails go through the Outlook queue when it is set up) */
const PM_DEPS = { SITES, siteName: s => SITES[s] || s, hubUrl: HUB_URL, now: () => nowIso(), today: () => beirutToday(), readSheet: (n, d) => readSheet(n, d),
  sendMany: async (env, msgs) => {
    const k = msgs[0] && msgs[0].kind; if (k) { const g = await mailGate(env, k); if (!g.ok) return { sent: 0, off: true, error: g.error }; }   // Email Control
    const q = await outlookBulk(env, msgs).catch(() => null); if (q) { if (k) await mailLog(env, k, msgs[0].to, msgs.length); return q; }
    let n = 0; for (const m of msgs) { const r = await relay(env, m); if (r.ok) n++; } return { sent: n }; } };
/* Positions & landing pages: the positions that receive this flagship email automatically (e.g. the Security Manager) are added in Cc */
async function withAuto(env, m) {
  if (!m || !m.site || !AUTO_MAILS[m.kind] || m.noAuto) return m;
  const add = await autoRecipients(env, m.kind, m.site, { sitesOf }).catch(() => []);
  const have = new Set([...(m.to || []), ...(m.cc || []), ...(m.bcc || [])].map(x => String(x).toLowerCase()));
  const extra = add.filter(e => !have.has(String(e).toLowerCase()));
  return extra.length ? { ...m, cc: [...(m.cc || []), ...extra] } : m;
}
async function relay(env, m) {
  if (m && m.kind) { const g = await mailGate(env, m.kind); if (!g.ok) return { ok: false, off: true, error: g.error }; }   // Email Control: switched OFF / paused
  m = await withAuto(env, m);
  const o = await outlookSend(env, m).catch(e => { console.error("outlook", e && e.message); return null; });
  const r = o || await relayScript(env, m);
  if (r && r.ok && m && m.kind) await mailLog(env, m.kind, m.to || m.bcc);
  return r;
}
/* the outlookSend handed to modules: same Email Control switch + log */
async function outlookSendG(env, m) {
  if (m && m.kind) { const g = await mailGate(env, m.kind); if (!g.ok) return { ok: false, off: true, error: g.error }; }
  m = await withAuto(env, m);
  const r = await outlookSend(env, m);
  if (r && r.ok && m && m.kind) await mailLog(env, m.kind, (m.to && m.to.length ? m.to : m.bcc));
  return r;
}
async function notifyAdmins(env, title, body, tone = "warn") {
  const { results } = await env.DB.prepare("SELECT email FROM users WHERE active = 1 AND (role = 'ADMIN' OR is_admin = 1)").all();
  for (const u of results || []) await raiseEvent(env, { app: "admin", email: u.email, tone, title, body }).catch(() => {});
  const to = (results || []).map(u => u.email);
  if (to.length) await relay(env, { kind: "admin", to, subject: title, html: `<p style="font-family:Calibri,Arial">${escH(body)}</p>` });
}
async function relayScript(env, m0) {
  const m1 = sandboxMail(env, m0); if (!m1) return { ok: false, error: "Sandbox: emails are off until a test inbox is set (SANDBOX_MAIL_TO)" };   // sandbox: one test inbox
  const { to, cc = [], replyTo = "", subject, html, attachment = null } = m1;
  if (!env.MAIL_RELAY_URL) return { ok: false, error: "No mail relay" };
  try {
    const r = await fetch(env.MAIL_RELAY_URL, {
      method: "POST", redirect: "follow",
      body: JSON.stringify({ key: env.MAIL_RELAY_KEY, to, cc, replyTo, subject, html, fromName: "ABC Property Hub", attachment })
    });
    const text = await r.text();
    let j = null; try { j = JSON.parse(text); } catch {}
    if (j && j.ok && Number.isFinite(Number(j.remaining)))   // Mail quota feature: remember what the relay reports after each send
      await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('mail:quota', ?)").bind(JSON.stringify({ remaining: Number(j.remaining), at: nowIso() })).run().catch(() => {});
    return j && j.ok ? { ok: true } : { ok: false, error: (j && j.error) || text.slice(0, 200) };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}
const escH = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TONE = { ok: "#1E7A4F", warn: "#B7791F", alert: "#C0392B" };
function morningHtml({ user, site, ids, figures, down, anns }) {
  const first = String(user.full_name || "").split(" ")[0];
  const scope = site === "ALL" ? "All flagships" : SITES[site] || site;
  const dateLabel = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Beirut", weekday: "long", day: "numeric", month: "long" });
  const block = (id, f) => {
    const name = SYSTEM_NAMES[id] || id;
    const body = f.ok
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${f.brief.map(x => `
          <td style="padding:6px 8px 6px 0;vertical-align:top;width:${Math.floor(100 / Math.max(1, f.brief.length))}%">
            <div style="font:700 22px Arial,sans-serif;color:${TONE[x.tone] || "#2A0F45"}">${escH(x.value)}</div>
            <div style="font:12px Arial,sans-serif;color:#6D6479;margin-top:2px">${escH(x.label)}</div></td>`).join("")}</tr></table>`
      : `<div style="font:13px Arial,sans-serif;color:#6D6479">Figures unavailable this morning.</div>`;
    return `<tr><td style="padding:14px 16px;border:1px solid #E3DCEC;border-radius:12px;background:#FAF8FC">
      <div style="font:700 14px Arial,sans-serif;color:#2A0F45;margin-bottom:8px">${escH(name)}</div>${body}</td></tr>
      <tr><td style="height:10px"></td></tr>`;
  };
  const downHtml = down.length ? `<tr><td style="padding:12px 16px;border-radius:12px;background:#FDECEA;font:13px Arial,sans-serif;color:#C0392B">
      <b>Not responding when this was sent:</b> ${down.map(escH).join(", ")}</td></tr><tr><td style="height:10px"></td></tr>` : "";
  const annHtml = anns.length ? `<tr><td style="padding:12px 16px;border-radius:12px;background:#F1EAF8;font:13px Arial,sans-serif;color:#2A0F45">
      <b>Announcements</b>${anns.map(a => `<div style="margin-top:6px">• ${escH(a.message)}</div>`).join("")}</td></tr><tr><td style="height:10px"></td></tr>` : "";
  return `<!doctype html><html><body style="margin:0;background:#F6F4F9">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F4F9;padding:20px 0"><tr><td align="center">
  <table role="presentation" width="620" cellpadding="0" cellspacing="0" style="width:620px;max-width:94%;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #E3DCEC">
    <tr><td style="background:#2A0F45;padding:22px 24px">
      <div style="font:700 11px Arial,sans-serif;letter-spacing:2px;color:#C8A24A;text-transform:uppercase">ABC Property Hub</div>
      <div style="font:800 22px Arial,sans-serif;color:#fff;margin-top:6px">Good morning, ${escH(first)}</div>
      <div style="font:13px Arial,sans-serif;color:#CDBFE0;margin-top:4px">${escH(dateLabel)} · ${escH(scope)}</div></td></tr>
    <tr><td style="padding:20px 24px 6px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${downHtml}${annHtml}${ids.map((id, i) => block(id, figures[i])).join("")}
      </table>
      <div style="font:12px Arial,sans-serif;color:#6D6479;margin:4px 0 18px">Restroom figures are for yesterday's full day. Snaglist and Incident figures are as of 08:00.</div>
      <a href="${HUB_URL}" style="display:inline-block;background:#4A1F73;color:#fff;text-decoration:none;font:700 14px Arial,sans-serif;padding:12px 20px;border-radius:10px">Open the hub</a>
    </td></tr>
    <tr><td style="padding:18px 24px;font:11px Arial,sans-serif;color:#6D6479">Automated morning brief · ABC Operations. Your administrator can switch this off in People &amp; roles.</td></tr>
  </table></td></tr></table></body></html>`;
}

/* ---------- admin control sheet ---------- */
const CF_ACCOUNT = "61f649b35159d4a26df7dde3c09a91dd";          // sultanachi-lb-61f account
const GH_OWNER = "https://github.com/sultanachilb-code/";
const cfWorker = name => `https://dash.cloudflare.com/${CF_ACCOUNT}/workers/services/view/${name}/production`;
const wd = name => `https://${name}.sultanachi-lb-61f.workers.dev`;
const SEED = [
  ["Property Hub", "Hub", wd("operations-hub"), GH_OWNER + "abc-hub", cfWorker("operations-hub"), "", "This app"],
  ["Hub database (D1)", "Hub", "", "", `https://dash.cloudflare.com/${CF_ACCOUNT}/workers/d1/databases/e7ae150f-de70-4376-a15b-65390159f65c`, "", "hub-db"],
  ["Snaglist Manager", "Systems", "https://abc-snaglist.sultanalachi-work.workers.dev", "", "", "snaglist", "Cloudflare account: sultanalachi-work — add its links"],
  ["Incident Report System", "Systems", wd("abc-incident-system"), GH_OWNER + "abc-incident-system", cfWorker("abc-incident-system"), "incidents", ""],
  ["Restroom Inspection Dashboard", "Systems", wd("abc-restroom-report"), GH_OWNER + "abc-restroom-inspection", cfWorker("abc-restroom-report"), "restroom", "Deployed as env: report"],
  ["Cleaner QR Access", "Systems", wd("abcv-admin-access"), "", cfWorker("abcv-admin-access"), "cleaner-qr", ""],
  ["Restroom QR · Verdun Mall", "Restroom QR apps", wd("abcv-digital-restroom-inspection"), GH_OWNER + "abc-restroom-inspection", cfWorker("abcv-digital-restroom-inspection"), "", "env: verdun_mall"],
  ["Restroom QR · Verdun DS", "Restroom QR apps", wd("abc-vds-digital-restroom-inspection"), GH_OWNER + "abc-restroom-inspection", cfWorker("abc-vds-digital-restroom-inspection"), "", "env: verdun_ds"],
  ["Restroom QR · Achrafieh Mall", "Restroom QR apps", wd("abc-ach-mall-restroom-inspection"), GH_OWNER + "abc-restroom-inspection", cfWorker("abc-ach-mall-restroom-inspection"), "", "env: achrafieh_mall"],
  ["Restroom QR · Achrafieh DS", "Restroom QR apps", wd("abc-achds-digital-restroom-inspection"), GH_OWNER + "abc-restroom-inspection", cfWorker("abc-achds-digital-restroom-inspection"), "", "env: achrafieh_ds"],
  ["Restroom QR · Dbayeh", "Restroom QR apps", wd("abc-restroom-inspection-dbayeh"), GH_OWNER + "abc-restroom-inspection", cfWorker("abc-restroom-inspection-dbayeh"), "", "env: dbayeh"],
  ["Restroom scheduler", "Restroom QR apps", "", GH_OWNER + "abc-restroom-inspection", cfWorker("abc-restroom-scheduler"), "", "env: scheduler — reminders"]
];
async function seedControlSheet(env) {
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM control_sheet").first();
  if (Number(n.n) > 0) return;
  const done = await env.DB.prepare("SELECT v FROM meta WHERE k = 'control:seeded'").first();
  if (done) return;                                     // admin emptied it on purpose
  await env.DB.batch([
    ...SEED.map((r, i) => env.DB.prepare(
      "INSERT INTO control_sheet (name, category, live_url, github_url, cloudflare_url, app_id, notes, sort) VALUES (?,?,?,?,?,?,?,?)"
    ).bind(r[0], r[1], r[2], r[3], r[4], r[5], r[6], i)),
    env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('control:seeded', ?)").bind(nowIso())
  ]);
}
async function listControl(env) {
  const { results } = await env.DB.prepare("SELECT * FROM control_sheet ORDER BY sort, id").all();
  return { rows: (results || []).map(r => ({ id: r.id, name: r.name, category: r.category, liveUrl: r.live_url,
    githubUrl: r.github_url, cloudflareUrl: r.cloudflare_url, appId: r.app_id, notes: r.notes })) };
}
async function saveControl(env, b) {
  const clean = v => String(v || "").trim().slice(0, 500);
  const url = v => { const u = clean(v); if (u && !/^https?:\/\//i.test(u)) throw fail("Links must start with https://"); return u; };
  const name = clean(b.name);
  if (!name) throw fail("Enter a name");
  const vals = [name, clean(b.category) || "Systems", url(b.liveUrl), url(b.githubUrl), url(b.cloudflareUrl), clean(b.appId), clean(b.notes)];
  if (b.id) {
    await env.DB.prepare("UPDATE control_sheet SET name=?, category=?, live_url=?, github_url=?, cloudflare_url=?, app_id=?, notes=? WHERE id=?")
      .bind(...vals, Number(b.id)).run();
    return { id: Number(b.id) };
  }
  const max = await env.DB.prepare("SELECT COALESCE(MAX(sort),0) AS m FROM control_sheet").first();
  const r = await env.DB.prepare("INSERT INTO control_sheet (name, category, live_url, github_url, cloudflare_url, app_id, notes, sort) VALUES (?,?,?,?,?,?,?,?)")
    .bind(...vals, Number(max.m) + 1).run();
  return { id: r.meta && r.meta.last_row_id };
}

/* ---------- notifications (bell) ---------- */
const notifyCache = new Map();
async function gatherNotify(env, site, since) {
  const ids = Object.keys(CONNECTORS).filter(id => CONNECTORS[id].notify);
  const lists = await Promise.all(ids.map(async id => {
    const c = CONNECTORS[id];
    if (!env.HUB_KEY) return [];
    const target = c.base + c.notify.replace("{site}", encodeURIComponent(site)).replace("{since}", encodeURIComponent(since));
    const init = { headers: { "x-hub-key": env.HUB_KEY }, signal: AbortSignal.timeout(6000) };
    try {
      const r = c.binding && env[c.binding] ? await env[c.binding].fetch(target, init) : await fetch(target, init);
      const j = await r.json().catch(() => null);
      if (!j || !j.ok || !j.data || !Array.isArray(j.data.events)) return [];
      return j.data.events.slice(0, 100).map(e => ({
        id: `${id}:${e.id}`, app: id, at: String(e.at || ""), site: e.site || "",
        title: String(e.title || "").slice(0, 140), body: String(e.body || "").slice(0, 240),
        tone: ["alert", "warn", "ok", "info"].includes(e.tone) ? e.tone : "info"
      }));
    } catch { return []; }
  }));
  lists.push(await localEvents(env, site, since));
  return lists.flat().filter(e => e.at).sort((a, b) => (a.at < b.at ? 1 : -1));
}
/* Events raised by the hub's own tools (schedule, MOM tasks, handovers).
   email = '' → everyone at the flagship; otherwise only that person. */
async function localEvents(env, site, since) {
  const scoped = site && site !== "ALL";
  const { results } = await env.DB.prepare(
    `SELECT * FROM hub_events WHERE at > ?${scoped ? " AND (site = ? OR site = '')" : ""} ORDER BY at DESC LIMIT 150`)
    .bind(since, ...(scoped ? [site] : [])).all();
  return (results || []).map(r => ({ id: `${r.app}:h${r.id}`, app: r.app, at: r.at, site: r.site, title: r.title, body: r.body, tone: r.tone, to: r.email || "" }));
}
async function raiseEvent(env, { site = "", app, title, body = "", tone = "info", email = "" }) {
  await env.DB.prepare("INSERT INTO hub_events (at, site, app, title, body, tone, email) VALUES (?,?,?,?,?,?,?)")
    .bind(nowIso(), site, app, String(title).slice(0, 140), String(body).slice(0, 240), tone, email).run();
  notifyCache.clear();
}
async function notificationsFor(env, me) {
  const multi = MULTI_ROLES.includes(me.role);
  const site = multi ? "ALL" : homeSite(me);
  const hit = notifyCache.get(site);
  let events;
  if (hit && Date.now() - hit.at < NOTIFY_CACHE_MS) events = hit.events;
  else {
    events = (await gatherNotify(env, site, new Date(Date.now() - NOTIFY_DAYS * 864e5).toISOString())).slice(0, 120);
    notifyCache.set(site, { at: Date.now(), events });
  }
  const mySites = sitesOf(me);
  events = events.filter(e => (!e.to || e.to === me.email) && (!multi || !e.site || mySites.includes(e.site))
    && (!["keybox-late", "pm-ops", "mkt-ops", "ff-ops"].includes(e.app) || roleAllows(me, e.app))).slice(0, 80);   // Key Box late keys: operations team only
  return { events, readAt: me.notif_read_at || "" };
}
/* Upcoming - Testing: everything in the testing folder is open to everyone while it is tested (Oct 2026) — keep TESTING in apps.js in line */
const TESTING_OPEN = new Set(["guide", "quickpass", "induction", "beforeafter", "cleanctl", "coverage", "keybox", "pm", "mkt", "tlist", "memo"]);
const roleAllows = (u, app) => { if (u.role === "ADMIN" || u.is_admin) return true;   // administrators see every tool, also with their real role (to test) — the rights inside follow the role
  const c = toolsCfgNow()[app];   // Admin Control → Tools control (switched off for everyone)
  if (c && c.off) return false;
  const o = toolOverride(u, app); if (o !== undefined) return o;   // Admin Control → Positions & landing pages (per position, per flagship)
  return legacyAllows(u, app); };
/* the rules before Positions & landing pages: Tools control "who sees it", then apps.js ACCESS */
const legacyAllows = (u, app) => { if (u.role === "ADMIN" || u.is_admin) return true;
  const c = toolsCfgNow()[app];
  if (c && Array.isArray(c.access)) return c.access.includes(accessKey(u));
  return TESTING_OPEN.has(app) || !APP_ACCESS[app] || APP_ACCESS[app].includes(accessKey(u)); };

/* ---------- web push (standard VAPID + aes128gcm, no outside service) ---------- */
async function vapidKeys(env) {
  const row = await env.DB.prepare("SELECT v FROM meta WHERE k = 'vapid'").first();
  if (row) return JSON.parse(row.v);
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const v = { jwk: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: b64url(await crypto.subtle.exportKey("raw", kp.publicKey)) };
  await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES ('vapid', ?)").bind(JSON.stringify(v)).run();
  return JSON.parse((await env.DB.prepare("SELECT v FROM meta WHERE k = 'vapid'").first()).v);
}
async function vapidHeader(env, endpoint) {
  const { jwk, pub } = await vapidKeys(env);
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const h = b64url(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const p = b64url(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: VAPID_SUBJECT })));
  const sig = b64url(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(`${h}.${p}`)));
  return `vapid t=${h}.${p}.${sig}, k=${pub}`;
}
const cat = (...parts) => { const out = new Uint8Array(parts.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of parts) { out.set(x, i); i += x.length; } return out; };
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, len * 8));
}
async function encryptPush(sub, text) {
  const uaPub = unb64url(sub.p256dh), authSecret = unb64url(sub.auth);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(authSecret, shared, cat(enc.encode("WebPush: info\0"), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(enc.encode(text), new Uint8Array([2]))));
  const head = new Uint8Array(21); head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65;
  return cat(head, asPub, ct);
}
async function sendPush(env, sub, msg) {
  if (isSandbox(env) && !/^Sign-in request/.test(String((msg && msg.title) || ""))) return { ok: false, sandbox: true };   // sandbox: no pushes but the user's own sign-in approval
  try {
    const r = await fetch(sub.endpoint, {
      method: "POST",
      headers: {
        Authorization: await vapidHeader(env, sub.endpoint),
        "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream",
        TTL: String(msg.ttl || 3600), Urgency: msg.tone === "alert" ? "high" : "normal"
      },
      body: await encryptPush(sub, JSON.stringify(msg))
    });
    if (r.status === 404 || r.status === 410) {
      await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(sub.endpoint).run();
      return { ok: false, gone: true, status: r.status };
    }
    if (r.status >= 200 && r.status < 300) {
      await env.DB.prepare("UPDATE push_subs SET last_ok_at = ? WHERE endpoint = ?").bind(nowIso(), sub.endpoint).run();
      return { ok: true };
    }
    return { ok: false, status: r.status, error: (await r.text()).slice(0, 200) };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}
async function pushSubscribe(env, me, b, request) {
  const s = b.subscription || {};
  const endpoint = String(s.endpoint || ""), keys = s.keys || {};
  if (!/^https:\/\//.test(endpoint) || !keys.p256dh || !keys.auth) throw fail("This device did not return a valid push subscription");
  const level = b.level === "all" ? "all" : "important";
  const device = String(request.headers.get("user-agent") || "").slice(0, 160);
  await env.DB.prepare(`INSERT INTO push_subs (endpoint, email, p256dh, auth, level, device, created_at) VALUES (?,?,?,?,?,?,?)
    ON CONFLICT(endpoint) DO UPDATE SET email=excluded.email, p256dh=excluded.p256dh, auth=excluded.auth, level=excluded.level, device=excluded.device`)
    .bind(endpoint, me.email, keys.p256dh, keys.auth, level, device, nowIso()).run();
  await ensureWatermark(env);
  return { subscribed: true, level };
}
async function pushStatus(env, me, endpoint) {
  const row = endpoint ? await env.DB.prepare("SELECT level FROM push_subs WHERE endpoint = ? AND email = ?").bind(endpoint, me.email).first() : null;
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM push_subs WHERE email = ?").bind(me.email).first();
  return { subscribed: !!row, level: row ? row.level : "important", devices: Number(n.n || 0) };
}
async function pushTest(env, me, b) {
  const row = await env.DB.prepare("SELECT * FROM push_subs WHERE endpoint = ? AND email = ?").bind(String(b.endpoint || ""), me.email).first();
  if (!row) throw fail("Notifications are not turned on for this device");
  const r = await sendPush(env, row, { title: "ABC Property Hub", body: "Test notification — this device will receive hub alerts.", tone: "info", url: "/", tag: "hub-test" });
  if (!r.ok) throw fail(r.gone ? "This device's subscription has expired — turn notifications on again" : `The push service refused the message (${r.status || r.error})`, 502);
  return { sent: true };
}
async function ensureWatermark(env) {
  await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES ('push:wm', ?)").bind(nowIso()).run();
}

/* Runs every 2 minutes from the cron: finds events newer than the last run
   and pushes them to each subscribed device the person is allowed to see. */
async function pushRun(env) {
  const subsQ = await env.DB.prepare(
    "SELECT s.*, u.site_code, u.role, u.sites, u.position FROM push_subs s JOIN users u ON u.email = s.email WHERE u.active = 1").all();
  const subs = subsQ.results || [];
  const wmRow = await env.DB.prepare("SELECT v FROM meta WHERE k = 'push:wm'").first();
  if (!wmRow) { await ensureWatermark(env); return; }
  const wm = wmRow.v;
  if (!subs.length) { await env.DB.prepare("UPDATE meta SET v = ? WHERE k = 'push:wm'").bind(nowIso()).run(); return; }
  const events = (await gatherNotify(env, "ALL", wm)).filter(e => e.at > wm && e.at <= nowIso());
  if (!events.length) return;
  const newest = events.reduce((m, e) => (e.at > m ? e.at : m), wm);
  await env.DB.prepare("UPDATE meta SET v = ? WHERE k = 'push:wm'").bind(newest).run();
  const names = { followup: "🚩 Follow-up", "keybox-late": "🔑 Key Box", "pm-ops": "🛠 Preventive Maintenance", "mkt-ops": "📣 Marketing Participation", memo: "📜 Memo", snaglist: "Snaglist", incidents: "Incidents", restroom: "Restroom", schedule: "Schedule", mom: "MOM", handover: "Handover", feedback: "Tenant Feedback", gla: "GLA", reminders: "Reminder", forms: "Checklist", emergency: "Emergency", tenants: "Tenants", works: "Tenant Works", calendar: "Calendar", evacuation: "Evacuation", contractors: "Contractors", gate: "Loading Gate", projects: "Projects", contracts: "Contracts", malfunctions: "Malfunction", quickpass: "Quick Pass", patrol: "Security Patrol", cleanctl: "Cleaning", "ff-ops": "👣 Footfall" };
  for (const sub of subs) {
    const mine = events.filter(e =>
      (!e.to || e.to === sub.email) &&
      (e.to === sub.email || !e.site || (MULTI_ROLES.includes(sub.role) ? sitesOf(sub).includes(e.site) : (!sub.site_code || e.site === sub.site_code))) &&
      (e.to === sub.email || roleAllows(sub, e.app)) && e.app !== "emergency" &&   /* a message to one person (e.g. "your Quick Pass is approved") always reaches them */   /* Emergency Alert feature pushes its own alerts */
      (sub.level === "all" || e.tone === "alert" || e.tone === "warn"));
    if (!mine.length) continue;
    if (mine.length <= 3) {
      for (const e of mine.reverse()) {
        await sendPush(env, sub, { title: `${names[e.app] || e.app} · ${e.title}`, body: e.body, tone: e.tone, url: e.app === "followup" ? "/" : `/#/app/${e.app}`, tag: e.id });
      }
    } else {
      const alerts = mine.filter(e => e.tone === "alert").length;
      await sendPush(env, sub, {
        title: `${mine.length} new alerts in the hub`,
        body: `${alerts ? alerts + " urgent · " : ""}${[...new Set(mine.map(e => names[e.app] || e.app))].join(", ")}`,
        tone: alerts ? "alert" : "warn", url: "/#/", tag: "hub-summary"
      });
    }
  }
}

/* =====================================================================
   OPERATIONS TOOLS — Schedule · Minutes of Meeting · Handover
   ===================================================================== */
const SHIFT_CODES = {
  OFF:   { label: "Off day" },
  VAC:   { label: "Vacation (annual leave)" },
  UL:    { label: "Unpaid leave" },
  SICK:  { label: "Sick leave" },
  DEATH: { label: "Bereavement" },
  HOLI:  { label: "Public holiday" },
  TRAIN: { label: "Training / First aid" },
  OTH:   { label: "Other flagship" }
};
const isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || ""));
const isShift = v => /^([01]\d|2[0-4]):[03]0-([01]\d|2[0-4]):[03]0$/.test(String(v || ""));
const siteName = c => SITES[c] || c;

function opsSite(me, requested) {
  const want = String(requested || "").toUpperCase();
  const list = sitesOf(me);
  if (!list.length) throw fail("Your account has no flagship. Ask the administrator to set one.", 403);
  if (list.includes(want)) return want;
  return list.includes(me.site_code) ? me.site_code : list[0];
}
const rankOf = p => (POSITIONS[p] ? POSITIONS[p].rank : TITLES[p] ? TITLES[p].rank : 9);
/* Operations Schedule rows: the flagship's operations team in the order (and section) chosen on the schedule ("Arrange") */
async function schedStaff(env, site) {
  const staff = (await siteStaff(env, site)).filter(s => s.atSite && POSITIONS[s.position] && !POSITIONS[s.position].viewOnly);   // Warehouse is not on the schedule
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = ?").bind("schedorder:" + site).first().catch(() => null);
  let order = []; try { order = r ? JSON.parse(r.v) : []; } catch {}
  const pos = new Map(order.map((o, i) => [o.email, { i, group: POSITIONS[o.group] && !POSITIONS[o.group].viewOnly ? o.group : "" }]));
  const rank = s => { const o = pos.get(s.email); return o ? o.i : 1000 + (POSITIONS[s.position].rank || 9) * 100; };
  return staff.map(s => { const o = pos.get(s.email); const g = o && o.group ? o.group : s.position;
      return { ...s, title: s.positionLabel, position: g, positionLabel: posLabel(g, site) }; })
    .sort((a, b) => (POSITIONS[a.position].rank - POSITIONS[b.position].rank) || (rank(a) - rank(b)) || a.name.localeCompare(b.name));
}
/* CCTV team roster (Dec 2026): created on first use */
async function cctvTables(env) {
  if (globalThis.__cctvT) return;
  const f = await env.DB.prepare("SELECT v FROM meta WHERE k = 'cctv:v1'").first().catch(() => null);
  if (!f) await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS cctv_staff (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL, name TEXT NOT NULL,
      sort INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, created_by TEXT, created_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS cctv_cells (site TEXT NOT NULL, day TEXT NOT NULL, sid TEXT NOT NULL,
      val TEXT NOT NULL, updated_by TEXT, updated_at TEXT, PRIMARY KEY (site, day, sid))`),
    env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('cctv:v1', '1')")
  ]);
  /* v2 (Dec 2026): one roster table for every team — cctv, lp (Liban Park) */
  const f2 = await env.DB.prepare("SELECT v FROM meta WHERE k = 'cctv:v2'").first().catch(() => null);
  if (!f2) {
    await env.DB.prepare("ALTER TABLE cctv_staff ADD COLUMN team TEXT NOT NULL DEFAULT 'cctv'").run().catch(() => {});   // already there → ignore
    await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('cctv:v2', '1')").run();
  }
  globalThis.__cctvT = true;
}
async function cctvStaff(env, site, team = "cctv") {
  const { results } = await env.DB.prepare("SELECT id, name FROM cctv_staff WHERE site = ? AND team = ? AND active = 1 ORDER BY sort, id").bind(site, team).all();
  return (results || []).map(r => ({ email: team + ":" + r.id, id: r.id, name: r.name }));
}
async function siteStaff(env, site) {
  const { results } = await env.DB.prepare(
    "SELECT email, full_name, role, position, site_code, sites FROM users WHERE active = 1").all();
  return (results || []).filter(u => u.site_code === site || canSite(u, site)).map(u => ({
    email: u.email, name: u.full_name, role: u.role, position: u.position || "",
    positionLabel: posLabel(u.position, u.site_code) || ROLES[u.role] || u.role,
    atSite: u.site_code === site && !MULTI_ROLES.includes(u.role)
  })).sort((a, b) => rankOf(a.position) - rankOf(b.position) || a.name.localeCompare(b.name));
}
/* What each person may do at a flagship.
   full    = Admin, Property Advisor, Mall Director, CDSO, flagship management — everything
   opsLead = full, or the Senior Mall Supervisor — runs the operations tools (schedule, forms, alerts…)
   Operations team: everything in Operations Tools and Property Overview & Info, except
   changing reminders, uploading the budget, changing property details and the Executive Report. */
function rights(me, site) {
  const mine = canSite(me, site);
  const full = mine && isFull(me);
  const opsLead = full || (mine && me.role === "SUPERVISOR" && me.position === "SMS");
  const wh = isWarehouse(me);   // Warehouse: sees the flagship's data, changes nothing
  const team = full || (mine && me.role === "SUPERVISOR" && !wh);
  return {
    team,                           // the operations team at this flagship (approves Quick Passes)
    schedule: opsLead,
    scheduleOwn: team && me.role === "SUPERVISOR",
    cctv: me.role === "ADMIN" || (mine && me.role === "SECURITY" && me.position !== "SV"),
    lp: opsLead || me.role === "ADMIN" || (mine && me.role === "SECURITY" && me.position !== "SV"),   // Dec 2026: Liban Park team — management, Senior Mall Supervisor and security
    sec: me.role === "ADMIN" || (mine && me.role === "SECURITY" && me.position !== "SV"),   // Dec 2026: Security Schedule (Security Manager, deputy…) — kept by security   // Dec 2026: CCTV team roster — Security Manager, deputy / supervisors, Head of Security   // the operations team fills its own shifts (the whole schedule stays with the Manager / Senior Mall Supervisor)
    mom: team,
    handover: mine && me.role !== "SECURITY" && me.role !== "TECHNICAL" && !wh,
    feedback: mine && !wh,                 // anyone at the flagship can log tenant feedback
    feedbackAdmin: opsLead,         // edit anyone's entries, import history
    gla: team,                      // keep the GLA up to date
    layouts: opsLead,               // Mall Layouts feature: upload plans, adjust pins
    property: full,                 // Property Details feature: update the values
    reminders: full,                // Reminders feature: choose which reminders run
    formsFill: mine && me.role !== "SECURITY" && me.role !== "TECHNICAL" && !wh,   // Operations Forms feature: fill the checklists
    formsLead: opsLead,             // Operations Forms feature: reopen, delete, upload the Areeba list
    emergency: opsLead,             // Emergency Alert feature: send an alert, end it with All clear
    budget: team,                   // Budget feature: see the CAPEX / OPEX lines and prepare JDE requests
    budgetLead: full,               // Budget feature: upload the sheets
    exec: full,                     // Executive Report feature: see and edit the monthly report
    accuracy: mine                  // Data Accuracy Score: everyone at the flagship can see it
  };
}

/* Tenant feedback lists — the categories, their descriptions and the actions */
const FEEDBACK = {
  categories: {
    "Covid-19 Violation": ["Mask Violation", "Capacity Limit Violation", "Social Distancing Violation", "Mask & Capacity Limit Violation",
      "Mask & Social Distancing Violation", "Capacity Limit & Social Distancing Violation", "Sick Employees not reported"],
    "Operations Violation": ["Early Closing", "Late Opening", "Closed - Didn't Open", "Closed - Legal / Leasing Issues", "Closed - Covid-19 Measures", "Other"],
    "Safety Violation": ["Smoking", "Patio Heaters", "Blocking emergency exits / corridor", "Preventive Maintenance", "Other"],
    "Customer Feedback": ["Positive", "Negative"],
    "Incident": []
  },
  actions: ["Verbal Warning", "Written Warning", "Legal Warning", "Closed Temporarily", "Employee Banned From Entry", "None", "Others"],
  serious: ["Written Warning", "Legal Warning", "Closed Temporarily", "Employee Banned From Entry"]
};
const fbOut = r => ({ id: r.id, site: r.site, tenant: r.tenant, day: r.day, time: r.time, category: r.category, description: r.description,
  action: r.action, actionDesc: r.action_desc, createdBy: r.created_by, createdName: r.created_name, createdAt: r.created_at });
function cleanFeedback(e) {
  const cat = FEEDBACK.categories[e.category] ? e.category : "";
  if (!cat) throw fail("Choose the feedback type");
  const tenant = String(e.tenant || "").trim().slice(0, 120);
  if (!tenant) throw fail("Enter the tenant");
  if (!isDay(e.day)) throw fail("Choose the date");
  const list = FEEDBACK.categories[cat];
  const description = String(e.description || "").trim().slice(0, 200);
  if (list.length && description && !list.includes(description)) throw fail("Choose a description from the list");
  const action = FEEDBACK.actions.includes(e.action) ? e.action : "None";
  return { tenant, day: e.day, time: /^\d{2}:\d{2}$/.test(String(e.time || "")) ? e.time : "", category: cat, description,
    action, actionDesc: String(e.actionDesc || "").trim().slice(0, 500) };
}
async function getSetting(env, site, k, dflt) {
  const r = await env.DB.prepare("SELECT v FROM ops_settings WHERE site = ? AND k = ?").bind(site, k).first();
  return r ? JSON.parse(r.v) : dflt;
}
async function putSetting(env, site, k, v) {
  await env.DB.prepare("INSERT INTO ops_settings (site, k, v) VALUES (?,?,?) ON CONFLICT(site, k) DO UPDATE SET v = excluded.v")
    .bind(site, k, JSON.stringify(v)).run();
}
const beirutToday = () => beirutDate();

/* ----- Change history feature: one line per change in the tools that do not log their own details -----
   Values are summarised from the request (short text fields only). Executive Report figures are never logged. */
const AUDIT_OPS = {
  "handover/save": b => b.submit ? ["handover", "submit", `${b.day || ""}${b.shift ? " · " + b.shift : ""}`] : null,
  "handover/receive": b => ["handover", "edit", "Received"], "handover/delete": b => ["handover", "delete", "Handover"],
  "mom/save": b => ["mom", b.id ? "edit" : "add", b.title || b.meetDate || "Meeting"], "mom/delete": b => ["mom", "delete", "Meeting"],
  "feedback/save": b => ["feedback", b.id ? "edit" : "add", b.tenant || "Feedback"], "feedback/delete": b => ["feedback", "delete", "Feedback"], "feedback/import": b => ["feedback", "import", "Excel import"],
  "budget/upload": b => ["budget", "import", `${String(b.kind || "").toUpperCase()} ${b.year || ""}`], "budget/use": b => ["budget", "add", b.topic || "Budget use"], "budget/uses/remove": b => ["budget", "delete", "Budget use"],
  "property/save": b => ["property", "edit", b.section || b.key || "Property details"], "property/add": b => ["property", "add", b.label || b.name || "Property item"], "property/delete": b => ["property", "delete", "Property item"],
  "reminders/save": b => ["reminders", b.id ? "edit" : "add", b.title || "Reminder"], "reminders/remove": b => ["reminders", "delete", "Reminder"],
  "layouts/level": b => ["layouts", "edit", b.level || "Layout"], "layouts/pin": b => ["layouts", "edit", "Pin"], "layouts/delete": b => ["layouts", "delete", "Layout"],
  "dir/save": b => ["directory", b.id ? "edit" : "add", b.tenant || b.employee || "Contact"], "dir/delete": b => ["directory", "delete", "Contact"], "dir/import": b => ["directory", "import", "Excel import"],
  "tm/save": b => ["tenants", b.id ? "edit" : "add", b.tenant || b.kind || "Announcement"], "tm/recipients/save": b => ["tenants", "edit", "Recipients"], "fitout/save": b => ["fitout", "edit", b.tenant || "Fit-out"],
  "forms/template/save": b => ["forms", "edit", `Template ${b.form || ""}`], "forms/remove": b => ["forms", "delete", b.form || "Checklist"], "forms/reopen": b => ["forms", "edit", "Reopened"],
  "works/setup": b => ["works", "edit", "Setup"], "works/delete": b => ["works", "delete", "Form"], "works/sign": b => ["works", "sign", b.role || "Signature"],
  "exec/save": b => ["exec", "edit", "Executive Report"], "handover/append": b => ["handover", "add", "Line from Outlook"], "handover/shifts": b => ["handover", "edit", "Shifts"]
};
const AUDIT_SKIP_KEYS = new Set(["site", "id", "submit", "doc", "rows", "points", "items", "data", "html", "image", "photo", "file", "base64", "signature", "sig", "password"]);
async function auditOps(env, me, p, b, out) {
  const f = AUDIT_OPS[p]; if (!f) return;
  const r = f(b); if (!r) return;
  const [tool, action, label] = r;
  const changes = tool === "exec" ? [] : Object.entries(b).filter(([k, v]) => !AUDIT_SKIP_KEYS.has(k) && v != null && v !== "" && ["string", "number", "boolean"].includes(typeof v) && String(v).length <= 160)
    .slice(0, 12).map(([k, v]) => ({ field: k, from: "", to: String(v) }));
  const site = SITES[String(b.site || "").toUpperCase()] ? String(b.site).toUpperCase() : (me.site_code || "");
  await audit(env, { me, site, tool, ref: String(b.id || (out && out.id) || ""), label: String(label).slice(0, 200), action, changes });
}

async function opsRoute(env, me, p, method, b, url) {
  const q = k => url.searchParams.get(k);
  if (p.startsWith("guide/")) return guideRoute(env, p, method, b, url, { me, now: nowIso, sitesOf, siteName });   // Hub Guidebooks (needs no flagship)
  const site = opsSite(me, method === "GET" ? q("site") : b.site);
  const can = rights(me, site);

  if (p === "summary") {
    const [tasks, latest] = await Promise.all([
      env.DB.prepare(`SELECT COUNT(*) AS n, SUM(CASE WHEN a.due != '' AND a.due < ? THEN 1 ELSE 0 END) AS late
        FROM mom_actions a JOIN mom_meetings m ON m.id = a.meeting_id
        WHERE m.status = 'published' AND a.status = 'Open' AND a.owner_email = ?`).bind(beirutToday(), me.email).first(),
      env.DB.prepare("SELECT id, day, status, received_by, created_by, handoffs FROM handovers WHERE site = ? ORDER BY day DESC, id DESC LIMIT 1").bind(site).first()
    ]);
    /* one handover per day: only the newest one can be waiting. Older ones never received
       (e.g. the retired AM / PM files) are closed so they stop showing as "to receive". */
    if (latest) await env.DB.prepare("UPDATE handovers SET received_by = 'Auto-closed', received_at = ? WHERE site = ? AND status = 'submitted' AND received_by = '' AND id != ?")
      .bind(nowIso(), site, latest.id).run().catch(() => {});
    let waiting = 0;
    if (latest && latest.status === "submitted" && !latest.received_by && latest.day >= new Date(Date.now() - 864e5).toISOString().slice(0, 10)) {
      const L = JSON.parse(latest.handoffs || "[]");
      if ((L.length ? L[L.length - 1].email : latest.created_by) !== me.email) waiting = 1;
    }
    return { mom: { count: Number(tasks.n || 0), late: Number(tasks.late || 0), label: "open tasks" },
             handover: { count: waiting, label: "to receive", id: waiting ? latest.id : 0 } };
  }
  if (p === "context") {
    return { me: { ...userOut(me) }, site, siteName: siteName(site), feedback: FEEDBACK,
      canPickSite: sitesOf(me).length > 1, can, staff: await siteStaff(env, site), sites: sitesMap(me),
      positions: Object.fromEntries(Object.entries(POSITIONS).map(([k, v]) => [k, v.label])), codes: SHIFT_CODES, today: beirutToday() };
  }

  /* ----- GLA & occupancy — live unit records, every change logged with an effective date ----- */
  if (p === "gla/get") {
    await glaSeed(env, site);
    const [units, last, count, base] = await Promise.all([
      env.DB.prepare("SELECT * FROM gla_units WHERE site = ? AND active = 1 ORDER BY seq, id").bind(site).all(),
      env.DB.prepare("SELECT MAX(eff_date) AS d FROM gla_events WHERE site = ?").bind(site).first(),
      env.DB.prepare("SELECT COUNT(*) AS n FROM gla_events WHERE site = ?").bind(site).first(),
      env.DB.prepare("SELECT v FROM ops_settings WHERE site = ? AND k = 'gla_baseline'").bind(site).first()
    ]);
    if (!units.results.length) return { site, can, report: null };
    const baseline = base ? JSON.parse(base.v) : {};
    return { site, can, statuses: GLA_STATUS, sections: GLA_SECTIONS, report: { siteName: siteName(site), baseline,
      lastChange: last && last.d || "", changes: Number(count.n || 0), levels: glaLevels(units.results), units: units.results.map(glaUnitOut) } };
  }
  if (p === "gla/save" && method === "POST") {
    if (!can.gla) throw fail("Only the flagship's Manager, Senior Mall Supervisor or Supervisors can update the GLA", 403);
    await glaSeed(env, site);
    const eff = isDay(b.effDate) ? b.effDate : beirutToday();
    const note = s(b.note, 300);
    const u = b.unit || {};
    const next = { level: s(u.level, 20).trim(), code: s(u.code, 30).trim(), brand: s(u.brand, 120).trim(), status: GLA_STATUS.includes(u.status) ? u.status : "",
      section: GLA_SECTIONS.includes(u.section) ? u.section : "Leasing", dept: s(u.dept, 60).trim(), area: Math.max(0, Math.round(Number(u.area) * 100) / 100 || 0),
      contract_start: isDay(u.contractStart) ? u.contractStart : "" };
    if (next.status === "Reserved" && !next.contract_start) throw fail("Enter the contract start date for a reserved unit");
    if (!next.level || !next.code) throw fail("Level and unit code are required");
    if (!next.status) throw fail("Choose the status");
    if (next.status === "Vacant") next.brand = next.brand && !/^vacant$/i.test(next.brand) ? next.brand : "";
    else if (!next.brand) throw fail("Enter the brand for this unit");
    const id = Number(u.id) || 0, at = nowIso();
    if (id) {
      const cur = await env.DB.prepare("SELECT * FROM gla_units WHERE id = ? AND site = ? AND active = 1").bind(id, site).first();
      if (!cur) throw fail("Unit not found", 404);
      const before = {}, after = {};
      for (const k of ["level", "code", "brand", "status", "section", "dept", "area", "contract_start"]) if (String(cur[k] ?? "") !== String(next[k] ?? "")) { before[k] = cur[k]; after[k] = next[k]; }
      if (!Object.keys(after).length) return { id, changed: false };
      await env.DB.batch([
        env.DB.prepare("UPDATE gla_units SET level=?, code=?, brand=?, status=?, section=?, dept=?, area=?, contract_start=?, updated_at=?, updated_by=? WHERE id=?")
          .bind(next.level, next.code, next.brand, next.status, next.section, next.dept, next.area, next.contract_start, at, me.full_name, id),
        env.DB.prepare(`INSERT INTO gla_events (site, unit_id, kind, eff_date, before, after, note, by_name, by_email, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)`)
          .bind(site, id, "update", eff, JSON.stringify(before), JSON.stringify(after), note, me.full_name, me.email, at)
      ]);
      await audit(env, { me, site, tool: "gla", ref: id, label: `${next.code} · ${next.brand || cur.brand}`, action: "edit", before, after });   // Change history feature
      if (after.status && ["Terminated", "Closed", "Open", "Reserved"].includes(after.status)) await raiseEvent(env, { site, app: "gla", tone: after.status === "Terminated" ? "warn" : "info",
        title: `${next.brand || cur.brand || next.code} · ${after.status}`, body: `${siteName(site)} · ${next.level} ${next.code} · effective ${fmtDay(eff)} · by ${me.full_name}` });
      return { id, changed: true };
    }
    const dup = await env.DB.prepare("SELECT id FROM gla_units WHERE site = ? AND level = ? AND code = ? AND active = 1").bind(site, next.level, next.code).first();
    if (dup) throw fail(`Unit ${next.code} already exists on ${next.level}`);
    const seq = await env.DB.prepare("SELECT COALESCE(MAX(seq), 0) + 1 AS n FROM gla_units WHERE site = ?").bind(site).first();
    const r = await env.DB.prepare(`INSERT INTO gla_units (site, level, code, brand, status, section, dept, area, contract_start, seq, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(site, next.level, next.code, next.brand, next.status, next.section, next.dept, next.area, next.contract_start, seq.n, at, me.full_name).run();
    await env.DB.prepare(`INSERT INTO gla_events (site, unit_id, kind, eff_date, before, after, note, by_name, by_email, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)`)
      .bind(site, r.meta.last_row_id, "add", eff, "{}", JSON.stringify(next), note, me.full_name, me.email, at).run();
    await audit(env, { me, site, tool: "gla", ref: r.meta.last_row_id, label: `${next.code} · ${next.brand}`, action: "add", after: next });   // Change history feature
    return { id: r.meta.last_row_id, added: true };
  }
  if (p === "gla/remove" && method === "POST") {
    if (!can.gla) throw fail("Not allowed", 403);
    const cur = await env.DB.prepare("SELECT * FROM gla_units WHERE id = ? AND site = ? AND active = 1").bind(Number(b.id) || 0, site).first();
    if (!cur) throw fail("Unit not found", 404);
    const eff = isDay(b.effDate) ? b.effDate : beirutToday(), at = nowIso();
    await env.DB.batch([
      env.DB.prepare("UPDATE gla_units SET active = 0, updated_at = ?, updated_by = ? WHERE id = ?").bind(at, me.full_name, cur.id),
      env.DB.prepare(`INSERT INTO gla_events (site, unit_id, kind, eff_date, before, after, note, by_name, by_email, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)`)
        .bind(site, cur.id, "remove", eff, JSON.stringify(glaUnitOut(cur)), "{}", s(b.note, 300), me.full_name, me.email, at)
    ]);
    await audit(env, { me, site, tool: "gla", ref: cur.id, label: `${cur.code} · ${cur.brand}`, action: "delete", before: { level: cur.level, code: cur.code, brand: cur.brand, status: cur.status } });   // Change history feature
    return { removed: true };
  }
  if (p === "gla/history") {
    const from = isDay(q("from")) ? q("from") : "0000-00-00", to = isDay(q("to")) ? q("to") : "9999-12-31";
    const { results } = await env.DB.prepare(
      `SELECT e.*, u.level AS u_level, u.code AS u_code, u.brand AS u_brand FROM gla_events e LEFT JOIN gla_units u ON u.id = e.unit_id
        WHERE e.site = ? AND e.eff_date BETWEEN ? AND ? ORDER BY e.eff_date DESC, e.id DESC LIMIT 500`).bind(site, from, to).all();
    return { can, events: (results || []).map(e => ({ id: e.id, unitId: e.unit_id, kind: e.kind, effDate: e.eff_date,
      before: JSON.parse(e.before || "{}"), after: JSON.parse(e.after || "{}"), note: e.note, by: e.by_name, createdAt: e.created_at,
      dateEditedAt: e.date_edited_at, dateEditedBy: e.date_edited_by, unit: { level: e.u_level, code: e.u_code, brand: e.u_brand } })) };
  }
  if (p === "gla/eventdate" && method === "POST") {
    if (!can.gla) throw fail("Not allowed", 403);
    if (!isDay(b.effDate)) throw fail("Choose a date");
    const r = await env.DB.prepare("UPDATE gla_events SET eff_date = ?, date_edited_at = ?, date_edited_by = ? WHERE id = ? AND site = ?")
      .bind(b.effDate, nowIso(), me.full_name, Number(b.id) || 0, site).run();
    if (!r.meta.changes) throw fail("Change not found", 404);
    return { saved: true };
  }
  /* The GLA as it stood on a given date — for the executive report */
  if (p === "gla/asof") {
    const day = isDay(q("date")) ? q("date") : beirutToday();
    return { site, date: day, units: await glaAsOf(env, site, day) };
  }

  /* ----- End of Day report ----- */
  if (p === "eod") return eodReport(env, me, site, isDay(q("date")) ? q("date") : beirutToday());

  /* ----- Mall Layouts feature (modules/layouts.js) ----- */
  if (p === "layouts/hot") { if (!canSite(me, site) || isWarehouse(me) || me.role === "SECURITY" || me.role === "TECHNICAL") throw fail("Not allowed", 403);
    return hotspots(env, site, url, { today: beirutToday, pullDay, snagBase: CONNECTORS.snaglist.base }); }   // Hotspot map on the layouts
  if (p.startsWith("layouts/")) return layoutsRoute(env, p, method, b, url, { site, can, me, now: nowIso,
    canFurn: !!can.layouts || isFull(me) || (me.role === "SUPERVISOR" && me.position !== "WH") });   // bins & benches: the operations team

  /* ----- Property Details feature (modules/property.js) ----- */
  if (p.startsWith("property/")) return propertyRoute(env, p, method, b, url, { site, can, me, now: nowIso, isAdmin: me.role === "ADMIN" || me.role === "ADVISOR" });

  /* ----- Reminders feature (modules/reminders.js) ----- */
  if (p.startsWith("reminders/")) return remindersRoute(env, p, method, b, url, { site, can, me, now: nowIso, raiseEvent, pullDay });

  /* ----- Executive Report feature (modules/exec.js) ----- */
  if (p.startsWith("exec/")) return execRoute(env, p, method, b, url, { site, can, me, now: nowIso, siteName, glaAsOf,
    sites: sitesMap(me) });

  if (p === "tdash/items") {   // Tenant Dashboard: which pages this user has
    return { items: { t360: roleAllows(me, "tenant360"), compliance: roleAllows(me, "compliance"), sales: roleAllows(me, "sales"), portal: roleAllows(me, "portal"),
      tpdb: roleAllows(me, "tpdb"), mkt: roleAllows(me, "mkt"), memo: roleAllows(me, "memo") }, me: { name: me.full_name, position: posLabel(me.position, me.site_code) || ROLES[me.role] || me.role } };
  }
  if (p === "perf/summary") {   // Performance Dashboard (Nov 2026): one page for Performance + Monthly Pack + Executive Report + Snaglist Report — which pages this user has, and each flagship's status
    const lead = ["ADMIN", "ADVISOR", "DIRECTOR", "CDSO"].includes(me.role);
    const L = sitesOf(me), ctxL = { me, sitesOf, siteName, pullDay, today: beirutToday };
    const F = (await Promise.all(L.map(s => siteOverview(env, s, ctxL, beirutToday().slice(0, 7)).catch(() => null)))).filter(Boolean);
    return { today: beirutToday(), me: { name: me.full_name, role: me.role, position: posLabel(me.position, me.site_code) || ROLES[me.role] || me.role }, sites: sitesMap(me),
      items: { status: lead && roleAllows(me, "leadership"), restroom: roleAllows(me, "restroom") || lead, soft: lead && roleAllows(me, "leadership"), lpack: lead && roleAllows(me, "leadership"), pack: roleAllows(me, "pack"),
        snag: roleAllows(me, "snagreport") && (isFull(me) || (me.role === "SUPERVISOR" && me.position === "SMS")), accuracy: roleAllows(me, "accuracy") || lead },
      flagships: await Promise.all(F.map(async f => ({ site: f.site, name: f.siteName, light: f.light, attention: f.attention, occupancy: f.gla.occupancy, vacantUnits: f.gla.vacantUnits, fitout: f.gla.fitout,
        active: f.gla.active, trend: f.trend.map(t => ({ day: t.day, restroom: t.restroom, incidents: t.incidents })), checklists: f.mtd.checklists, compliance: f.mtd.compliance, accuracy: f.accuracy,
        restroomMonth: f.mtd.restroom, incidentsMonth: f.mtd.incidents, pirsOverdue: f.today ? f.today.pirsOverdue : null, repeatOffenders: f.mtd.repeatOffenders, violations: f.mtd.violations,
        ...(await perfExtra(env, f.site, beirutToday()).catch(() => ({}))) }))) ,
      items2: { reports: roleAllows(me, "reports"), exec: roleAllows(me, "exec"), footfall: roleAllows(me, "footfall") || lead, malfunctions: roleAllows(me, "malfunctions") || lead } };
  }
  if (p === "perf/restroom") {   // Performance Dashboard → Restroom Inspections (Nov 2026): the day's grid (restroom system) + the inspections (RR_DB) + 30-day history
    const lead = ["ADMIN", "ADVISOR", "DIRECTOR", "CDSO"].includes(me.role);
    if (!(roleAllows(me, "restroom") || lead)) throw fail("Restroom inspections are for the Mall Manager, the Operations Manager and leadership", 403);
    const L = sitesOf(me), one = L.includes(q("site")) ? q("site") : L[0], today = beirutToday(), day = isDay(q("day")) && q("day") <= today ? q("day") : today;
    if (!one) throw fail("No flagship on your account", 403);
    const RRN = { VRM: "verdun_mall", ACM: "achrafieh_mall", DBS: "dbayeh", VRS: "verdun_ds", ACS: "achrafieh_ds" }, f = RRN[one];
    const dayAdd = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
    const m0 = day.slice(0, 8) + "01", pm0 = dayAdd(m0, -1).slice(0, 8) + "01", pm1 = dayAdd(m0, -1);
    const rows = (st, ...b) => st.bind(...b).all().then(r => r.results || []).catch(() => []);
    const [grid, hist, flags, week, logs, mLogs] = await Promise.all([
      pullDay(env, "restroom", one, day),
      rows(env.DB.prepare("SELECT day, data FROM daily_stats WHERE site = ? AND day BETWEEN ? AND ? ORDER BY day"), one, pm0, day),
      Promise.all(L.map(s => (s === one ? Promise.resolve(null) : pullDay(env, "restroom", s, day)).then(r => ({ site: s, name: siteName(s), r })))),
      Promise.all([1, 2, 3, 4, 5, 6].map(i => pullDay(env, "restroom", one, dayAdd(day, -i)))),
      env.RR_DB && f ? rows(env.RR_DB.prepare("SELECT room_name, log_time, window_label, window_display, supervisor, role, comments, has_issues, equipment_issues, cleaning_issues FROM inspection_logs WHERE flagship = ? AND log_date = ? ORDER BY log_time"), f, day) : [],
      env.RR_DB && f ? rows(env.RR_DB.prepare("SELECT log_date, log_time, window_display, has_issues FROM inspection_logs WHERE flagship = ? AND log_date BETWEEN ? AND ?"), f, pm0, day) : []
    ]);
    const tot = g => g && !g.error && g.totals ? g.totals : null;
    /* missed per role and per room (closed windows without a check) */
    const missedOf = g => { const out = { ops: 0, usm: 0, rooms: {} }; if (!g || g.error) return out;
      for (const w of g.windows || []) if (w.state === "closed") for (const r of g.rooms || []) for (const role of ["ops", "usm"]) {
        if (!((g.grid || {})[`${r.id}|${w.id}`] || {})[role]) { out[role]++; out.rooms[r.name] = (out.rooms[r.name] || 0) + 1; } }
      return out; };
    const mt = missedOf(grid), mostMissed = {};
    for (const g of [grid, ...week]) for (const [k, v] of Object.entries(missedOf(g).rooms)) mostMissed[k] = (mostMissed[k] || 0) + v;
    const H = hist.map(h => { let d = {}; try { d = JSON.parse(h.data); } catch {} return { day: h.day, rr: d.restroom || null }; });
    const pctOf = list => { const a = list.reduce((x, h) => h.rr ? { d: x.d + (h.rr.done || 0), e: x.e + (h.rr.expected || 0) } : x, { d: 0, e: 0 }); return a.e ? Math.round(a.d * 1000 / a.e) / 10 : null; };
    const tt = tot(grid), dueNow = tt ? tt.done + tt.missed + (tt.inProgress || 0) : 0;
    const month = H.filter(h => h.day >= m0 && h.day < day), monthPct = pctOf(month.concat(tt ? [{ rr: { done: tt.done, expected: tt.done + tt.missed } }] : [])), lastPct = pctOf(H.filter(h => h.day >= pm0 && h.day <= pm1));
    /* average delay after the window opens (minutes), this month */
    const mins = t => { const m = /(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? +m[1] * 60 + +m[2] : null; };
    const dl = mLogs.filter(l => l.log_date >= m0).map(l => { const a = mins(l.log_time), b = mins(l.window_display); return a != null && b != null && a >= b && a - b < 240 ? a - b : null; }).filter(x => x != null);
    const issues = logs.filter(l => l.has_issues).map(l => { let a = []; try { a = [...JSON.parse(l.equipment_issues || "[]"), ...JSON.parse(l.cleaning_issues || "[]")]; } catch {}
      return { room: l.room_name, time: String(l.log_time || "").slice(0, 5), by: l.supervisor, role: l.role === "ops" ? "OPS" : "Soft services", what: a.map(String).slice(0, 6), note: l.comments || "" }; });
    const kinds = {}; issues.forEach(i => i.what.forEach(w => kinds[w] = (kinds[w] || 0) + 1));
    return { site: one, siteName: siteName(one), day, today, sites: sitesMap(me), grid: grid && !grid.error ? { windows: grid.windows, rooms: grid.rooms, grid: grid.grid } : null, gridError: grid && grid.error ? grid.error : "",
      totals: tt ? { done: tt.done, missed: tt.missed, issues: tt.issues, expectedDay: tt.expectedDay, dueNow } : null, missedOps: mt.ops, missedSS: mt.usm,
      monthPct, lastPct, delay: dl.length ? Math.round(dl.reduce((a, b) => a + b, 0) / dl.length) : null, issues, kinds: Object.entries(kinds).sort((a, b) => b[1] - a[1]).slice(0, 4),
      mostMissed: Object.entries(mostMissed).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([room, n]) => ({ room, n })),
      trend: H.filter(h => h.day > dayAdd(day, -30) && h.day < day).map(h => ({ day: h.day, pct: h.rr && h.rr.expected ? Math.round(h.rr.done * 100 / h.rr.expected) : null })).concat(tt ? [{ day, pct: tt.done + tt.missed ? Math.round(tt.done * 100 / (tt.done + tt.missed)) : null }] : []),
      flagships: flags.map(x => { const t = x.site === one ? tt : tot(x.r); return { site: x.site, name: x.name, pct: t && t.done + t.missed ? Math.round(t.done * 100 / (t.done + t.missed)) : null, done: t ? t.done : null, missed: t ? t.missed : null }; }) };
  }
  if (p.startsWith("lead/")) return leadershipRoute(env, p, method, b, url, { me, sitesOf, siteName, pullDay, today: beirutToday });   // Leadership dashboards feature
  /* ----- Tenant Management feature (modules/tenants.js) ----- */
  if (p.startsWith("tm/") || p === "compliance" || p.startsWith("fitout")) return tenantsRoute(env, p, method, b, url, { site, can, me, now: nowIso,
    isAdmin: me.role === "ADMIN", siteName, raiseEvent, today: beirutToday, sites: sitesMap(me), position: posLabel(me.position, me.site_code) || ROLES[me.role] });

  /* ----- Data Accuracy Score feature (modules/accuracy.js) ----- */
  /* ----- Tenants Directory feature (modules/directory.js) ----- */
  /* ----- Tenant Works Forms feature (modules/works.js) ----- */
  /* ----- Operations Calendar · Evacuation Plan · Change history (modules/calendar.js, evac.js, history.js) ----- */
  const auditMe = (e, x) => audit(e, { me, ...x });
  if (p.startsWith("cal/")) return calendarRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, today: beirutToday, raiseEvent, audit: auditMe });
  if (p.startsWith("evac/")) return evacRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, audit: auditMe, glaSeed: s => glaSeed(env, s) });
  if (p.startsWith("schedmail/")) return schedMailRoute(env, p, method, b, url, { site, me, canSite, isFull, siteStaff, schedStaff, POSITIONS, SHIFT_CODES, posLabel, ROLES, siteName,
    relay, raiseEvent, now: nowIso, today: beirutToday, audit: auditMe });   // Weekly schedule email
  if (p === "snag/report") {   // Snaglist consolidated report (all flagships)
    if (!(isFull(me) || (me.role === "SUPERVISOR" && me.position === "SMS"))) throw fail("Management and Senior Mall Supervisors only", 403);
    const to = isDay(q("to")) ? q("to") : beirutToday(), from = isDay(q("from")) ? q("from") : to.slice(0, 8) + "01";
    const R = await snagReport(env, CONNECTORS.snaglist.base, from, to);
    const mine = sitesOf(me); R.sites = R.sites.filter(s => mine.includes(s.site));
    return R;
  }
  if (p === "digest/preview") { const D = await digestFor(env, me, DIGEST_DEPS); return { count: D.count, on: me.weekly_digest !== 0, html: digestHtml(me, D, HUB_URL) }; }   // Weekly digest per person
  if (p === "digest/set" && method === "POST") { await env.DB.prepare("UPDATE users SET weekly_digest = ? WHERE email = ?").bind(b.on ? 1 : 0, me.email).run(); return { on: !!b.on }; }
  if (p.startsWith("tr/")) return trainingRoute(env, p, method, b, url, { site, me, can, now: nowIso, today: beirutToday, siteName, staff: siteStaff, posKey: accessKey });   // Training tracker
  if (p.startsWith("cl/")) return cleaningRoute(env, p, method, b, url, { site, me, can, now: nowIso, siteName });   // Cleaning headcount control
  if (p.startsWith("memo/")) return memoRoute(env, p, method, b, url, { ...PM_DEPS, me, canSite, raiseEvent, isOps: u => u.role==="ADMIN"||isFull(u)||(u.role==="SUPERVISOR"&&u.position!=="WH") });   // Memo (modules/memo.js)
  if (p.startsWith("mk/")) return mkRoute(env, p, method, b, url, { ...PM_DEPS, me, canSite, raiseEvent, isOps: u => u.role==="ADMIN"||isFull(u)||(u.role==="SUPERVISOR"&&u.position!=="WH") });   // Marketing Participation (modules/mkt.js)
  if (p.startsWith("qc/")) return qcRoute(env, p, method, b, url, { me, SITES, sitesOf, allows: (u, a) => roleAllows(u, a), today: beirutToday, now: nowIso, posLabel, raiseEvent });   // QC Snaglists (modules/qc.js)
  if (p.startsWith("pm/")) return pmRoute(env, p, method, b, url, { ...PM_DEPS, site, me, canSite, raiseEvent,   // Preventive Maintenance (modules/pm.js)
    isOps: u => u.role === "ADMIN" || isFull(u) || (u.role === "SUPERVISOR" && u.position !== "WH"), isBoss: u => u.role === "ADMIN" || isFull(u) });
  if (p.startsWith("tl/")) return tlRoute(env, p, method, b, url, { site, me, canSite, siteName, now: nowIso,   // Tenant List (modules/tlist.js)
    isOps: u => u.role === "ADMIN" || isFull(u) || (u.role === "SUPERVISOR" && u.position !== "WH") });
  if (p.startsWith("kb/")) return keyboxRoute(env, p, method, b, url, { site, me, canSite, siteName, audit: auditMe,   // Key Box (modules/keybox.js)
    isOps: u => u.role === "ADMIN" || isFull(u) || u.role === "SECURITY" || (u.role === "SUPERVISOR" && u.position !== "WH") });
  if (p.startsWith("ind/")) {   // Operations Induction (modules/induction.js)
    if (!roleAllows(me, "induction")) throw fail("Not allowed", 403);   // testing: open to everyone
    return inductionRoute(env, p, method, b, url, { site, me, canSite, siteName, now: nowIso, canEdit: isFull(me) || (me.role === "SUPERVISOR" && me.position === "SMS"),
      team: async s2 => { const { results } = await env.DB.prepare("SELECT email, full_name, role, position, site_code, sites, photo_at FROM users WHERE active = 1 AND role IN ('MANAGER','SUPERVISOR','SECURITY','ADVISOR','DIRECTOR','CDSO')").all();
        const rk = u => ({ ADVISOR: -10, DIRECTOR: -9, CDSO: -8 })[u.role] ?? ((TITLES[u.position] || POSITIONS[u.position] || {}).rank ?? 6);
        return (results || []).filter(u => sitesOf(u).includes(s2)).map(u => ({ email: u.email, name: u.full_name, role: u.role, pos: posLabel(u.position, u.site_code) || ROLES[u.role] || u.role,
          code: u.position || "", rank: rk(u), photoAt: u.photo_at || "", leader: ["ADVISOR", "DIRECTOR", "CDSO"].includes(u.role) })).sort((a, b2) => a.rank - b2.rank || a.name.localeCompare(b2.name)); } });
  }
  if (p.startsWith("crm/")) {   // CRM handhelds sheet (modules/crm.js)
    if (!roleAllows(me, "crm") || isWarehouse(me)) throw fail("Not allowed", 403);
    return crmRoute(env, p, method, b, url, { site, me, now: nowIso, canEdit: isFull(me) || (me.role === "SUPERVISOR" && me.position !== "WH"), glaSeed: s2 => glaSeed(env, s2) });
  }
  if (p.startsWith("cc/")) {   // Cleaning Control: the cleaning company's work against the schedule (modules/cleanctl.js)
    if (!roleAllows(me, "cleanctl")) throw fail("Not allowed", 403);   // testing: open to everyone
    return ccHubRoute(env, p, method, b, url, { site, me, can, now: nowIso, canManage: isFull(me) || (me.role === "SUPERVISOR" && me.position !== "WH") });
  }
  if (p.startsWith("mf/")) return malfunctionsRoute(env, p, method, b, url, { site, me, can, now: nowIso, raiseEvent, siteName });   // Malfunction Records
  if (p === "find") return findRoute(env, url, { sites: sitesOf(me), siteName });   // Hub search across content
  if (p.startsWith("t360/")) return t360Route(env, p, method, b, url, { me, site, siteName, SITES, today: beirutToday, canSales: roleAllows(me, "sales") });   // Tenant 360
  if (p.startsWith("portal/")) return portalRoute(env, p, method, b, url, { me, SITES, canSite, sitesOf, full: isFull, now: nowIso, today: beirutToday, audit: auditMe });   // Tenant portal follow-up
  if (p.startsWith("contracts/")) return contractsRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, today: beirutToday, audit: auditMe });   // Contracts near ending
  if (p.startsWith("patrol/")) return patrolRoute(env, p, method, b, url, { site, me, can, canSite, full: isFull(me), now: nowIso, today: beirutToday, raiseEvent, siteName, hubUrl: HUB_URL });   // Security Patrol
  if (p.startsWith("qp/")) return qpRoute(env, p, method, b, url, { site, me, can, canSite, now: nowIso, today: beirutToday, raiseEvent, siteName, hubUrl: HUB_URL });   // Quick Access Pass
  if (p.startsWith("ff/")) {   // Footfall (modules/footfall.js)
    if (isWarehouse(me) || me.role === "SECURITY" || !roleAllows(me, "footfall")) throw fail("Not allowed", 403);
    return ffRoute(env, p, method, b, url, { me, SITES, sitesOf, today: beirutToday, hour: beirutHour, outlookSend: outlookSendG, raiseEvent, audit, hubUrl: HUB_URL });
  }
  if (p.startsWith("cleaners/")) {   // Cleaner Access (modules/cleaners.js)
    if (isWarehouse(me)) throw fail("Not allowed", 403);
    return cleanRoute(env, p, method, b, url, { me, SITES, sitesOf, canSite, today: beirutToday, opsGroups, outlookSend: outlookSendG, raiseEvent, audit, hubUrl: HUB_URL });
  }
  if (p === "gate/cleaner" || p === "gate/cleaner-in") {   // the Loading Gate page inside the hub: a cleaner badge
    if (!canSite(me, site) || isWarehouse(me)) throw fail("Not allowed", 403);
    return cleanGate(env, p.slice(5), method, b, url, { site, agent: me.full_name, device: "Hub", SITES, today: beirutToday });
  }
  if (p.startsWith("gate/")) return gateRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, today: beirutToday, raiseEvent, markHandover: gateMarkHandover });   // Loading Gate feature
  if (p.startsWith("con/")) return contractorsRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, today: beirutToday, raiseEvent, audit: auditMe });   // Contractors feature
  if (p.startsWith("proj/")) return projectsRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, today: beirutToday, raiseEvent, audit: auditMe });   // Projects feature
  if (p === "today") return todayRoute(env, { site, me, canSite, isFull, schedStaff, siteName, pullDay, sites: sitesMap(me), today: beirutToday,
    hm: () => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()).replace(/^24/, "00") });   // Day to Day Operations
  if (p === "pack") return packRoute(env, p, method, b, url, { site, me, canSite, siteName, pullDay, today: beirutToday, now: nowIso });   // Monthly operations pack
  if (p.startsWith("performance/")) return performanceRoute(env, p, method, b, url, { site, me, canSite, siteName, pullDay, today: beirutToday, now: nowIso, sitesOf, SITES });   // Reporting Hub
  if (p === "history") {
    if (!canSite(me, site)) throw fail("No access to this flagship", 403);
    return historyOf(env, String(q("tool")), String(q("ref")), site);
  }
  if (p.startsWith("works/")) return worksRoute(env, p, method, b, url, { site, me, full: isFull(me), canSite, now: nowIso, raiseEvent, SITES });
  if (p.startsWith("dir/")) return directoryRoute(env, p, method, b, url, { site, me, full: canSite(me, site) && isFull(me), sites: sitesOf(me),
    now: nowIso, siteName, origin: url.origin });

  if (p === "accuracy") return { ...(await accuracyRoute(env, p, method, b, url, { site, sites: sitesMap(me) })), can };

  /* ----- Budget (CAPEX / OPEX) feature (modules/budget.js) ----- */
  if (p.startsWith("budget/")) return budgetRoute(env, p, method, b, url, { site, can, me, now: nowIso });

  /* ----- Emergency Alert feature (modules/emergency.js) ----- */
  if (p.startsWith("emergency/")) return emergencyRoute(env, p, method, b, url, { site, can, me, now: nowIso, raiseEvent, sendPush, canSite: s => canSite(me, s), sites: sitesOf(me) });

  /* ----- Operations Forms feature (modules/forms.js) ----- */
  if (p.startsWith("forms/")) return formsRoute(env, p, method, b, url, { site, can, me, now: nowIso, today: beirutToday, raiseEvent, relay, siteName, chatPostTeam });   // ⚡ triggers: malfunction, notify, Team chat, email

  /* ----- tenant feedback ----- */
  if (p === "feedback/list") {
    const from = isDay(q("from")) ? q("from") : "0000-00-00", to = isDay(q("to")) ? q("to") : "9999-12-31";
    const { results } = await env.DB.prepare("SELECT * FROM tenant_feedback WHERE site = ? AND day BETWEEN ? AND ? ORDER BY day DESC, time DESC, id DESC LIMIT 2000")
      .bind(site, from, to).all();
    return { site, can, entries: (results || []).map(fbOut) };
  }
  if (p === "feedback/tenants") {
    const names = new Set();
    await glaSeed(env, site);
    const live = await env.DB.prepare("SELECT brand FROM gla_units WHERE site = ? AND active = 1 AND status IN ('Open','Closed','Fit-out') AND section != 'DS'").bind(site).all();
    for (const u of live.results || []) {
      const b = String(u.brand || "").trim();
      if (b && !/vacant|w\.?h\.?$|warehouse/i.test(b)) names.add(b);
    }
    const { results } = await env.DB.prepare("SELECT DISTINCT tenant FROM tenant_feedback WHERE site = ? ORDER BY tenant LIMIT 500").bind(site).all();
    (results || []).forEach(r => names.add(r.tenant));
    return { tenants: [...names].sort((a, b) => a.localeCompare(b)) };
  }
  if (p === "feedback/save" && method === "POST") {
    if (!can.feedback) throw fail("Not allowed", 403);
    const e = cleanFeedback(b.entry || {});
    const id = Number((b.entry || {}).id) || 0, at = nowIso();
    if (id) {
      const ex = await env.DB.prepare("SELECT * FROM tenant_feedback WHERE id = ? AND site = ?").bind(id, site).first();
      if (!ex) throw fail("Entry not found", 404);
      if (ex.created_by !== me.email && !can.feedbackAdmin) throw fail("Only the person who logged this entry or the flagship leads can change it", 403);
      await env.DB.prepare("UPDATE tenant_feedback SET tenant=?, day=?, time=?, category=?, description=?, action=?, action_desc=?, updated_at=? WHERE id=?")
        .bind(e.tenant, e.day, e.time, e.category, e.description, e.action, e.actionDesc, at, id).run();
      return { id };
    }
    const r = await env.DB.prepare(`INSERT INTO tenant_feedback (site, tenant, day, time, category, description, action, action_desc, created_by, created_name, created_at, updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`).bind(site, e.tenant, e.day, e.time, e.category, e.description, e.action, e.actionDesc, me.email, me.full_name, at, at).run();
    if (FEEDBACK.serious.includes(e.action)) await raiseEvent(env, { site, app: "feedback", tone: "warn",
      title: `${e.action} · ${e.tenant}`, body: `${siteName(site)} · ${e.category}${e.description ? " — " + e.description : ""}` });
    const repeat = await repeatCheck(env, site, e, raiseEvent, siteName).catch(() => null);   // Tenant Management: repeat offenders
    return { id: r.meta.last_row_id, repeat };
  }
  if (p === "feedback/delete" && method === "POST") {
    const ex = await env.DB.prepare("SELECT * FROM tenant_feedback WHERE id = ? AND site = ?").bind(Number(b.id) || 0, site).first();
    if (!ex) throw fail("Entry not found", 404);
    if (ex.created_by !== me.email && !can.feedbackAdmin) throw fail("Only the person who logged this entry or the flagship leads can delete it", 403);
    await env.DB.prepare("DELETE FROM tenant_feedback WHERE id = ?").bind(ex.id).run();
    return { deleted: true };
  }
  if (p === "feedback/import" && method === "POST") {
    if (!can.feedbackAdmin) throw fail("Only the flagship's Manager or Senior Mall Supervisor can import history", 403);
    const rows = (Array.isArray(b.entries) ? b.entries : []).slice(0, 3000);
    const existing = await env.DB.prepare("SELECT day, time, tenant, category, description FROM tenant_feedback WHERE site = ?").bind(site).all();
    const seen = new Set((existing.results || []).map(r => [r.day, r.time, r.tenant.toLowerCase(), r.category, r.description].join("|")));
    const at = nowIso(), ops = [], skipped = [];
    for (const raw of rows) {
      let e; try { e = cleanFeedback({ ...raw, description: FEEDBACK.categories[raw.category] && FEEDBACK.categories[raw.category].length && !FEEDBACK.categories[raw.category].includes(raw.description) ? "" : raw.description }); }
      catch (er) { skipped.push(er.message); continue; }
      const k = [e.day, e.time, e.tenant.toLowerCase(), e.category, e.description].join("|");
      if (seen.has(k)) continue; seen.add(k);
      ops.push(env.DB.prepare(`INSERT INTO tenant_feedback (site, tenant, day, time, category, description, action, action_desc, created_by, created_name, created_at, updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`).bind(site, e.tenant, e.day, e.time, e.category, e.description, e.action, e.actionDesc, me.email, `${me.full_name} (import)`, at, at));
    }
    for (let i = 0; i < ops.length; i += 90) await env.DB.batch(ops.slice(i, i + 90));
    return { imported: ops.length, skipped: skipped.length, reasons: [...new Set(skipped)].slice(0, 5) };
  }

  /* ----- CCTV team roster (Dec 2026, docs/FEATURE-cctv-schedule.md) -----
     Names only (no hub accounts), kept by the flagship's security; their shifts live in cctv_cells, keyed "cctv:<id>",
     so nothing else that reads the operations schedule (brief, today, emails, data explorer) sees them. */
  if (p === "cctv/staff" && method === "POST") {
    const team = ["lp", "sec"].includes(b.team) ? b.team : "cctv";   // Dec 2026: same roster for the Liban Park team and the Security Schedule
    const TN = { cctv: "CCTV team", lp: "Liban Park team", sec: "Security Schedule" };
    if (!can[team]) throw fail(`You can't change the ${TN[team]} of this flagship`, 403);
    await cctvTables(env);
    const op = String(b.op || ""), id = Number(b.id) || 0, name = String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 60);
    if (op === "add") { if (!name) throw fail("Type the name");
      const mx = await env.DB.prepare("SELECT COALESCE(MAX(sort), 0) AS m FROM cctv_staff WHERE site = ?").bind(site).first();
      await env.DB.prepare("INSERT INTO cctv_staff (site, name, sort, active, created_by, created_at, team) VALUES (?,?,?,1,?,?,?)").bind(site, name, Number(mx.m || 0) + 1, me.email, nowIso(), team).run(); }
    else if (op === "rename") { if (!name) throw fail("Type the name"); await env.DB.prepare("UPDATE cctv_staff SET name = ? WHERE id = ? AND site = ? AND team = ?").bind(name, id, site, team).run(); }
    else if (op === "remove") await env.DB.prepare("UPDATE cctv_staff SET active = 0 WHERE id = ? AND site = ? AND team = ?").bind(id, site, team).run();
    else if (op === "move") {
      const L = ((await env.DB.prepare("SELECT id FROM cctv_staff WHERE site = ? AND team = ? AND active = 1 ORDER BY sort, id").bind(site, team).all()).results || []).map(r => r.id);
      const i = L.indexOf(id), j = i + (Number(b.dir) < 0 ? -1 : 1);
      if (i >= 0 && j >= 0 && j < L.length) { [L[i], L[j]] = [L[j], L[i]]; await env.DB.batch(L.map((x, k) => env.DB.prepare("UPDATE cctv_staff SET sort = ? WHERE id = ?").bind(k + 1, x))); }
    } else throw fail("Unknown action");
    await audit(env, { me, site, tool: "schedule", ref: team, label: `${TN[team]} · ${op}${name ? " · " + name : ""}`, action: "update", changes: [] }).catch(() => {});
    return { team, list: await cctvStaff(env, site, team), cctv: team === "cctv" ? await cctvStaff(env, site) : undefined };
  }

  /* ----- schedule ----- */
  if (p === "schedule" && method === "GET") {
    const from = q("from"), to = q("to");
    if (!isDay(from) || !isDay(to)) throw fail("Choose a week");
    const [cells, notes] = await Promise.all([
      env.DB.prepare("SELECT day, email, val FROM sched_cells WHERE site = ? AND day BETWEEN ? AND ?").bind(site, from, to).all(),
      env.DB.prepare("SELECT day, note FROM sched_notes WHERE site = ? AND day BETWEEN ? AND ?").bind(site, from, to).all()
    ]);
    const staff = await schedStaff(env, site);   // order and sections set with "Arrange"
    await cctvTables(env);
    const cc = await env.DB.prepare("SELECT day, sid AS email, val FROM cctv_cells WHERE site = ? AND day BETWEEN ? AND ?").bind(site, from, to).all();
    return { site, staff, cctv: await cctvStaff(env, site), lp: await cctvStaff(env, site, "lp"), sec: await cctvStaff(env, site, "sec"), cells: (cells.results || []).concat(cc.results || []), notes: notes.results || [], can, groups: Object.fromEntries(Object.entries(POSITIONS).filter(([, v]) => !v.viewOnly).map(([k, v]) => [k, v.label])) };
  }
  if (p === "coverage" && method === "GET") {   // Supervisor coverage timeline (Upcoming - Testing): SMS / MS shifts of one week, read-only, everyone
    const from = q("from"), to = q("to");
    if (!isDay(from) || !isDay(to) || to < from) throw fail("Choose a week");
    const people = (await siteStaff(env, site)).filter(s => s.atSite && ["SMS", "MS"].includes(s.position)).map(s => ({ email: s.email, name: s.name, position: s.position, positionLabel: s.positionLabel }));
    const ids = new Set(people.map(s => s.email));
    const cells = ((await env.DB.prepare("SELECT day, email, val FROM sched_cells WHERE site = ? AND day BETWEEN ? AND ?").bind(site, from, to).all()).results || []).filter(c => ids.has(c.email));
    return { site, siteName: siteName(site), people, cells };
  }
  if (p === "schedule/order" && method === "POST") {   // Arrange: row order and section of each person (schedule only — the position in People & roles does not change)
    if (!can.schedule) throw fail("Only the flagship's Manager or Senior Mall Supervisor can arrange the schedule", 403);
    const ok = new Set((await siteStaff(env, site)).filter(s => s.atSite).map(s => s.email));
    const list = (Array.isArray(b.order) ? b.order : []).filter(o => ok.has(o.email)).slice(0, 200).map(o => ({ email: o.email, group: POSITIONS[o.group] && !POSITIONS[o.group].viewOnly ? o.group : "" }));
    await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)").bind("schedorder:" + site, JSON.stringify(list)).run();
    return { staff: await schedStaff(env, site) };
  }
  if (p === "schedule" && method === "POST") {
    const ownOnly = !can.schedule && can.scheduleOwn;   // a team member: only their own row, no day notes
    if (!can.schedule && !ownOnly && !can.cctv && !can.lp && !can.sec) throw fail("Only the flagship's Manager or Senior Mall Supervisor can edit the schedule", 403);
    const all = Array.isArray(b.cells) ? b.cells : [];
    const cctvIn = all.filter(c => /^(cctv|lp|sec):\d+$/.test(String(c.email || "")));   // CCTV and Liban Park teams
    b.cells = all.filter(c => !/^(cctv|lp|sec):/.test(String(c.email || "")));
    if (ownOnly) { b.cells = b.cells.filter(c => String(c.email || "").toLowerCase() === me.email.toLowerCase()); b.notes = []; }
    if (!can.schedule && !ownOnly) { b.cells = []; b.notes = []; }   // security: the CCTV team only
    const staff = new Set((await siteStaff(env, site)).filter(s => s.atSite).map(s => s.email));
    const ops = [];
    if (cctvIn.length) {
      await cctvTables(env);
      const ids = new Set([...(can.cctv ? await cctvStaff(env, site) : []), ...(can.lp ? await cctvStaff(env, site, "lp") : []), ...(can.sec ? await cctvStaff(env, site, "sec") : [])].map(x => x.email));
      if (cctvIn.some(c => !ids.has(c.email))) throw fail("You can only edit the team rosters you keep", 403);
      for (const c of cctvIn.slice(0, 800)) {
        if (!isDay(c.day) || !ids.has(c.email)) continue;
        const v = String(c.val || "");
        if (!v) ops.push(env.DB.prepare("DELETE FROM cctv_cells WHERE site = ? AND day = ? AND sid = ?").bind(site, c.day, c.email));
        else if (isShift(v) || SHIFT_CODES[v]) ops.push(env.DB.prepare(
          `INSERT INTO cctv_cells (site, day, sid, val, updated_by, updated_at) VALUES (?,?,?,?,?,?)
           ON CONFLICT(site, day, sid) DO UPDATE SET val = excluded.val, updated_by = excluded.updated_by, updated_at = excluded.updated_at`)
          .bind(site, c.day, c.email, v, me.email, nowIso()));
      }
    }
    for (const c of b.cells.slice(0, 800)) {
      if (!isDay(c.day) || !staff.has(c.email)) continue;
      const v = String(c.val || "");
      if (!v) ops.push(env.DB.prepare("DELETE FROM sched_cells WHERE site = ? AND day = ? AND email = ?").bind(site, c.day, c.email));
      else if (isShift(v) || SHIFT_CODES[v]) ops.push(env.DB.prepare(
        `INSERT INTO sched_cells (site, day, email, val, updated_by, updated_at) VALUES (?,?,?,?,?,?)
         ON CONFLICT(site, day, email) DO UPDATE SET val = excluded.val, updated_by = excluded.updated_by, updated_at = excluded.updated_at`)
        .bind(site, c.day, c.email, v, me.email, nowIso()));
    }
    for (const n of (Array.isArray(b.notes) ? b.notes : []).slice(0, 60)) {
      if (!isDay(n.day)) continue;
      const t = String(n.note || "").trim().slice(0, 120);
      ops.push(t ? env.DB.prepare("INSERT INTO sched_notes (site, day, note) VALUES (?,?,?) ON CONFLICT(site, day) DO UPDATE SET note = excluded.note").bind(site, n.day, t)
                 : env.DB.prepare("DELETE FROM sched_notes WHERE site = ? AND day = ?").bind(site, n.day));
    }
    for (let i = 0; i < ops.length; i += 90) await env.DB.batch(ops.slice(i, i + 90));
    if (b.announce) await raiseEvent(env, { site, app: "schedule", tone: "info",
      title: `Schedule updated · ${siteName(site)}`, body: `${b.announce} · by ${me.full_name}` });
    return { saved: ops.length };
  }

  /* ----- minutes of meeting ----- */
  if (p === "mom/list") {
    const { results } = await env.DB.prepare(
      `SELECT m.id, m.title, m.meet_date, m.status, m.participants, m.meeting_type,
              (SELECT COUNT(*) FROM mom_actions a WHERE a.meeting_id = m.id) AS actions,
              (SELECT COUNT(*) FROM mom_actions a WHERE a.meeting_id = m.id AND a.status = 'Open') AS open
         FROM mom_meetings m WHERE m.site = ? ORDER BY m.meet_date DESC, m.id DESC LIMIT 60`).bind(site).all();
    return { site, can, types: MEETING_TYPES, meetings: (results || []).map(r => ({ id: r.id, title: r.title, date: r.meet_date, status: r.status, type: r.meeting_type || "",
      attended: JSON.parse(r.participants || "[]").filter(x => x.attended).length, actions: r.actions, open: r.open })) };
  }
  if (p === "mom/new") {
    const last = await env.DB.prepare("SELECT id, meet_date FROM mom_meetings WHERE site = ? AND status = 'published' ORDER BY meet_date DESC LIMIT 1").bind(site).first();
    const carry = await env.DB.prepare("SELECT * FROM mom_actions WHERE site = ? AND status = 'Open' ORDER BY due = '', due, id").bind(site).all();
    const staff = await siteStaff(env, site);
    const today = beirutToday();
    return {
      types: MEETING_TYPES,
      meeting: { id: 0, site, type: MEETING_TYPES.includes(q("type")) ? q("type") : "", title: `ABC ${siteName(site)} - Minutes of Meeting`, date: today, weekNo: String(isoWeek(today)),
        location: `ABC ${siteName(site)} - Conference Room`, nextDate: "", lastDate: last ? last.meet_date : "",
        participants: staff.filter(s => s.atSite).map(s => ({ email: s.email, name: s.name, position: s.positionLabel, attended: false })),
        points: await getSetting(env, site, "agenda", []), preparedBy: me.full_name, preparedEmail: me.email, status: "draft" },
      actions: [], carried: (carry.results || []).map(actionOut), staff, can
    };
  }
  if (p === "mom/get") {
    const m = await env.DB.prepare("SELECT * FROM mom_meetings WHERE id = ?").bind(Number(q("id")) || 0).first();
    if (!m || !canSite(me, m.site)) throw fail("Meeting not found", 404);
    const [acts, carry] = await Promise.all([
      env.DB.prepare("SELECT * FROM mom_actions WHERE meeting_id = ? ORDER BY seq, id").bind(m.id).all(),
      env.DB.prepare("SELECT * FROM mom_actions WHERE site = ? AND status = 'Open' AND meeting_id != ? AND meeting_id IN (SELECT id FROM mom_meetings WHERE meet_date <= ?) ORDER BY due = '', due, id").bind(m.site, m.id, m.meet_date).all()
    ]);
    return { types: MEETING_TYPES, meeting: meetingOut(m), actions: (acts.results || []).map(actionOut), carried: (carry.results || []).map(actionOut),
      staff: await siteStaff(env, m.site), can: rights(me, m.site) };
  }
  if (p === "mom/save" && method === "POST") return saveMeeting(env, me, site, can, b);
  if (p === "mom/agenda" && method === "POST") {
    if (!can.mom) throw fail("Not allowed", 403);
    const items = (Array.isArray(b.points) ? b.points : []).map(x => String(x || "").trim().slice(0, 300)).filter(Boolean).slice(0, 40);
    await putSetting(env, site, "agenda", items);
    return { saved: items.length };
  }
  if (p === "mom/delete" && method === "POST") {
    if (!can.mom) throw fail("Not allowed", 403);
    const m = await env.DB.prepare("SELECT status FROM mom_meetings WHERE id = ? AND site = ?").bind(Number(b.id) || 0, site).first();
    if (!m) throw fail("Meeting not found", 404);
    if (m.status === "published" && me.role !== "ADMIN") throw fail("Published minutes can only be deleted by an administrator", 403);
    await env.DB.batch([env.DB.prepare("DELETE FROM mom_actions WHERE meeting_id = ?").bind(Number(b.id)),
                        env.DB.prepare("DELETE FROM mom_meetings WHERE id = ?").bind(Number(b.id))]);
    return { deleted: true };
  }
  if (p === "tasks") {
    const mine = q("mine") === "1";
    const { results } = await env.DB.prepare(
      `SELECT a.*, m.title AS meeting_title, m.meet_date FROM mom_actions a JOIN mom_meetings m ON m.id = a.meeting_id
        WHERE m.status = 'published' AND ${mine ? "a.owner_email = ?" : "a.site = ?"}
        ORDER BY a.status = 'Done', a.due = '', a.due, a.id LIMIT 300`).bind(mine ? me.email : site).all();
    return { tasks: (results || []).map(r => ({ ...actionOut(r), meetingTitle: r.meeting_title, meetingDate: r.meet_date })), can };
  }
  if (p === "tasks/status" && method === "POST") {
    const a = await env.DB.prepare("SELECT * FROM mom_actions WHERE id = ?").bind(Number(b.id) || 0).first();
    if (!a) throw fail("Task not found", 404);
    const r = rights(me, a.site);
    if (a.owner_email !== me.email && !r.mom) throw fail("Only the person responsible or the meeting organisers can update this task", 403);
    const done = b.status === "Done";
    await env.DB.prepare("UPDATE mom_actions SET status = ?, done_at = ? WHERE id = ?").bind(done ? "Done" : "Open", done ? nowIso() : "", a.id).run();
    return { id: a.id, status: done ? "Done" : "Open" };
  }

  /* ----- handover ----- */
  /* ----- shift handover — ONE shared handover per flagship per day; each shift hands it over to the next ----- */
  if (p === "handover/list") {
    const { results } = await env.DB.prepare(
      `SELECT id, day, shift, status, created_name, updated_name, submitted_at, received_by, received_at, updated_at, handoffs FROM handovers
       WHERE site = ? AND day >= ? AND day <= ? ORDER BY day DESC, id DESC LIMIT 400`).bind(site, isDay(q("from")) ? q("from") : "0000-00-00", isDay(q("to")) ? q("to") : "9999-12-31").all();
    return { site, can, handovers: (results || []).map(h => ({ ...h, handoffs: JSON.parse(h.handoffs || "[]") })) };
  }
  if (p === "handover/new") {
    const day = isDay(q("day")) ? q("day") : beirutToday();
    let same = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first();
    /* Repair (Oct 2026): before the fix, changing the date box re-dated the open handover. A handover whose hand-overs all
       happened before its day and that was created before its day was moved — it goes back to the day of its last hand-over. */
    if (same) {
      const hs = JSON.parse(same.handoffs || "[]"), dayOf = iso => { const p = beirutParts(new Date(iso)); return `${p.year}-${p.month}-${p.day}`; };
      const lastDay = hs.length ? hs.map(h => h.at ? dayOf(h.at) : "").filter(Boolean).sort().pop() : "";
      const madeDay = same.created_at ? dayOf(same.created_at) : "";
      if (lastDay && lastDay < day && madeDay && madeDay < day) {
        const busy = await env.DB.prepare("SELECT id FROM handovers WHERE site = ? AND day = ? AND id != ?").bind(site, lastDay, same.id).first();
        if (!busy) {
          await env.DB.prepare("UPDATE handovers SET day = ? WHERE id = ?").bind(lastDay, same.id).run();
          await raiseEvent(env, { site, app: "handover", tone: "info", title: `Handover of ${lastDay} put back on its own date`, body: `It had been moved to ${day}. ${day} starts from it.` }).catch(() => {});
          same = null;
        }
      }
    }
    const shiftInfo = { shifts: await handoverShifts(env, site), shiftNames: HO_SHIFTS, admin: me.role === "ADMIN", cctvMail: (await opsGroups(env))[site].pm, opsMail: (await opsGroups(env))[site].emails };
    if (same) return { handover: handoverOut(same), can, existing: true, ...shiftInfo };
    const last = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day < ? ORDER BY day DESC, id DESC LIMIT 1").bind(site, day).first()
      || await env.DB.prepare("SELECT * FROM handovers WHERE site = ? ORDER BY day DESC, id DESC LIMIT 1").bind(site).first();
    return { handover: { id: 0, site, day, shift: "DAY", status: "draft", handoffs: [],
      doc: carryHandover(last ? JSON.parse(last.doc) : null, day), createdName: me.full_name, from: last ? { day: last.day } : null }, can, ...shiftInfo };
  }
  /* Outlook add-in: add one line to the day's handover (creates the day's handover when there is none yet) */
  if (p === "handover/append" && method === "POST") {
    if (!can.handover) throw fail("Not allowed", 403);
    const day = isDay(b.day) ? b.day : beirutToday();
    const sec = ["today", "tomorrow", "ongoing", "upcoming"].includes(b.section) ? b.section : "today";
    const text = s(b.text, 500).trim();
    if (!text) throw fail("Write the handover line");
    let h = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first();
    const at = nowIso();
    const item = { text, cctv: !!b.cctv, done: false, date: sec === "upcoming" && isDay(b.date) ? b.date : "", src: "", req: "" };
    if (h) {
      const d = cleanHandover(JSON.parse(h.doc)); d[sec].push(item);
      await env.DB.prepare("UPDATE handovers SET doc = ?, updated_at = ?, updated_name = ? WHERE id = ?").bind(JSON.stringify(cleanHandover(d)), at, me.full_name, h.id).run();
    } else {
      const last = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day < ? ORDER BY day DESC, id DESC LIMIT 1").bind(site, day).first();
      const d = cleanHandover(carryHandover(last ? JSON.parse(last.doc) : null, day)); d[sec].push(item);
      const r = await env.DB.prepare(`INSERT INTO handovers (site, day, shift, doc, status, created_by, created_name, created_at, updated_at, updated_name, handoffs)
        VALUES (?,?,'DAY',?,'draft',?,?,?,?,?,'[]')`).bind(site, day, JSON.stringify(d), me.email, me.full_name, at, at, me.full_name).run();
      h = { id: r.meta.last_row_id };
    }
    return { id: h.id, day, section: sec };
  }
  if (p === "handover/get") {
    const h = await env.DB.prepare("SELECT * FROM handovers WHERE id = ?").bind(Number(q("id")) || 0).first();
    if (!h || !canSite(me, h.site)) throw fail("Handover not found", 404);
    return { handover: handoverOut(h), can: rights(me, h.site), shifts: await handoverShifts(env, h.site), shiftNames: HO_SHIFTS, admin: me.role === "ADMIN", cctvMail: (await opsGroups(env))[h.site].pm, opsMail: (await opsGroups(env))[h.site].emails };
  }
  if (p === "handover/shifts" && method === "POST") {   // administrators choose the flagship's handover shifts
    if (me.role !== "ADMIN") throw fail("Only an administrator can change the handover shifts", 403);
    const list = Object.keys(HO_SHIFTS).filter(c => (b.shifts || []).includes(c));
    if (!list.length) throw fail("Tick at least one shift");
    const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'hoshifts'").first();
    let g = {}; try { g = r ? JSON.parse(r.v) : {}; } catch {}
    g[site] = list;
    await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('hoshifts', ?)").bind(JSON.stringify(g)).run();
    return { shifts: list };
  }
  /* live rows for the Daily operations checklist tracker: AM / PM checklists and restroom inspections (OPS and S.S) */
  if (p === "handover/mailto") return handoverRecipients(env, site, q("shift") || "");   // who receives the handover email
  if (p === "handover/live") {
    const day = isDay(q("day")) ? q("day") : beirutToday();
    const [runs, rr, inc, fb] = await Promise.all([
      env.DB.prepare("SELECT form, status, done, total, issues, submitted_name, submitted_at, created_name, updated_at FROM form_runs WHERE site = ? AND day = ? AND form IN ('am','pm') ORDER BY id").bind(site, day).all().catch(() => ({ results: [] })),
      pullDay(env, "restroom", site, day), pullDay(env, "incidents", site, day),
      env.DB.prepare("SELECT tenant, time, category, description, action, action_desc, created_name FROM tenant_feedback WHERE site = ? AND day = ? ORDER BY time, id").bind(site, day).all().catch(() => ({ results: [] }))
    ]);
    /* the day's incident reports (no names — the handover is emailed to the whole group) and tenant feedback */
    const incidents = inc.error ? { error: inc.error } : { list: (inc.incidents || []).map(i => ({ ref: i.ref || "", time: i.time || "", type: i.type || "",
      severity: i.severity || "", status: i.status || "", location: i.location || i.where || "" })) };
    const feedback = (fb.results || []).map(f => ({ tenant: f.tenant, time: f.time, category: f.category, description: f.description,
      action: f.action, actionDesc: f.action_desc, by: f.created_name || "" }));
    const ck = f => { const r = (runs.results || []).find(x => x.form === f); return r ? { status: r.status, done: r.done, total: r.total, issues: r.issues,
      by: r.submitted_name || r.created_name, at: r.submitted_at || r.updated_at } : null; };
    let restroom = { error: rr.error || "" };
    if (!rr.error && rr.windows) {
      const rooms = rr.rooms || [];
      restroom = { rooms: rooms.length, windows: rr.windows.map(w => {
        let ops = 0, ss = 0; const by = { ops: new Set(), ss: new Set() };
        for (const r of rooms) { const c = (rr.grid || {})[`${r.id}|${w.id}`] || {}; if (c.ops) { ops++; c.ops.by && by.ops.add(c.ops.by); } if (c.usm) { ss++; c.usm.by && by.ss.add(c.usm.by); } }
        return { label: w.label, time: w.display || "", state: w.state, ops, ss, opsBy: [...by.ops], ssBy: [...by.ss] }; }),
        totals: rr.totals || null };
    }
    const calendar = await calendarDayEvents(env, site, day).catch(() => []);   // Operations Calendar feature: the day's marketing events
    const gate = await gateDay(env, site, day).catch(() => null);   // Loading Gate feature: approved in / rejected out at the loading area
    const hd = await env.DB.prepare("SELECT doc FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first().catch(() => null);
    let gateMarks = {}; try { gateMarks = hd ? gateMarksOf(JSON.parse(hd.doc || "{}")) : {}; } catch {}   // the open page shows new gate marks without reloading
    gateMarks = { ...gateMarks, ...(await gateScanMarks(env, site, day).catch(() => ({}))) };   // and approvals scanned before their REQ was imported
    const access = await accessLog(env, site, day, hd).catch(() => []);   // every contractor access of the day, flagged when no handover line covers it
    const cleaning = await ccHandover(env, site, day).catch(() => null);   // Cleaning Control: the cleaning schedule — done, missing, special tasks
    const cleaners = await cleanersCount(env, site, day);   // Cleaner Access: how many cleaners entered the mall today (number only)
    return { day, am: ck("am"), pm: ck("pm"), restroom, incidents, feedback, calendar, gate, gateMarks, access, cleaning, cleaners };
  }
  if (p === "handover/save" && method === "POST") {
    if (!can.handover) throw fail("Not allowed", 403);
    if (!isDay(b.day)) throw fail("Choose the handover date");
    let id = Number(b.id) || 0, merged = false;
    let incoming = cleanHandover(b.doc || {});
    if (id) {
      const cur = await env.DB.prepare("SELECT doc, updated_at FROM handovers WHERE id = ? AND site = ?").bind(id, site).first().catch(() => null);
      if (cur) {
        const C = cleanHandover(JSON.parse(cur.doc || "{}"));
        /* Live handover: someone else (or the loading gate) saved since this page loaded it → merge line by line instead of overwriting */
        if (b.base && b.baseDoc && cur.updated_at !== b.base) { incoming = mergeHandover(cleanHandover(b.baseDoc), C, incoming); merged = true; }
        keepGateMarks(C, incoming);   // Loading Gate feature: a page opened before a scan must not wipe the gate's "✓ Attended / ✕ Refused" marks
      }
    }
    if (await fillGateMarks(env, site, b.day, incoming).catch(() => 0)) merged = true;   // approvals scanned at the gate before the REQ was in the handover → the page takes the marked copy
    const doc = JSON.stringify(incoming);
    if (doc.length > 60000) throw fail("This handover is too long — remove finished items");
    const at = nowIso();
    if (id) { const own = await env.DB.prepare("SELECT day FROM handovers WHERE id = ?").bind(id).first(); if (own) b.day = own.day; }
    const other = await env.DB.prepare("SELECT id FROM handovers WHERE site = ? AND day = ? AND id != ? LIMIT 1").bind(site, b.day, id).first();
    if (other) throw fail("There is already a handover for this day — open it from the list and continue there", 409, { id: other.id });
    if (id) {
      const h = await env.DB.prepare("SELECT site FROM handovers WHERE id = ?").bind(id).first();
      if (!h || h.site !== site) throw fail("Handover not found", 404);
      /* the day of a saved handover never changes (changing the date on the page opens that day's handover instead) */
      await env.DB.prepare("UPDATE handovers SET shift = 'DAY', doc = ?, updated_at = ?, updated_name = ? WHERE id = ?").bind(doc, at, me.full_name, id).run();
    } else {
      const r = await env.DB.prepare(`INSERT INTO handovers (site, day, shift, doc, status, created_by, created_name, created_at, updated_at, updated_name, handoffs)
        VALUES (?,?,'DAY',?,'draft',?,?,?,?,?,'[]')`).bind(site, b.day, doc, me.email, me.full_name, at, at, me.full_name).run();
      id = r.meta.last_row_id;
    }
    if (b.submit) {
      const cur = await env.DB.prepare("SELECT handoffs FROM handovers WHERE id = ?").bind(id).first();
      const shifts = await handoverShifts(env, site);
      const shift = shifts.includes(b.shift) ? b.shift : "";
      const L = JSON.parse(cur.handoffs || "[]"); L.push({ by: me.full_name, email: me.email, at, shift, receivedBy: "", receivedAt: "" });
      await env.DB.prepare("UPDATE handovers SET status = 'submitted', submitted_at = ?, received_by = '', received_at = '', handoffs = ? WHERE id = ?")
        .bind(at, JSON.stringify(L.slice(-12)), id).run();
      const d = JSON.parse(doc);
      const cctv = [...d.ongoing, ...d.today, ...d.tomorrow].filter(x => x.cctv && !x.done).length;
      await raiseEvent(env, { site, app: "handover", tone: cctv ? "warn" : "info",
        title: `${shift ? HO_SHIFTS[shift] + " handover" : "Handover"} ready to receive · ${b.day}`,
        body: `${siteName(site)} · handed over by ${me.full_name} · ${d.today.length} today, ${d.ongoing.filter(x => !x.done).length} ongoing${cctv ? ` · ${cctv} ATT CCTV` : ""}` });
      /* the "handover submitted" reminders for this shift are done */
      if (shift && b.day === beirutToday()) await reminderDone(env, site, "handover", p => p.shift === shift && p.stage !== "received", `${HO_SHIFTS[shift]} handover submitted by ${me.full_name}`, at);
      /* ABC Operations Groups: email the handover to the flagship group + its managers */
      let mail = null;
      if (b.mail && b.mail.html) {
        const R = await handoverRecipients(env, site, shift);
        if (!R.auto) mail = { sent: false, skipped: true };
        else if (!R.relay) mail = { sent: false, error: "Mail relay not set up" };
        else if (!R.to.length) mail = { sent: false, error: "No group email or manager for this flagship" };
        else {
          const html = String(b.mail.html).slice(0, 250000), subject = String(b.mail.subject || `ABC ${siteName(site)} | Handover ${b.day}`).slice(0, 200);
          const r = await relay(env, { kind: "handover", site, from: me.email, to: R.to, cc: R.cc, replyTo: me.email, subject, html });
          mail = r.ok ? { sent: true, to: R.to, cc: R.cc, at: nowIso() } : { sent: false, error: r.error };
        }
        const L2 = JSON.parse((await env.DB.prepare("SELECT handoffs FROM handovers WHERE id = ?").bind(id).first()).handoffs || "[]");
        if (L2.length) { L2[L2.length - 1].mail = mail; await env.DB.prepare("UPDATE handovers SET handoffs = ? WHERE id = ?").bind(JSON.stringify(L2), id).run(); }
      }
      return { id, saved: true, mail, updatedAt: at, merged, doc: JSON.parse(doc) };
    }
    return { id, saved: true, updatedAt: at, merged, doc: JSON.parse(doc) };   // the page takes the merged copy as its new base
  }
  /* Live handover: the open page asks every 15 s whether anything changed (cheap: no document unless it did) */
  if (p === "handover/poll") {
    const h = await env.DB.prepare("SELECT * FROM handovers WHERE id = ?").bind(Number(q("id")) || 0).first();
    if (!h || !canSite(me, h.site)) throw fail("Handover not found", 404);
    if (h.updated_at === q("since") && String(h.handoffs || "").length === Number(q("hl") || -1)) return { changed: false };
    return { changed: true, handover: handoverOut(h), hl: String(h.handoffs || "").length };
  }
  if (p === "handover/receive" && method === "POST") {
    const h = await env.DB.prepare("SELECT * FROM handovers WHERE id = ?").bind(Number(b.id) || 0).first();
    if (!h || !canSite(me, h.site)) throw fail("Handover not found", 404);
    if (h.status !== "submitted") throw fail("This handover has not been handed over yet");
    const at = nowIso(), L = JSON.parse(h.handoffs || "[]"), lastH = L[L.length - 1];
    if (lastH) { lastH.receivedBy = me.full_name; lastH.receivedAt = at; }
    await env.DB.prepare("UPDATE handovers SET received_by = ?, received_at = ?, handoffs = ? WHERE id = ?").bind(me.full_name, at, JSON.stringify(L), h.id).run();
    const to = lastH ? lastH.email : h.created_by;
    if (to && to !== me.email) await raiseEvent(env, { site: h.site, app: "handover", email: to, tone: "ok",
      title: "Your handover was received", body: `${h.day} · received by ${me.full_name}` });
    if (lastH && lastH.shift && h.day === beirutToday())
      await reminderDone(env, h.site, "handover", p => p.shift === lastH.shift && p.stage === "received", `${HO_SHIFTS[lastH.shift]} handover received by ${me.full_name}`, at);
    return { received: true };
  }
  if (p === "handover/delete" && method === "POST") {
    const h = await env.DB.prepare("SELECT * FROM handovers WHERE id = ?").bind(Number(b.id) || 0).first();
    if (!h || h.site !== site) throw fail("Handover not found", 404);
    if (h.status !== "draft" && me.role !== "ADMIN") throw fail("Only drafts can be deleted", 403);
    await env.DB.prepare("DELETE FROM handovers WHERE id = ?").bind(h.id).run();
    return { deleted: true };
  }
  throw fail("Unknown endpoint", 404);
}

function isoWeek(day) {
  const d = new Date(day + "T12:00:00Z");
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  return Math.ceil(((t - new Date(Date.UTC(t.getUTCFullYear(), 0, 1))) / 864e5 + 1) / 7);
}
/* MOM meeting types — asked when a meeting is created, kept for reports */
const MEETING_TYPES = ["Internal ABC Department", "Internal Operations Meeting", "Tenant Meeting", "Soft Services Meeting", "External Meeting"];
const meetingOut = m => ({ id: m.id, site: m.site, title: m.title, date: m.meet_date, weekNo: m.week_no, location: m.location, type: m.meeting_type || "",
  nextDate: m.next_date, lastDate: m.last_date, participants: JSON.parse(m.participants || "[]"), points: JSON.parse(m.points || "[]"),
  preparedBy: m.prepared_by, status: m.status, publishedAt: m.published_at, createdBy: m.created_by });
const actionOut = a => ({ id: a.id, meetingId: a.meeting_id, seq: a.seq, text: a.text, ownerEmail: a.owner_email,
  ownerName: a.owner_name, due: a.due, status: a.status, doneAt: a.done_at });

async function saveMeeting(env, me, site, can, b) {
  if (!can.mom) throw fail("Only the flagship's Manager, Senior Mall Supervisor or Supervisors can write minutes", 403);
  const m = b.meeting || {};
  if (!isDay(m.date)) throw fail("Choose the meeting date");
  const title = String(m.title || "").trim().slice(0, 160) || `ABC ${siteName(site)} - Minutes of Meeting`;
  const parts = (Array.isArray(m.participants) ? m.participants : []).slice(0, 80).map(x => ({
    email: String(x.email || "").slice(0, 120), name: String(x.name || "").trim().slice(0, 80),
    position: String(x.position || "").slice(0, 60), attended: !!x.attended })).filter(x => x.name);
  const points = (Array.isArray(m.points) ? m.points : []).map(x => String(x || "").trim().slice(0, 400)).filter(Boolean).slice(0, 60);
  const vals = [title, m.date, String(m.weekNo || "").slice(0, 10), String(m.location || "").slice(0, 160),
    isDay(m.nextDate) ? m.nextDate : "", isDay(m.lastDate) ? m.lastDate : "", JSON.stringify(parts), JSON.stringify(points),
    String(m.preparedBy || me.full_name).slice(0, 80), MEETING_TYPES.includes(m.type) ? m.type : ""];
  const at = nowIso();
  let id = Number(m.id) || 0;
  if (id) {
    const ex = await env.DB.prepare("SELECT site FROM mom_meetings WHERE id = ?").bind(id).first();
    if (!ex || ex.site !== site) throw fail("Meeting not found", 404);
    await env.DB.prepare(`UPDATE mom_meetings SET title=?, meet_date=?, week_no=?, location=?, next_date=?, last_date=?, participants=?, points=?, prepared_by=?, meeting_type=?, updated_at=? WHERE id=?`)
      .bind(...vals, at, id).run();
  } else {
    const r = await env.DB.prepare(`INSERT INTO mom_meetings (title, meet_date, week_no, location, next_date, last_date, participants, points, prepared_by, meeting_type, site, status, created_by, created_at, updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,'draft',?,?,?)`).bind(...vals, site, me.email, at, at).run();
    id = r.meta.last_row_id;
  }
  /* actions: replace this meeting's list, keeping ids so notifications are not repeated */
  const incoming = (Array.isArray(b.actions) ? b.actions : []).slice(0, 80)
    .map((a, i) => ({ id: Number(a.id) || 0, seq: i + 1, text: String(a.text || "").trim().slice(0, 400),
      ownerEmail: String(a.ownerEmail || "").slice(0, 120), ownerName: String(a.ownerName || "").trim().slice(0, 80),
      due: isDay(a.due) ? a.due : "", status: a.status === "Done" ? "Done" : "Open" })).filter(a => a.text);
  const existing = await env.DB.prepare("SELECT id FROM mom_actions WHERE meeting_id = ?").bind(id).all();
  const keep = new Set(incoming.filter(a => a.id).map(a => a.id));
  const ops = (existing.results || []).filter(r => !keep.has(r.id)).map(r => env.DB.prepare("DELETE FROM mom_actions WHERE id = ?").bind(r.id));
  for (const a of incoming) {
    if (a.id) ops.push(env.DB.prepare(`UPDATE mom_actions SET seq=?, text=?, owner_email=?, owner_name=?, due=?, status=?,
        done_at = CASE WHEN ? = 'Done' AND done_at = '' THEN ? WHEN ? = 'Open' THEN '' ELSE done_at END,
        notified_at = CASE WHEN owner_email != ? OR due != ? THEN '' ELSE notified_at END WHERE id=? AND meeting_id=?`)
      .bind(a.seq, a.text, a.ownerEmail, a.ownerName, a.due, a.status, a.status, at, a.status, a.ownerEmail, a.due, a.id, id));
    else ops.push(env.DB.prepare(`INSERT INTO mom_actions (meeting_id, site, seq, text, owner_email, owner_name, due, status, done_at, created_at)
        VALUES (?,?,?,?,?,?,?,?,?,?)`).bind(id, site, a.seq, a.text, a.ownerEmail, a.ownerName, a.due, a.status, a.status === "Done" ? at : "", at));
  }
  /* carried-forward items from earlier meetings: status only */
  for (const c of (Array.isArray(b.carried) ? b.carried : []).slice(0, 100)) {
    ops.push(env.DB.prepare("UPDATE mom_actions SET status = ?, done_at = CASE WHEN ? = 'Done' AND done_at = '' THEN ? ELSE done_at END WHERE id = ? AND site = ?")
      .bind(c.status === "Done" ? "Done" : "Open", c.status === "Done" ? "Done" : "Open", at, Number(c.id) || 0, site));
  }
  if (ops.length) await env.DB.batch(ops);

  let notified = 0;
  const publish = !!b.publish;
  const cur = await env.DB.prepare("SELECT status FROM mom_meetings WHERE id = ?").bind(id).first();
  if (publish && cur.status !== "published") {
    await env.DB.prepare("UPDATE mom_meetings SET status = 'published', published_at = ? WHERE id = ?").bind(at, id).run();
  }
  if (publish || cur.status === "published") {
    /* tell each responsible person once about each task (again if owner or deadline changes) */
    const { results } = await env.DB.prepare("SELECT * FROM mom_actions WHERE meeting_id = ? AND owner_email != '' AND notified_at = '' AND status = 'Open'").bind(id).all();
    for (const a of results || []) {
      await raiseEvent(env, { site, app: "mom", email: a.owner_email, tone: "warn",
        title: `New task from the meeting of ${fmtDay(m.date)}`,
        body: `${a.text}${a.due ? ` · due ${fmtDay(a.due)}` : ""}` });
      await env.DB.prepare("UPDATE mom_actions SET notified_at = ? WHERE id = ?").bind(at, a.id).run();
      notified++;
    }
    if (publish && !b.republish) await raiseEvent(env, { site, app: "mom", tone: "info",
      title: `Minutes published · ${fmtDay(m.date)}`, body: `${title} · ${incoming.length} action${incoming.length === 1 ? "" : "s"} · by ${me.full_name}` });
  }
  return { id, notified, status: publish ? "published" : cur.status };
}
const fmtDay = d => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short" }); } catch { return d; } };

/* Once a day at 09:00 Beirut: reminders for MOM tasks due tomorrow, today, or overdue */
async function taskReminders(env) {
  if (beirutHour() !== 9) return;
  const today = beirutToday();
  const claim = await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES (?, ?)").bind("tasks:" + today, nowIso()).run();
  if (!claim.meta || claim.meta.changes !== 1) return;
  const tomorrow = new Date(new Date(today + "T12:00:00Z").getTime() + 864e5).toISOString().slice(0, 10);
  const { results } = await env.DB.prepare(
    `SELECT a.* FROM mom_actions a JOIN mom_meetings m ON m.id = a.meeting_id
      WHERE m.status = 'published' AND a.status = 'Open' AND a.owner_email != '' AND a.due != '' AND a.due <= ?`).bind(tomorrow).all();
  for (const a of results || []) {
    const late = a.due < today;
    await raiseEvent(env, { site: a.site, app: "mom", email: a.owner_email, tone: late || a.due === today ? "alert" : "warn",
      title: late ? `Task overdue since ${fmtDay(a.due)}` : a.due === today ? "Task due today" : "Task due tomorrow",
      body: a.text });
  }
  await env.DB.prepare("DELETE FROM usage_log WHERE at < ?").bind(new Date(Date.now() - 400 * 864e5).toISOString()).run();
  await env.DB.prepare("DELETE FROM hub_events WHERE at < ?").bind(new Date(Date.now() - 60 * 864e5).toISOString()).run();
}

/* ----- handover document ----- */
const HANDOVER_SECTIONS = ["ongoing", "today", "tomorrow", "upcoming", "events", "checklists", "docs"];
function blankHandover() {
  return { ongoing: [], today: [], tomorrow: [], upcoming: [], events: [],
    checklists: [{ name: "Mall Opening and Closing Checklist", am: "", pm: "", note: "" }, { name: "Restrooms Checklist", am: "", pm: "", note: "" }],
    docs: [], notes: "" };
}
const s = (v, n) => String(v == null ? "" : v).slice(0, n);
/* Loading Gate feature: write the gate decision on the handover line of the same REQ
   ("… (REQ-009004) — ✓ Attended 23:58 · 3 workers"). Only the day's handover; a newer mark replaces the old one. */
const GATE_MARK = /\s+— (✓ Attended|✕ Refused at gate|→ Left)[^\n]*$/;
async function gateMarkHandover(env, site, day, req, mark) {
  const dg = String(req || "").replace(/\D/g, "");
  if (!dg || !mark) return false;
  const h = await env.DB.prepare("SELECT id, doc FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first();
  if (!h) return false;
  const d = cleanHandover(JSON.parse(h.doc || "{}"));
  let hit = 0;
  for (const k of ["today", "ongoing", "tomorrow"]) for (const x of d[k]) {
    const own = String(x.req || "").replace(/\D/g, "") === dg || new RegExp(`\\bREQ-?0*${dg.replace(/^0+/, "")}\\b`, "i").test(x.text);
    if (!own) continue;
    const base = x.text.replace(GATE_MARK, "");
    const keep = mark.startsWith("→ Left") ? (x.text.match(GATE_MARK) || [""])[0].replace(/ → left.*$/, "") : "";   // leaving keeps the "Attended" part
    x.text = (keep ? base + keep + " → left " + mark.replace(/^→ Left\s*/, "") : base + " — " + mark).slice(0, 500);
    hit++;
  }
  if (!hit) return false;
  await env.DB.prepare("UPDATE handovers SET doc = ?, updated_at = ?, updated_name = ? WHERE id = ?").bind(JSON.stringify(cleanHandover(d)), nowIso(), "Loading Gate", h.id).run();
  return true;
}
/* a handover line's REQ number: the imported REQ, or "REQ-008935" written in a line the team typed */
const reqKeyOf = x => { const d = String(x.req || "").replace(/\D/g, "") || ((String(x.text || "").match(/\bREQ-?(\d{3,})\b/i) || [])[1] || ""); return d.replace(/^0+/, ""); };
function gateMarksOf(doc) {   // { "8935": " — ✓ Attended 20:04 · 1 worker" } from a saved handover
  const marks = {};
  for (const k of ["today", "ongoing", "tomorrow"]) for (const x of (doc && doc[k]) || []) { const m = x.text && x.text.match(GATE_MARK), r = reqKeyOf(x); if (m && r) marks[r] = m[0]; }
  return marks;
}
/* A request approved (and scanned at the loading gate) during the day before it was imported into the handover:
   on every save, lines whose REQ was already scanned that day get the gate's outcome, built the same way the gate writes it live. */
const gateHm = iso => { try { return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso)).replace(/^24/, "00"); } catch { return ""; } };
async function gateScanMarks(env, site, day) {   // { "8935": " — ✓ Attended 20:04 · 1 worker" } from the day's gate scans
  if (!isDay(day)) return {};
  const { results } = await env.DB.prepare("SELECT at, decision, reason, override, workers, req FROM gate_scans WHERE site = ? AND day = ? AND req != '' ORDER BY id").bind(site, day).all();
  const marks = {};
  /* checked in / out by hand in the Contractors tool (no gate scan): the same feedback on the handover line */
  const hand = await env.DB.prepare(`SELECT v.req, c.in_at, c.out_at, c.workers FROM contractor_checks c JOIN contractor_visits v ON v.id = c.visit_id
    WHERE c.site = ? AND c.day = ? AND v.req != '' AND c.in_at != ''`).bind(site, day).all().catch(() => ({ results: [] }));
  for (const r of hand.results || []) {
    const k = String(r.req).replace(/\D/g, "").replace(/^0+/, ""); if (!k || !/^REQ/i.test(r.req)) continue;
    marks[k] = ` — ✓ Attended ${gateHm(r.in_at)}${r.workers ? ` · ${r.workers} worker${r.workers === 1 ? "" : "s"}` : ""}${r.out_at ? " → left " + gateHm(r.out_at) : ""}`;
  }
  for (const r of results || []) {
    if (!/^REQ/i.test(r.req)) continue;   // Quick Passes (QP-…) have no handover line of their own
    const k = String(r.req).replace(/\D/g, "").replace(/^0+/, ""), t = gateHm(r.at); if (!k) continue;
    if (r.decision === "in") marks[k] = ` — ✓ Attended ${t}${r.workers ? ` · ${r.workers} worker${r.workers === 1 ? "" : "s"}` : ""}${r.override ? ` · override: ${r.reason}` : ""}`;
    else if (r.decision === "out") marks[k] = ` — ✕ Refused at gate ${t} · ${r.reason}`;
    else if (r.decision === "leave") { const base = (marks[k] || "").replace(/ → left.*$/, ""); marks[k] = base ? base + " → left " + t : ` — → Left ${t}`; }
  }
  return marks;
}
/* Security Patrol round report by email: the flagship's management and Senior Mall Supervisor (and the admin based there) */
async function patrolRecipients(env, site) {
  const { results } = await env.DB.prepare(`SELECT email FROM users WHERE active = 1 AND site_code = ? AND (role IN ('MANAGER','ADMIN') OR (role = 'SUPERVISOR' AND position = 'SMS'))`).bind(site).all();
  return (results || []).map(r => r.email);
}
/* Contractor access of the day for the Shift Handover: gate scans, check-ins made by hand in Contractors, Quick Passes.
   inHandover = a handover line carries the same REQ (or the Quick Pass code) — the rest is shown so it can be added in one tap. */
async function accessLog(env, site, day, hd) {
  let doc = {}; try { doc = hd ? JSON.parse(hd.doc || "{}") : {}; } catch {}
  const lines = ["today", "ongoing", "tomorrow"].flatMap(k => doc[k] || []);
  const reqs = new Set(lines.map(reqKeyOf).filter(Boolean)), text = lines.map(x => String(x.text || "")).join("\n").toUpperCase();
  /* a REQ matches its handover line by number; a CP (a pass operations / technical create for tenants or our own contractors) or a QP is its own entry,
     matched only by its exact code — never linked to a REQ with the same digits */
  const covered = req => { const r = String(req || ""); if (!/^REQ/i.test(r)) return !!r && text.includes(r.toUpperCase()); const k = r.replace(/\D/g, "").replace(/^0+/, ""); return !!k && reqs.has(k); };
  const [scans, hand, qps] = await Promise.all([
    env.DB.prepare("SELECT at, decision, reason, override, workers, req, tenant, contractor, work, by_name FROM gate_scans WHERE site = ? AND day = ? AND decision IN ('in','out') ORDER BY at").bind(site, day).all(),
    env.DB.prepare(`SELECT v.id, v.req, v.company, v.tenant, v.work, v.src, c.in_at, c.in_name, c.out_at, c.workers, c.note FROM contractor_checks c JOIN contractor_visits v ON v.id = c.visit_id
      WHERE c.site = ? AND c.day = ? AND c.in_at != '' ORDER BY c.in_at`).bind(site, day).all(),
    qpDay(env, site, day)
  ]);
  const L = [], seenVisit = new Set();
  for (const r of scans.results || []) L.push({ kind: r.req && /^QP-/i.test(r.req) ? "qp" : "gate", at: gateHm(r.at), decision: r.decision, req: r.req, who: r.contractor || r.tenant || r.req, tenant: r.tenant,
    work: r.work, workers: r.workers, reason: r.reason, override: !!r.override, by: r.by_name });
  for (const r of hand.results || []) {
    if (/Loading gate|Quick Pass/i.test(r.note || "") || r.src === "gate" || r.src === "quickpass") continue;   // already listed from the gate scan
    if (seenVisit.has(r.id)) continue; seenVisit.add(r.id);
    L.push({ kind: "hand", at: gateHm(r.in_at), decision: "in", req: r.req, who: r.company || r.tenant, tenant: r.tenant, work: r.work, workers: r.workers, by: r.in_name, left: r.out_at ? gateHm(r.out_at) : "" });
  }
  for (const q of qps) if (!q.usedAt) L.push({ kind: "qp", at: q.at, decision: "approved", req: q.code, who: q.company ? `${q.name} · ${q.company}` : q.name, tenant: q.tenant, work: "Quick Pass" + (q.reason ? " · " + q.reason : ""), by: q.decidedBy, until: q.until });
  return L.sort((a, b) => a.at.localeCompare(b.at)).map(x => ({ ...x, inHandover: covered(x.req) }));
}
async function fillGateMarks(env, site, day, doc) {
  const lines = ["today", "ongoing", "tomorrow"].flatMap(k => doc[k] || []).filter(x => reqKeyOf(x));
  if (!lines.length) return 0;
  const marks = await gateScanMarks(env, site, day);
  let n = 0;
  for (const x of lines) {
    const m = marks[reqKeyOf(x)]; if (!m) continue;
    const t = (x.text.replace(GATE_MARK, "") + m).slice(0, 500);
    if (t !== x.text) { x.text = t; n++; }
  }
  return n;
}
function keepGateMarks(saved, incoming) {   // a page opened before a scan must not wipe the gate's marks (imported and typed lines)
  const marks = gateMarksOf(saved);
  if (!Object.keys(marks).length) return;
  for (const k of ["today", "ongoing", "tomorrow"]) for (const x of incoming[k] || []) {
    const m = marks[reqKeyOf(x)];
    if (m && !GATE_MARK.test(x.text)) x.text = (x.text + m).slice(0, 500);
  }
}
/* Live handover: every line has an id so two people editing at once are merged line by line (see mergeHandover).
   Lines saved before ids existed get a stable id from their text, so every reader computes the same one. */
const hoHash = t => { let h = 2166136261; for (const c of String(t)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const hoId = v => /^[\w-]{1,24}$/.test(String(v || "")) ? String(v) : "";
function withIds(list, keyOf) {
  const seen = new Map();
  for (const x of list) {
    if (x.id) continue;
    const k = keyOf(x), n = (seen.get(k) || 0) + 1; seen.set(k, n);
    x.id = "h" + hoHash(k) + (n > 1 ? "-" + n : "");
  }
  const used = new Set();   // two lines must never share an id
  for (const x of list) { let id = x.id, i = 2; while (used.has(id)) id = x.id + "-" + i++; x.id = id; used.add(id); }
  return list;
}
/* Three-way merge: base = what this page last loaded, cur = what is saved now (other people, the loading gate, the Outlook add-in),
   mine = this page. Lines this page added, changed or removed win; everything else others did since is kept. */
function mergeHandover(base, cur, mine) {
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const out = cleanHandover(cur);
  for (const k of ["ongoing", "today", "tomorrow", "upcoming", "events", "docs"]) {
    const B = new Map(base[k].map(x => [x.id, x])), M = new Map(mine[k].map(x => [x.id, x]));
    let L = out[k].filter(x => !(B.has(x.id) && !M.has(x.id)));                       // removed here
    L = L.map(x => { const m = M.get(x.id); return m && !same(m, B.get(x.id)) ? m : x; });   // changed here
    const have = new Set(L.map(x => x.id));
    for (const m of mine[k]) if (!B.has(m.id) && !have.has(m.id)) L.push(m);            // added here
    out[k] = L;
  }
  const C = new Map(base.checklists.map(c => [c.name, c]));                              // checklists: by name, each field
  for (const m of mine.checklists) {
    const b0 = C.get(m.name) || {}, o = out.checklists.find(c => c.name === m.name);
    if (!o) { if (!C.has(m.name)) out.checklists.push(m); continue; }
    for (const f of ["am", "pm", "note"]) if (m[f] !== b0[f]) o[f] = m[f];
  }
  out.checklists = out.checklists.filter(c => !(C.has(c.name) && !mine.checklists.some(m => m.name === c.name)));
  if (mine.notes !== base.notes) out.notes = mine.notes;
  return cleanHandover(out);
}
function cleanHandover(d) {
  const item = x => ({ id: hoId(x.id), text: s(x.text, 500), cctv: !!x.cctv, done: !!x.done, date: isDay(x.date) ? x.date : "",
    src: x.src === "portal" ? "portal" : "", req: /^REQ-?\d+$/i.test(x.req || "") ? String(x.req).toUpperCase() : "",
    ...(x.manual ? { manual: true } : {}), ...(isDay(x.until) ? { until: x.until } : {}),
    ...(x.cols && typeof x.cols === "object" ? { cols: { tenant: s(x.cols.tenant, 160), req: s(x.cols.req, 40), task: s(x.cols.task, 300), contractor: s(x.cols.contractor, 160), time: s(x.cols.time, 40), m: s(x.cols.m, 60) } } : {}) });   // Portal Handover table columns (import) and the team's own cells (m)   // src: portal = imported from Tenant Connect (black), else typed by the team (red)
  const out = blankHandover();
  for (const k of ["ongoing", "today", "tomorrow", "upcoming"]) out[k] = withIds((Array.isArray(d[k]) ? d[k] : []).slice(0, 80).map(item).filter(x => x.text.trim()), x => k + "|" + x.text.replace(GATE_MARK, ""));
  out.events = withIds((Array.isArray(d.events) ? d.events : []).slice(0, 40).map(e => ({ id: hoId(e.id), from: isDay(e.from) ? e.from : "", to: isDay(e.to) ? e.to : "",
    name: s(e.name, 160), start: s(e.start, 5), end: s(e.end, 5) })).filter(e => e.name.trim()), e => "ev|" + e.name + "|" + e.from);
  out.checklists = (Array.isArray(d.checklists) ? d.checklists : []).slice(0, 30).map(c => ({ name: s(c.name, 120),
    am: ["Done", "Not done", "N/A", ""].includes(c.am) ? c.am : "", pm: ["Done", "Not done", "N/A", ""].includes(c.pm) ? c.pm : "", note: s(c.note, 200) })).filter(c => c.name.trim());
  out.docs = withIds((Array.isArray(d.docs) ? d.docs : []).slice(0, 40).map(x => ({ id: hoId(x.id), label: s(x.label, 160), url: s(x.url, 400), task: s(x.task, 80),
    updated: isDay(x.updated) ? x.updated : "", comment: s(x.comment, 200) })).filter(x => x.label.trim() || x.url.trim()), x => "doc|" + x.label + "|" + x.url);
  out.notes = s(d.notes, 4000);
  return out;
}
/* =====================================================================
   HANDOVER REPORT FROM THE REPORT MAILBOX (Nov 2026)
   The daily Salesforce "Handover Report" (REQ- requests of all flagships) goes straight into each flagship's Shift Handover,
   exactly like "⤓ Import tenant requests" on the page: Approved only, each REQ once, today / tomorrow / coming up.
   ===================================================================== */
const HO_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function hoWhen(v) {
  if (v == null || v === "") return null;
  if (v instanceof Date && !isNaN(v)) { const t = new Date(Math.round(v.getTime() / 60000) * 60000).toISOString(); return { day: t.slice(0, 10), time: t.slice(11, 16) }; }   // sheet dates are read as UTC wall time
  if (typeof v === "number" && v > 30000 && v < 80000) { const t = new Date(Math.round((v - 25569) * 864e5 / 60000) * 60000); return { day: t.toISOString().slice(0, 10), time: t.toISOString().slice(11, 16) }; }
  const m = String(v).trim().match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})(?:[,\sT]+(\d{1,2}):(\d{2}))?/);
  if (!m) return null;
  const y = m[3].length === 2 ? "20" + m[3] : m[3];
  return { day: `${y}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`, time: m[4] ? `${m[4].padStart(2, "0")}:${m[5]}` : "" };
}
function hoReadRows(rows, test) {
  const hi = rows.findIndex(r => r.some(c => /request name/i.test(String(c || ""))) && r.some(c => /valid from/i.test(String(c || ""))) && r.some(c => /tenant/i.test(String(c || ""))));
  if (hi < 0) return null;
  /* Nov 2026: the Marketing Requests report has the same headings ("Marketing Request Name", "Valid From", "Tenant Comments") —
     it is the Handover Report only when its rows carry REQ- numbers */
  if (test) return rows.slice(hi + 1).some(r => r.some(c => /^REQ-?\d+/i.test(String(c || "").trim()))) || null;
  const H0 = rows[hi].map(c => String(c || "").toLowerCase()), col = re => H0.findIndex(h => re.test(h));
  const C = { status: col(/^status/), from: col(/valid from/), req: col(/request name/), tenant: col(/tenant/), to: col(/valid to/), sub: col(/sub maint|category|type/), contr: col(/contractor|supplier/), desc: col(/description/) };
  const out = []; let status = "", from = null;
  for (const r of rows.slice(hi + 1)) {
    const req = String(r[C.req] ?? "").trim();
    if (C.status >= 0 && r[C.status] != null && String(r[C.status]).trim()) status = String(r[C.status]).trim();
    if (r[C.from] != null && String(r[C.from]).trim()) from = hoWhen(r[C.from]) || from;
    if (!/^REQ-?\d+/i.test(req) || !from) continue;
    out.push({ req: req.toUpperCase(), status: status.replace(/[^\w\s]/g, "").trim(), from: { ...from }, to: hoWhen(r[C.to]), account: String(r[C.tenant] ?? "").trim(),
      sub: String(r[C.sub] ?? "").trim(), contractor: String(r[C.contr] ?? "").trim(), desc: String(r[C.desc] ?? "").trim() });
  }
  return out;
}
const hoNice = t => /[a-z]/.test(t) ? t : t.toLowerCase().replace(/(^|[\s\-\/&(.'])([a-z\u00C0-\u024F])/g, (m, a, b) => a + b.toUpperCase());
const hoDmy = d => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
function hoTenant(account, siteName) {
  let t = String(account || "").replace(/\s+/g, " ").trim();
  for (const n of [siteName, siteName.replace(/Department Store/i, "DS")]) { const re = new RegExp("\\s*(ABC\\s+)?" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(\\s+\\S{1,6})*\\s*$", "i"); if (re.test(t)) { t = t.replace(re, ""); break; } }
  return t.trim() || account;
}
function hoText(q) {
  const at = w => `${hoDmy(w.day)}${w.time ? " " + w.time : ""}`;
  const to = q.to ? (q.to.day === q.from.day ? (q.to.time || "") : at(q.to)) : "";
  return `${hoNice(q.tenant)} : ${q.sub ? q.sub + " job" : "Job"}${q.contractor ? " by " + q.contractor : ""} from ${at(q.from)}${to ? " to " + to : ""}${q.desc ? ` [${q.desc}]` : ""} (${q.req})`;
}
async function hoReportImport(env, rows, from) {
  const list = hoReadRows(rows) || [], day = beirutToday(), next = (() => { const t = new Date(day + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + 1); return t.toISOString().slice(0, 10); })();
  const per = {}; let unplaced = 0, notApproved = 0;
  for (const q of list) {
    if (!/^approved/i.test(q.status)) { notApproved++; continue; }
    const site = ptSiteOf("", q.account, SITES); if (!site) { unplaced++; continue; }
    (per[site] = per[site] || []).push({ ...q, tenant: hoTenant(q.account, SITES[site]) });
  }
  const res = {}, at = nowIso(), by = "Report mailbox";
  for (const [site, L] of Object.entries(per)) {
    let h = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first();
    let doc;
    if (h) doc = cleanHandover(JSON.parse(h.doc));
    else { const last = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day < ? ORDER BY day DESC, id DESC LIMIT 1").bind(site, day).first(); doc = cleanHandover(carryHandover(last ? JSON.parse(last.doc) : null, day)); }
    const have = new Set();
    for (const k of ["ongoing", "today", "tomorrow", "upcoming"]) for (const x of doc[k]) { if (x.req) have.add(x.req); (String(x.text).match(/REQ-?\d+/gi) || []).forEach(r => have.add(r.toUpperCase())); }
    const n = { today: 0, tomorrow: 0, upcoming: 0, dup: 0, past: 0 };
    for (const q of L) {
      if (have.has(q.req)) { n.dup++; continue; }
      const endDay = q.to ? q.to.day : q.from.day;
      const sec = q.from.day === day || (q.from.day < day && endDay >= day) ? "today" : q.from.day === next ? "tomorrow" : q.from.day > next ? "upcoming" : "";
      if (!sec) { n.past++; continue; }
      const span = q.from.time || (q.to && q.to.time) ? `${q.from.time || "—"}–${q.to && q.to.day !== q.from.day ? hoDmy(q.to.day).slice(0, 5) + " " : ""}${(q.to && q.to.time) || "—"}` : "";
      doc[sec].push({ id: "m" + Math.random().toString(36).slice(2, 10), text: hoText(q), cctv: false, done: false, date: sec === "upcoming" ? q.from.day : "", src: "portal", req: q.req,
        until: q.to && q.to.day > q.from.day ? q.to.day : q.from.day,
        cols: { tenant: hoNice(q.tenant), req: q.req, task: [q.desc, q.sub].filter(Boolean).join(" · "), contractor: q.contractor || "", time: span, m: "" } });
      have.add(q.req); n[sec]++;
    }
    doc.upcoming.sort((a, b) => (a.date || "9").localeCompare(b.date || "9"));
    const added = n.today + n.tomorrow + n.upcoming;
    if (added) {
      const clean = JSON.stringify(cleanHandover(doc));
      if (h) await env.DB.prepare("UPDATE handovers SET doc = ?, updated_at = ?, updated_name = ? WHERE id = ?").bind(clean, at, by, h.id).run();
      else await env.DB.prepare(`INSERT INTO handovers (site, day, shift, doc, status, created_by, created_name, created_at, updated_at, updated_name, handoffs) VALUES (?,?,'DAY',?,'draft',?,?,?,?,?,'[]')`)
        .bind(site, day, clean, "mailbox", by, at, at, by).run();
    }
    await conImportRows(env, { now: () => at }, site, L.map(q => ({ ...q, tenant: hoNice(q.tenant) })), by, day).catch(() => {});   // Contractors: approved requests fill the on-site list
    res[site] = { ...n, added };
  }
  await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('portal:last:handover', ?)").bind(JSON.stringify({ at, from, rows: list.length })).run();
  return { rows: list.length, notApproved, unplaced, sites: res };
}

/* Nov 2026: Marketing Requests report → each flagship's Shift Handover. Approved only, Today (starts today or still running)
   and Tomorrow (starts tomorrow) — later ones arrive with their own day's import. Each MKT- once. Called from portalImport. */
async function mkHoImport(env, items) {
  const day = beirutToday(), next = (() => { const t = new Date(day + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + 1); return t.toISOString().slice(0, 10); })();
  const w = v => { const m = /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(v || ""); return m ? { day: m[1], time: m[2] || "" } : null; };
  const per = {};
  for (const x of items || []) {
    if (x.kind !== "mk" || !/^approved/i.test(x.status || "") || !x.site || !SITES[x.site]) continue;
    const f = w(x.from), t = w(x.to); if (!f) continue;
    const end = t ? t.day : f.day;
    const sec = f.day === day || (f.day < day && end >= day) ? "today" : f.day === next ? "tomorrow" : "";
    if (sec) (per[x.site] = per[x.site] || []).push({ ...x, f, t, sec });
  }
  const res = {}, at = nowIso(), by = "Marketing Requests report";
  for (const [site, L] of Object.entries(per)) {
    let h = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first();
    let doc;
    if (h) doc = cleanHandover(JSON.parse(h.doc));
    else { const last = await env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day < ? ORDER BY day DESC, id DESC LIMIT 1").bind(site, day).first(); doc = cleanHandover(carryHandover(last ? JSON.parse(last.doc) : null, day)); }
    const have = new Set();
    for (const k of ["ongoing", "today", "tomorrow", "upcoming"]) for (const x of doc[k]) { if (x.req) have.add(String(x.req).toUpperCase()); (String(x.text).match(/MKT-?\d+/gi) || []).forEach(r => have.add(r.toUpperCase())); }
    const n = { today: 0, tomorrow: 0, dup: 0 };
    for (const q of L) {
      if (have.has(q.name)) { n.dup++; continue; }
      const tenant = hoNice(q.tenant || hoTenant(q.account, SITES[site]));
      const span = `${hoDmy(q.f.day).slice(0, 5)}${q.f.time ? " " + q.f.time : ""}${q.t ? "–" + (q.t.day !== q.f.day ? (q.t.day.slice(0, 4) !== q.f.day.slice(0, 4) ? hoDmy(q.t.day) : hoDmy(q.t.day).slice(0, 5)) + " " : "") + (q.t.time || "") : ""}`.replace(/–$/, "");
      const text = `📣 ${tenant} · ${q.type || "Marketing"} · ${span}${q.desc ? ` · ${q.desc.slice(0, 160)}` : ""} (${q.name})`;
      doc[q.sec].push({ id: "k" + Math.random().toString(36).slice(2, 10), text, cctv: false, done: false, date: "", src: "portal", req: q.name,
        until: q.t && q.t.day > q.f.day ? q.t.day : q.f.day,
        cols: { tenant, req: q.name, task: ["📣 " + (q.type || "Marketing"), q.desc ? q.desc.slice(0, 160) : ""].filter(Boolean).join(" · "), contractor: "", time: span, m: "" } });
      have.add(q.name); n[q.sec]++;
    }
    const added = n.today + n.tomorrow;
    if (added) {
      const clean = JSON.stringify(cleanHandover(doc));
      if (h) await env.DB.prepare("UPDATE handovers SET doc = ?, updated_at = ?, updated_name = ? WHERE id = ?").bind(clean, at, by, h.id).run();
      else await env.DB.prepare(`INSERT INTO handovers (site, day, shift, doc, status, created_by, created_name, created_at, updated_at, updated_name, handoffs) VALUES (?,?,'DAY',?,'draft',?,?,?,?,?,'[]')`)
        .bind(site, day, clean, "mailbox", by, at, at, by).run();
    }
    res[site] = n;
  }
  const parts = Object.entries(res).filter(([, n]) => n.today + n.tomorrow + n.dup).map(([s, n]) => `${SITES[s]} +${n.today} today, +${n.tomorrow} tomorrow${n.dup ? ` (${n.dup} already in)` : ""}`);
  return parts.length ? "Marketing → Handover: " + parts.join(" · ") : "Marketing → Handover: nothing for today or tomorrow";
}
setMkHandover(mkHoImport);

/* A new handover starts from the last one: unfinished follow-ups stay, yesterday's "tomorrow"
   becomes today, dated items arrive on their day (and the day before, under "Tomorrow"), finished events drop off, checklists reset. */
function carryHandover(prev, day) {
  if (!prev) return blankHandover();
  const d = cleanHandover(prev);
  const next = (() => { const t = new Date(day + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + 1); return t.toISOString().slice(0, 10); })();
  const due = d.upcoming.filter(x => x.date && x.date <= day);
  const dueTomorrow = d.upcoming.filter(x => x.date === next);   // "Coming up" dated tomorrow → Tomorrow
  /* Portal Handover lines (Tenant Connect requests) stay in Today only while their permit runs: yesterday's finished
     requests leave at midnight even if nobody ticked Done. Typed lines (Operations Handover) carry on until Done. */
  const lastDay = x => x.until || (String(x.text || "").match(/\b\d{2}\/\d{2}\/\d{4}\b/g) || []).map(t => `${t.slice(6)}-${t.slice(3, 5)}-${t.slice(0, 2)}`).sort().pop() || "";
  const stays = x => !x.done && (x.src !== "portal" || x.manual || lastDay(x) >= day);   // rows typed by hand have no permit dates: kept until Done
  return {
    ongoing: d.ongoing.filter(x => !x.done).map(x => ({ ...x })),
    today: [...d.today.filter(stays), ...d.tomorrow, ...due].map(x => ({ ...x, done: false, date: "" })),
    tomorrow: dueTomorrow.map(x => ({ ...x, done: false })),
    upcoming: d.upcoming.filter(x => !x.date || x.date > next),
    events: d.events.filter(e => !e.to || e.to >= day),
    checklists: [],   // manual checklist table retired — the live AM/PM + restroom rows replace it
    docs: d.docs, notes: ""
  };
}
/* Handover shifts per flagship — Settings in Shift Handover (administrators tick them). */
const HO_SHIFTS = { AM: "AM", MID: "Mid", PM: "PM", NIGHT: "Night" };
async function handoverShifts(env, site) {
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'hoshifts'").first().catch(() => null);
  let g = {}; try { g = r ? JSON.parse(r.v) : {}; } catch {}
  const list = (g[site] || []).filter(c => HO_SHIFTS[c]);
  return list.length ? list : ["AM", "PM"];
}
const handoverOut = h => ({ id: h.id, site: h.site, day: h.day, shift: h.shift, status: h.status, doc: cleanHandover(JSON.parse(h.doc)),
  createdName: h.created_name, createdBy: h.created_by, submittedAt: h.submitted_at, receivedBy: h.received_by, receivedAt: h.received_at, updatedAt: h.updated_at,
  updatedName: h.updated_name || "", handoffs: JSON.parse(h.handoffs || "[]"), hl: String(h.handoffs || "").length });   // hl: live handover poll

/* =====================================================================
   USAGE ANALYTICS (admin)
   ===================================================================== */
async function logUsage(env, u, app) {
  if (!app) return;
  await env.DB.prepare("INSERT INTO usage_log (at, email, site, role, app) VALUES (?,?,?,?,?)")
    .bind(nowIso(), u.email, u.site_code || "", u.role || "", app).run();
}
async function usageReport(env, days) {
  days = Math.min(365, Math.max(1, days));
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const [bySys, bySite, byDay, byUser, users] = await Promise.all([
    env.DB.prepare("SELECT app, COUNT(*) AS n, COUNT(DISTINCT email) AS people FROM usage_log WHERE at > ? AND app != 'signin' GROUP BY app ORDER BY n DESC").bind(since).all(),
    env.DB.prepare("SELECT site, app, COUNT(*) AS n FROM usage_log WHERE at > ? AND app != 'signin' GROUP BY site, app").bind(since).all(),
    env.DB.prepare("SELECT substr(at, 1, 10) AS d, COUNT(*) AS n, COUNT(DISTINCT email) AS people FROM usage_log WHERE at > ? GROUP BY d ORDER BY d").bind(since).all(),
    env.DB.prepare(`SELECT email, COUNT(*) AS n, MAX(at) AS last,
        SUM(CASE WHEN app = 'signin' THEN 1 ELSE 0 END) AS signins FROM usage_log WHERE at > ? GROUP BY email`).bind(since).all(),
    env.DB.prepare("SELECT email, full_name, role, site_code, position, active, last_login_at FROM users").all()
  ]);
  const topApp = {};
  const perUserApp = await env.DB.prepare("SELECT email, app, COUNT(*) AS n FROM usage_log WHERE at > ? AND app != 'signin' GROUP BY email, app").bind(since).all();
  for (const r of perUserApp.results || []) if (!topApp[r.email] || r.n > topApp[r.email].n) topApp[r.email] = r;
  const ub = Object.fromEntries((byUser.results || []).map(r => [r.email, r]));
  const people = (users.results || []).map(u => ({
    email: u.email, name: u.full_name, role: ROLES[u.role] || u.role, site: u.site_code || "", siteName: u.site_code ? siteName(u.site_code) : "All",
    position: POSITIONS[u.position] ? posLabel(u.position, u.site_code) : "", active: !!u.active,
    opens: ub[u.email] ? ub[u.email].n - ub[u.email].signins : 0, signins: ub[u.email] ? ub[u.email].signins : 0,
    last: ub[u.email] ? ub[u.email].last : (u.last_login_at || ""), top: topApp[u.email] ? topApp[u.email].app : ""
  })).sort((a, b) => b.opens - a.opens || (b.last > a.last ? 1 : -1));
  const activeIds = new Set((byUser.results || []).map(r => r.email));
  const week = new Date(Date.now() - 7 * 864e5).toISOString();
  return {
    days, sites: SITES, generatedAt: nowIso(),
    totals: {
      opens: (bySys.results || []).reduce((a, r) => a + r.n, 0),
      activeUsers: activeIds.size,
      activeWeek: people.filter(p => p.last > week).length,
      accounts: people.filter(p => p.active).length,
      neverUsed: people.filter(p => p.active && !p.last).length
    },
    bySystem: bySys.results || [], bySite: bySite.results || [], byDay: byDay.results || [], people
  };
}

/* =====================================================================
   GLA — statuses, seeding from the built-in workbook data, history
   ===================================================================== */
const GLA_STATUS = ["Open", "Closed", "Fit-out", "Reserved", "Terminated", "Vacant"];
const GLA_SECTIONS = ["Leasing", "Pop-up", "Additional", "DS", "iPlay"];
const glaUnitOut = u => ({ id: u.id, level: u.level, code: u.code, brand: u.brand, status: u.status, section: u.section, dept: u.dept,
  area: u.area, contractStart: u.contract_start || "", updatedAt: u.updated_at, updatedBy: u.updated_by });
function glaLevels(units) { const out = []; for (const u of units) if (!out.includes(u.level)) out.push(u.level); return out; }
/* First use at a flagship: load its GLA from the built-in data (data/gla-data.js) as the starting point */
async function glaSeed(env, site) {
  const has = await env.DB.prepare("SELECT 1 AS x FROM gla_units WHERE site = ? LIMIT 1").bind(site).first();
  if (has || !GLA[site]) return;
  const claim = await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES (?, ?)").bind("glaseed:" + site, nowIso()).run();
  if (!claim.meta || claim.meta.changes !== 1) return;
  const g = GLA[site], at = nowIso();
  const status = u => /vacant/i.test(u.status) || /^vacant/i.test(u.brand) ? "Vacant" : /fit/i.test(u.status) ? "Fit-out" : /close/i.test(u.status) ? "Closed" : "Open";
  const section = u => /^(ds|vm)$/i.test(u.type) ? "DS" : /iplay/i.test(u.type) ? "iPlay" : /pop/i.test(u.type) ? "Pop-up" : /additional/i.test(u.type) || u.level === "B6" ? "Additional" : "Leasing";   // VM (department store focal points) counts with the department store
  const ops = g.units.map((u, i) => env.DB.prepare(`INSERT INTO gla_units (site, level, code, brand, status, section, dept, area, seq, updated_at, updated_by)
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`).bind(site, u.level, u.code, status(u) === "Vacant" ? "" : u.brand, status(u), section(u), u.dept || "", Number(u.area) || 0, i + 1, at, "GLA workbook"));
  for (let i = 0; i < ops.length; i += 90) await env.DB.batch(ops.slice(i, i + 90));
  await putSetting(env, site, "gla_baseline", { month: g.month, date: `${g.month}-01`, source: `GLA workbook ${g.month}`, official: g.official || {} });
}
/* Rebuild the GLA on any date: start from today and undo every change dated after it (latest first) */
async function glaAsOf(env, site, day) {
  await glaSeed(env, site);
  const [units, evs] = await Promise.all([
    env.DB.prepare("SELECT * FROM gla_units WHERE site = ?").bind(site).all(),
    env.DB.prepare("SELECT * FROM gla_events WHERE site = ? AND eff_date > ? ORDER BY eff_date DESC, id DESC").bind(site, day).all()
  ]);
  const map = new Map((units.results || []).map(u => [u.id, { ...glaUnitOut(u), active: !!u.active }]));
  for (const e of evs.results || []) {
    const u = map.get(e.unit_id); if (!u) continue;
    if (e.kind === "add") u.active = false;
    else if (e.kind === "remove") u.active = true;
    else Object.assign(u, JSON.parse(e.before || "{}"));
  }
  return [...map.values()].filter(u => u.active).map(({ active, ...u }) => u);
}

/* =====================================================================
   END OF DAY REPORT — everything that happened at one flagship on one day
   ===================================================================== */
async function pullDay(env, id, site, day) {
  const c = CONNECTORS[id];
  if (!c || !c.day || !env.HUB_KEY) return { error: "Not connected" };
  const target = c.base + c.day.replace("{site}", encodeURIComponent(site)).replace("{date}", day);
  const init = { headers: { "x-hub-key": env.HUB_KEY }, signal: AbortSignal.timeout(8000) };
  try {
    const r = c.binding && env[c.binding] ? await env[c.binding].fetch(target, init) : await fetch(target, init);
    const j = await r.json().catch(() => null);
    if (!j || !j.ok) return { error: (j && j.error) || `HTTP ${r.status}` };
    return j.data;
  } catch (e) { return { error: "Not reachable" }; }
}
/* Cleaner QR access lives in a Google Sheet: an Apps Script web app returns the day's entries */
/* Shift Handover: only the number of cleaners who entered today (live). From the sheet (before the switch) at most every 2 minutes. */
const CLN_COUNT = new Map();
async function cleanersCount(env, site, day) {
  const k = site + "|" + day, hit = CLN_COUNT.get(k);
  if (hit && Date.now() - hit.at < ((await clMode(env).catch(() => "sheet")) === "hub" ? 0 : 120000)) return hit.v;
  const d = await cleanerDay(env, site, day).catch(() => null);
  const v = d && !d.error ? { count: d.count || 0, entries: d.entries || 0 } : null;
  if (v) CLN_COUNT.set(k, { at: Date.now(), v });
  return v || (hit ? hit.v : null);
}
async function cleanerDay(env, site, day) {
  if ((await clMode(env).catch(() => "sheet")) === "hub") return cleanDay(env, site, day);   // Cleaner Access: switched to the hub
  if (!env.CLEANER_SHEET_URL) return { error: "Not connected yet" };
  try {
    const u = new URL(env.CLEANER_SHEET_URL);
    u.searchParams.set("action", "hubDay"); u.searchParams.set("key", env.CLEANER_SHEET_KEY || ""); u.searchParams.set("site", site); u.searchParams.set("date", day);
    const r = await fetch(u.toString(), { redirect: "follow", signal: AbortSignal.timeout(10000) });
    const j = await r.json().catch(() => null);
    if (!j || !j.ok) return { error: (j && j.error) || `HTTP ${r.status}` };
    return j.data;
  } catch (e) { return { error: "Not reachable" }; }
}
async function eodReport(env, me, site, day) {
  const sensitive = isFull(me) || me.role === "SECURITY" || me.position === "SMS";
  await glaSeed(env, site);
  const [restroom, incidents, snag, cleaner, moms, fb, hos, sched, notes, units, staff] = await Promise.all([
    pullDay(env, "restroom", site, day), pullDay(env, "incidents", site, day), pullDay(env, "snaglist", site, day), cleanerDay(env, site, day),
    env.DB.prepare(`SELECT m.*, (SELECT COUNT(*) FROM mom_actions a WHERE a.meeting_id = m.id) AS n_actions FROM mom_meetings m
      WHERE m.site = ? AND (m.meet_date = ? OR substr(m.published_at, 1, 10) = ?) ORDER BY m.id`).bind(site, day, day).all(),
    env.DB.prepare("SELECT * FROM tenant_feedback WHERE site = ? AND day = ? ORDER BY time, id").bind(site, day).all(),
    env.DB.prepare("SELECT * FROM handovers WHERE site = ? AND day = ? ORDER BY shift, id").bind(site, day).all(),
    env.DB.prepare("SELECT email, val FROM sched_cells WHERE site = ? AND day = ?").bind(site, day).all(),
    env.DB.prepare("SELECT note FROM sched_notes WHERE site = ? AND day = ?").bind(site, day).first(),
    env.DB.prepare("SELECT * FROM gla_units WHERE site = ? AND active = 1").bind(site).all(),
    siteStaff(env, site)
  ]);
  const ago = n => { const d = new Date(day + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
  const [runs, lastBank, glaEv, recentHo] = await Promise.all([
    env.DB.prepare("SELECT * FROM form_runs WHERE site = ? AND day = ? ORDER BY form, id").bind(site, day).all().catch(() => ({ results: [] })),
    env.DB.prepare("SELECT day, status, issues, submitted_name, created_name FROM form_runs WHERE site = ? AND form = 'dbank' AND day <= ? ORDER BY day DESC, id DESC LIMIT 1").bind(site, day).first().catch(() => null),
    env.DB.prepare("SELECT e.*, u.brand AS cur_brand, u.code AS cur_code, u.level AS cur_level, u.status AS cur_status FROM gla_events e LEFT JOIN gla_units u ON u.id = e.unit_id WHERE e.site = ? AND e.eff_date = ? ORDER BY e.id").bind(site, day).all(),
    env.DB.prepare("SELECT day, shift, doc, created_name FROM handovers WHERE site = ? AND day >= ? AND day < ? ORDER BY day, shift").bind(site, ago(60), day).all()
  ]);

  /* Operations Forms: AM / PM checklists, tenant opening / closing, direct banking tour */
  const formRun = r => {
    const items = JSON.parse(r.items || "[]"), ans = JSON.parse(r.answers || "{}"), head = JSON.parse(r.header || "{}");
    const flags = head.flags || {};
    const findings = items.filter(it => !(it.c && flags[it.c] === false)).map(it => ({ it, a: ans[it.id] || {} }))
      .filter(x => x.a.v === "n" || (x.it.k === "training" && x.a.tr === "no"))
      .map(x => ({ section: x.it.s || "", area: x.it.a || "", task: x.it.t || "", ids: x.it.ids || "", remark: x.a.r || "",
        training: x.it.k === "training" ? (x.a.day ? "Training day " + x.a.day : "Training not done") : "" }));
    const remarks = items.map(it => ({ it, a: ans[it.id] || {} })).filter(x => x.a.r && x.a.v !== "n").map(x => ({ area: x.it.a || "", task: x.it.t || "", remark: x.a.r }));
    return { id: r.id, form: r.form, day: r.day, title: r.title, status: r.status, done: r.done, total: r.total, issues: r.issues,
      by: r.submitted_name || r.created_name, submittedAt: r.submitted_at, updatedAt: r.updated_at, comments: r.comments || "",
      unit: head.unit || head.code || "", findings, remarks };
  };
  const R2 = (runs.results || []).map(formRun);
  const checklists = { am: R2.find(r => r.form === "am") || null, pm: R2.find(r => r.form === "pm") || null };
  const dbank = { today: R2.filter(r => r.form === "dbank"), last: lastBank ? { day: lastBank.day, status: lastBank.status, issues: lastBank.issues, by: lastBank.submitted_name || lastBank.created_name } : null };
  /* tenants that opened / closed on this day — the opening / closing checklists and the GLA changes with this effective date */
  const opened = [], closedT = [];
  for (const e of glaEv.results || []) {
    const b = JSON.parse(e.before || "{}"), a = JSON.parse(e.after || "{}");
    const brandA = a.brand || e.cur_brand || "", brandB = b.brand || e.cur_brand || "";
    const unit = { code: e.cur_code || a.code || b.code || "", level: e.cur_level || a.level || b.level || "", note: e.note || "", by: e.by_name || "" };
    const wasOpen = s2 => ["Open", "Closed"].includes(s2);
    if (e.kind === "add" && a.status === "Open" && brandA) opened.push({ brand: brandA, ...unit, how: "New unit added as Open" });
    else if (e.kind === "remove" && wasOpen(b.status) && brandB) closedT.push({ brand: brandB, ...unit, how: "Unit removed" });
    else if (e.kind === "update") {
      if (a.status === "Open" && b.status && !wasOpen(b.status)) opened.push({ brand: brandA, ...unit, how: `${b.status} → Open` });
      if (["Terminated", "Vacant"].includes(a.status) && b.status && wasOpen(b.status)) closedT.push({ brand: brandB, ...unit, how: `${b.status} → ${a.status}` });
      if (a.brand && b.brand && a.brand !== b.brand && (a.status || e.cur_status) === "Open") { closedT.push({ brand: b.brand, ...unit, how: `Replaced by ${a.brand}` }); opened.push({ brand: a.brand, ...unit, how: `Replaced ${b.brand}` }); }
    }
  }
  const tenants = { opening: R2.filter(r => r.form === "open"), closing: R2.filter(r => r.form === "close"), opened, closed: closedT,
    announcements: await announcementsOn(env, site, day) };
  /* shift handover tasks that belong to this date */
  const tasks = [], seen = new Set();
  const addTask = (x, from, kind) => { const k = x.text.trim().toLowerCase(); if (seen.has(k)) { const t = tasks.find(t => t.key === k); if (t && x.done) t.done = true; return; } seen.add(k);
    tasks.push({ key: k, text: x.text, cctv: !!x.cctv, done: !!x.done, from, kind }); };
  for (const h of hos.results || []) { const d = cleanHandover(JSON.parse(h.doc)); for (const x of d.today) addTask(x, `${h.shift === "AM" ? "Morning handover" : h.shift === "PM" ? "Evening handover" : "Handover"} · ${h.created_name || ""}`, "today"); }
  for (const h of recentHo.results || []) {
    const d = cleanHandover(JSON.parse(h.doc));
    if (h.day === ago(1)) for (const x of d.tomorrow) addTask({ ...x, done: false }, `"Tomorrow" in the handover of ${h.day}`, "tomorrow");
    for (const x of d.upcoming) if (x.date === day) addTask({ ...x, done: false }, `Scheduled in the handover of ${h.day}`, "dated");
  }

  /* minutes of meeting */
  const momOut = [];
  for (const m of moms.results || []) {
    const acts = await env.DB.prepare("SELECT text, owner_name, due, status FROM mom_actions WHERE meeting_id = ? ORDER BY seq").bind(m.id).all();
    momOut.push({ id: m.id, title: m.title, type: m.meeting_type || "", date: m.meet_date, status: m.status, preparedBy: m.prepared_by,
      attended: JSON.parse(m.participants || "[]").filter(x => x.attended).map(x => x.name), actions: acts.results || [] });
  }
  /* handovers: the items written for the day */
  const hoOut = (hos.results || []).map(h => { const d = cleanHandover(JSON.parse(h.doc));
    return { id: h.id, shift: h.shift, status: h.status, by: h.created_name, receivedBy: h.received_by, submittedAt: h.submitted_at,
      handoffs: JSON.parse(h.handoffs || "[]"), updatedName: h.updated_name || "",
      today: d.today, tomorrow: d.tomorrow, ongoing: d.ongoing.filter(x => !x.done), upcoming: d.upcoming, events: d.events.filter(e => (!e.from || e.from <= day) && (!e.to || e.to >= day)),
      checklists: d.checklists, notes: d.notes }; });
  /* schedule: who is on today */
  const who = Object.fromEntries(staff.map(s => [s.email, s]));
  const hm = t => { const [a, b] = t.split(":").map(Number); return a + b / 60; };
  const shifts = [], away = [];
  for (const c of sched.results || []) {
    const p = who[c.email]; if (!p) continue;
    if (c.val.includes("-")) { const [a, b] = c.val.split("-"); shifts.push({ name: p.name, position: p.positionLabel, start: a, end: b, hours: ((hm(b) - hm(a)) + 24) % 24 || 24 }); }
    else away.push({ name: p.name, position: p.positionLabel, code: c.val, label: (SHIFT_CODES[c.val] || {}).label || c.val });
  }
  shifts.sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name));
  /* GLA */
  const U = units.results || [];
  const sum = f => U.filter(f).reduce((a, u) => a + (u.area || 0), 0);
  const base = sum(u => u.section === "Leasing"), vacant = sum(u => u.section === "Leasing" && (u.status === "Vacant" || u.status === "Terminated"));
  const unitRow = u => ({ level: u.level, code: u.code, brand: u.brand, area: u.area, dept: u.dept, contractStart: u.contract_start || "", updatedAt: u.updated_at });
  const gla = { occupancy: base ? 1 - vacant / base : 0, leasingArea: base, vacantArea: vacant,
    active: U.filter(u => u.status === "Open" && u.section !== "DS").length,
    closed: U.filter(u => u.status === "Closed").map(unitRow),
    fitout: U.filter(u => u.status === "Fit-out").map(unitRow),
    reserved: U.filter(u => u.status === "Reserved").map(unitRow).sort((a, b) => a.contractStart.localeCompare(b.contractStart)),
    vacantUnits: U.filter(u => u.section === "Leasing" && (u.status === "Vacant" || u.status === "Terminated")).length };

  /* incidents — case details and names only for those who handle them */
  let inc = incidents;
  if (!inc.error && !sensitive) inc = { date: inc.date, restricted: true,
    incidents: inc.incidents.map(i => ({ ref: i.ref, time: i.time, type: i.type, severity: i.severity, status: i.status })),
    pirs: inc.pirs.map(p => ({ ref: p.ref, severity: p.severity, hoursWaiting: p.hoursWaiting, overdue: p.overdue })),
    blacklist: [], blacklistCount: inc.blacklist.length };

  return { site, siteName: siteName(site), date: day, today: beirutToday(), generatedAt: nowIso(), sensitive,
    restroom, incidents: inc, snaglist: snag, cleaner,
    mom: momOut,
    feedback: (fb.results || []).map(fbOut),
    handovers: hoOut,
    handoverTasks: tasks.map(({ key, ...t }) => t),
    checklists, dbank, tenants,
    schedule: { shifts, away, note: notes ? notes.note : "", headcount: shifts.length },
    gla };
}

