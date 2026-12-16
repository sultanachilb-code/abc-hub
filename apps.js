/* =====================================================================
   ABC Property Hub — system registry
   This is the ONLY file you need to edit to add / remove / update systems.
   ---------------------------------------------------------------------
   Fields per system:
     id      unique short id (no spaces)
     name    tile title
     desc    one-line description
     group   section on the home screen (must match one of GROUPS)
     icon    clipboard | alert | qr | box | calendar | chart | bolt | truck
             | camera | shield | users | footfall | bug | book | megaphone | alarm | sun | moon | card | storeIn | storeOut | siren | wallet
             | gauge | scale | handshake | scroll | exit | hardhat | target | download | pack
     color   tile colour
     url     the system link (single-site systems)
     sites   { "Flagship name": "url", ... }  (per-flagship systems)
     embed   false = open in its own window instead of inside the hub
     who sees a tile is set in ACCESS below, by position.
     sso     true = sign in automatically with the hub account
     logo    picture shown on the tile instead of the icon (e.g. "/logos/jde.png", square, 256×256)
     hidden  true = not on the home screen for anyone (admin pages used from the Admin Control Center)
     also    more folders the same tile appears in, e.g. also: ["Leadership"] (same page, same access)
   Empty groups are hidden automatically.
   ===================================================================== */

window.HUB = {
  title: "ABC Property Hub",
  org: "ABC Operations",

  GROUPS: ["Day to Day Operations", "Property Overview & Info", "ABC Platforms", "Tenant Management", "Micro Tools", "Access and Security", "Soft Services Management",
    "Hub Applications", "Reports", "Dashboards",
    /* Hub Phone and Hub Chat (Oct 2026) */
    "Phone",
    /* new tools wait here while they are tested; they move to their real folder afterwards (Oct 2026) */
    "Upcoming - Testing",
    /* the header "Operations tools" button (not a home section) */
    "Operations Tools",
    /* tools put away: only the administrator sees this folder (Oct 2026) */
    "OFF",
    /* opened from a tile (orbit ring), not shown as sections */
    "Operations Forms"],
  ADMIN_GROUPS: ["OFF"],

  /* Who sees each tile, by position (from the Access sheet, Oct 2026). Admin always sees everything.
       MM   Mall Manager / Senior Mall Manager     OM  Operations Manager / Deputy Operations Manager
       SMS  Senior Mall Supervisor   MS  Mall Supervisor   MO  Mall Officer   WH  Warehouse
       SEC  Security                 LEAD  Property Advisor / Mall Director / CDSO
     A system missing from this list is seen by everyone. Keep APP_ACCESS in worker.js in line (push notifications). */
  /* Upcoming - Testing: every tile in the testing folder is seen by everyone while it is tested, whatever ACCESS says (Oct 2026).
     Only the admin settings pages listed here stay admin-only. Keep TESTING_OPEN in worker.js in line. */
  TESTING_ADMIN_ONLY: ["moments", "seasons"],
  ACCESS: {
    "schedule":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "SEC", "SECM", "HOS", "LEAD"],
    "mom":             ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "LEAD"],
    "handover":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "LEAD"],
    "contractors":     ["OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],
    "gate":            ["OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],
    "contractor-access": ["OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],
    "schedule-calendar": ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "LEAD"],   /* Schedule + Calendar in one tile */
    "projects-budget": ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],   /* Operations Projects + Budget in one tile */
    "patrol":          ["MM",  "OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],
    "moments":         [],   /* Admin only */
    "seasons":         [],   /* Admin only */
    "leadership":      ["LEAD"],
    "perf":            ["MM",  "OM",  "SMS",  "LEAD"],   // Performance Dashboard (Nov 2026): Performance + Monthly Pack + Executive Report + Snaglist Report
    "eod":             ["MM",  "OM"],
    "forms":           ["MM",  "OM",  "SMS",  "MS",  "MO"],
    "emergency":       ["MM",  "OM",  "SMS",  "MS",  "MO", "SECM", "HOS"],
    "reminders":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS", "LEAD"],   // each title has its own reminder list
    "calendar":        ["MM",  "OM",  "SMS",  "MS",  "MO"],
    "tenants":         ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "feedback":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "compliance":      ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "fitout":          ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "contracts":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "training":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "sales":           ["MM",  "OM",  "LEAD"],
    "snagreport":      ["MM",  "OM",  "SMS",  "LEAD"],
    "cleaning":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "cleanctl":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],   // Cleaning Control
    "beforeafter":     ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],   // Before / After: ghost camera + PowerPoint deck (on the device)
    "crm":             ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],   // CRM handhelds sheet
    "induction":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],   // Operations Induction deck per flagship
    "malfunctions":    ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "tenant360":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "portal":          ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "tpdb":            ["MM",  "OM",  "LEAD"],   // Tenant Portal Database (Nov 2026) — managers and leadership, like Portal Users
    "works":           ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "directory":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "gla":             ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "property":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "layouts":         ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "exec":            ["MM",  "OM",  "LEAD"],
    "accuracy":        ["MM",  "OM"],
    "projects":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],   /* Future + Tracker in one tile */
    "budget":          ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "snaglist":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "restroom":        ["MM",  "OM",  "LEAD"],
    "evacuation":      ["MM",  "OM",  "SMS",  "MS",  "MO"],
    "incidents":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD", "SECM", "HOS"],
    "cleaner-qr":      ["MM",  "OM",  "SMS",  "MS",  "MO",  "SEC","SECM", "HOS",  "LEAD"],
    "footfall":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "abc-connect":     ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "tenant-connect":  ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "jde":             ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "archibus":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "pm-portal":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "successfactors":  ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "sign-in-help":    [],
    "pack":            ["MM",  "OM",  "LEAD"],
    "downloads":       ["MM",  "OM",  "SMS",  "MS",  "MO"],
    "policies":        ["MM",  "OM",  "SMS",  "MS",  "MO",  "WH",  "SEC","SECM", "HOS", "LEAD"],
    "form-am":         ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "form-pm":         ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "form-dbank":      ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "form-open":       ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "form-close":      ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD"],
    "abc-audit":       ["MM",  "OM",  "LEAD"],
    "qc-snag":         ["MM",  "OM",  "SMS",  "MS",  "MO",  "LEAD", "TECM", "HOT"],   // QC Snaglists (ABC Audit → hub, Nov 2026)   // ABC Audit (Quality Control + Departmental audits) — Nov 2026
  },

  /* who sees the extra copy of a tile placed in a folder with also: [...] (the tile's own folder follows ACCESS above) */
  ALSO_ACCESS: { "Leadership": ["MM", "OM", "LEAD"] },

  APPS: [
    /* Built into the hub — same sign-in, nothing to host separately */
    {
      id: "schedule",
      name: "Operations Schedule",
      desc: "Weekly shifts by flagship, ranked by position",
      group: "Day to Day Operations",
      icon: "calendar",
      color: "#4A1F73",
      url: "/tools/schedule"
    },
    {
      id: "mom",
      name: "Minutes of Meeting",
      desc: "Attendance, agenda, actions and deadlines",
      group: "Day to Day Operations",
      icon: "book",
      color: "#8A5A1F",
      url: "/tools/mom"
    },
    {
      id: "handover",
      name: "Shift Handover",
      desc: "Follow-ups, today, tomorrow, events and checklists",
      group: "Day to Day Operations",
      icon: "clipboard",
      color: "#2F6F73",
      url: "/tools/handover"
    },
    { id: "calendar", name: "Operations Calendar", desc: "Marketing events, ops activities, MOM, objectives and expiry dates", group: "Day to Day Operations", icon: "calendar", color: "#C2185B", url: "/tools/calendar" },
    /* Schedule & Calendar folder: opens a ring with the Operations Schedule and the Operations Calendar */
    { id: "schedule-calendar", name: "Schedule & Calendar", desc: "Operations Schedule and Operations Calendar", group: "Day to Day Operations", hidden: true, icon: "calendar", color: "#4A1F73", kind: "orbit", orbitGroup: "Schedule & Calendar", url: "#schedule-calendar" },
    /* Contractor Access folder: opens a ring with Contractors (who is in the mall now) and the Loading Gate */
    { id: "contractor-access", name: "Contractor Access", desc: "Contractors on site and the loading gate", group: "Day to Day Operations", hidden: true, icon: "hardhat", color: "#C07A12", kind: "orbit", orbitGroup: "Contractor Access", url: "#contractor-access" },
    { id: "crm", name: "CRM & Handhelds", desc: "CRM handhelds per tenant — S/N, model, connection, app user, delivery and retrieved devices", group: "Day to Day Operations", icon: "card", color: "#2B5797", url: "/tools/crm" },
    {
      id: "eod",
      name: "End of Day Report",
      desc: "Everything that happened at the flagship today — live",
      group: "Reports",
      icon: "chart",
      color: "#1F5F8B",
      url: "/tools/eod"
    },
    /* Opens an orbit ring of checklists. Add each checklist below with group "Operations Forms". */
    {
      id: "forms",
      name: "Operations Forms",
      desc: "Operational checklists",
      group: "Day to Day Operations",   // a card on the Day to Day timeline (Oct 2026)
      icon: "clipboard",
      color: "#8A2F6B",
      kind: "orbit",
      orbitGroup: "Operations Forms",
      url: "#forms"
    },
    /* Operations Forms feature — the checklists shown in the orbit ring (see docs/FEATURE-forms.md) */
    { id: "form-am", name: "AM Checklist", desc: "Pre-opening and morning shift checks", group: "Operations Forms", icon: "sun", color: "#C8892A", url: "/tools/forms?f=am" },
    { id: "form-pm", name: "PM Checklist", desc: "Evening shift and closing checks", group: "Operations Forms", icon: "moon", color: "#3C4F8A", url: "/tools/forms?f=pm" },
    { id: "form-dbank", name: "Direct Banking", desc: "Weekly Areeba machine inspection", group: "Operations Forms", also: ["Day to Day Operations"], icon: "card", color: "#2E6B4F", url: "/tools/forms?f=dbank" },
    { id: "form-open", name: "Tenant Opening", desc: "New tenant opening checklist", group: "Operations Forms", icon: "storeIn", color: "#2F6F73", url: "/tools/forms?f=open" },
    { id: "form-close", name: "Tenant Closing", desc: "Tenant closure checklist", group: "Operations Forms", icon: "storeOut", color: "#A33B3B", url: "/tools/forms?f=close" },
    /* Emergency Alert feature — see docs/FEATURE-emergency.md */
    {
      id: "emergency",
      name: "Emergency Alert",
      desc: "Alert everyone on shift — type and location",
      group: "Access and Security",
      /* a tile in Access and Security + the floating red button (Oct 2026) */
      icon: "siren",
      color: "#C62828",
      url: "/tools/emergency"
    },
    /* Reminders feature — see docs/FEATURE-reminders.md */
    {
      id: "reminders",
      name: "Reminders",
      desc: "Your team's own reminders — each title has its own list",
      group: "Operations Tools",
      icon: "alarm",
      color: "#B0562A",
      url: "/tools/reminders"
    },
    /* Operations Calendar feature — see docs/FEATURE-calendar.md */
    /* Downloads feature — see docs/FEATURE-downloads.md */
    /* Hub Phone — voice and video calls between hub users, extensions per flagship (see docs/FEATURE-hub-phone.md). Everyone can use it. */
    { id: "phone", name: "Hub Phone", desc: "Call any hub user — keypad, extensions, contacts, voice and video", group: "Phone", icon: "phone", color: "#2EB872", url: "/tools/phone?tab=calls" },
    /* Hub Chat — groups and one-to-one chats; the same page as Hub Phone, opened on Chats (see docs/FEATURE-hub-chat.md) */
    { id: "chat", name: "Hub Chat", desc: "Group and one-to-one chats — photos, files, voice notes", group: "Phone", icon: "chat", color: "#1E9E5E", url: "/tools/phone?tab=chats" },
    { id: "downloads", name: "Downloads", desc: "Files you exported or downloaded from the hub on this device", group: "Hub Applications", icon: "download", color: "#3C4F8A", url: "/tools/downloads" },
    /* Quick Access Pass — one-entry QR for a contractor or visitor, live 30 minutes, sent by WhatsApp (see docs/FEATURE-quick-pass.md). Everyone can open it. */
    { id: "quickpass", name: "Quick Access Pass", desc: "One-entry QR for a contractor or visitor — 30 minutes, sent by WhatsApp", group: "Access and Security", icon: "qr", color: "#1E8A4C", url: "/tools/quickpass" },
    /* Message of the moment — the admin writes the friendly lines shown above Day to Day (see docs/FEATURE-moments.md) */
    { id: "moments", name: "Message of the Moment", desc: "Friendly lines above Day to Day (admin only) — with their time", group: "Upcoming - Testing", hidden: true, icon: "megaphone", color: "#B08A2E", url: "/tools/moments" },
    /* Seasonal decorations — designs and dates of the hanging decorations (admin only, see docs/FEATURE-seasons.md) */
    { id: "seasons", name: "Seasonal Decorations", desc: "Designs and dates — Ramadan, Eid, Christmas, Independence Day…", group: "Upcoming - Testing", hidden: true, icon: "sun", color: "#C8892A", url: "/tools/seasons" },
    /* Contractors feature — see docs/FEATURE-contractors.md */
    { id: "contractors", name: "Contractors", desc: "Who is on site today — check in and out, register and insurance", group: "Access and Security", icon: "hardhat", color: "#C07A12", url: "/tools/contractors" },
    /* Loading Gate feature — see docs/FEATURE-gate.md */
    { id: "gate", name: "Loading Gate", desc: "Scan the contractor QR — Approved in or Rejected out", group: "Micro Tools", icon: "qr", color: "#2E8B57", url: "/tools/gate" },
    /* Projects feature — see docs/FEATURE-projects.md */
    { id: "projects", name: "Operations Projects", desc: "Future projects and the project tracker — from idea to done", group: "Day to Day Operations", icon: "target", color: "#4A1F73", url: "/tools/projects" },
    /* Security Patrol — QR checkpoints, rounds, offline guards' link, round reports (see docs/FEATURE-security-patrol.md) */
    { id: "patrol", name: "Security Patrol", desc: "QR checkpoints in the back areas — rounds, issues with photos, round reports", group: "Soft Services Management", icon: "shield", color: "#2A0F45", url: "/tools/patrol" },
    /* Tenant Evacuation Plan feature — see docs/FEATURE-evacuation.md */
    { id: "evacuation", name: "Tenant Evacuation Plan", desc: "Service corridor and assembly point for every active tenant", group: "Access and Security", icon: "exit", color: "#2E7D32", url: "/tools/evacuation" },
    /* Tenant Management feature: announcements first, then feedback, compliance and fit-out */
    /* Tenant 360 — one page per unit with everything the hub knows about the tenant (see docs/FEATURE-tenant-360.md) */
    { id: "tenant360", name: "Tenant 360", desc: "Pick a tenant: compliance, sales & score card, ABC Connect and employees on one board", group: "Tenant Management", icon: "users", color: "#4A1F73", url: "/tools/tenant360", hidden: true },
    { id: "tenants", name: "Tenant Announcements", desc: "Opening, closure and relocation emails with photos", group: "Day to Day Operations", icon: "storeIn", color: "#2F6F73", url: "/tools/tenants" },
    {
      id: "feedback",
      name: "Tenant Feedback",
      desc: "Violations, customer feedback and actions by tenant",
      group: "Day to Day Operations",
      icon: "megaphone",
      color: "#A0442F",
      url: "/tools/feedback"
    },
    /* Leadership dashboards feature — see docs/FEATURE-leadership.md */
    { id: "leadership", name: "Flagship Status & Soft Services", desc: "Every flagship's status, soft services and the monthly pack", group: "Dashboards", hidden: true, icon: "gauge", color: "#2A0F45", url: "/tools/leadership" },
    /* Monthly operations pack feature — see docs/FEATURE-ops-pack.md */
    { id: "pack", name: "Monthly Operations Pack", desc: "One page per flagship — this month against last month", group: "Reports", hidden: true, icon: "pack", color: "#2A0F45", url: "/tools/pack" },
    /* Tenant Management feature — see docs/FEATURE-tenant-management.md */
    { id: "compliance", name: "Tenant Compliance", desc: "Monthly score and repeat offenders", group: "Tenant Management", icon: "shield", color: "#A0442F", url: "/tools/compliance", hidden: true },
    { id: "fitout", name: "Fit-out Tracker", desc: "Milestones from Reserved to Open", group: "Tenant Management", icon: "box", color: "#8A5A1F", url: "/tools/fitout" },
    /* Tenants Directory feature — see docs/FEATURE-directory.md */
    { id: "contracts", name: "Contracts Near Ending", desc: "Daily Salesforce report by email — departures, ends and renewals", group: "Tenant Management", icon: "scroll", color: "#8A3B5A", url: "/tools/contracts" },
    /* Tenant portal follow-up — see docs/FEATURE-portal-followup.md */
    { id: "perf", name: "Performance Dashboard", desc: "Every flagship at a glance — flagship status, restroom inspections, soft services, monthly packs, snaglist report and data updated", group: "Dashboards", icon: "chart", color: "#6B3FA0", url: "/tools/perf" },
    { id: "tdash", name: "Tenant Dashboard", desc: "Every tenant on one dashboard — Tenant 360, compliance, sales & score card and ABC Connect (violations, penalties, requests, marketing, contractor permits)", group: "Dashboards", icon: "users", color: "#6B3FA0", url: "/tools/tenantdash" },
    /* Nov 2026: Performance Dashboard, Monthly Operations Pack, Executive Report, Snaglist Report and Data Accuracy Score have no tile — they open from the Performance Dashboard menu */
    { id: "portal", name: "Portal Dashboard", desc: "ABC Connect: violations, breaches, requests, marketing and contractor permits", group: "Dashboards", icon: "megaphone", color: "#6B2E8C", url: "/tools/portal", hidden: true },
    { id: "tpdb", name: "Tenant Portal Database", desc: "Every ABC Connect user linked to shop → brand → company → group — the recipients of Marketing, PM and Memo", group: "Tenant Management", icon: "users", color: "#1F5A96", url: "/tools/tpdb" },
    /* Malfunction Records — soft services and operations follow the service providers (see docs/FEATURE-malfunctions.md) */
    { id: "malfunctions", name: "Malfunction Records", desc: "Malfunctions handled by service providers — reported, attended, fixed", group: "Day to Day Operations", icon: "bolt", color: "#B5452B", url: "/tools/malfunctions" },
    { id: "works", name: "Tenant Works Forms", desc: "RDM forms forwarded by email — sign and complete", group: "Tenant Management", icon: "scroll", color: "#2F6F7E", url: "/tools/works" },
    { id: "directory", name: "Tenants Directory", desc: "Tenant contacts for reception — names, mobiles, emails", group: "Tenant Management", icon: "users", color: "#3C4F8A", url: "/tools/directory" },
    /* Property Overview & Info — more property references will join this section */
    {
      id: "gla",
      name: "GLA & Occupancy",
      desc: "Units, brands, areas and occupancy by level",
      group: "Property Overview & Info",
      icon: "chart",
      color: "#3E5C8A",
      url: "/tools/gla"
    },
    /* Property Details feature — see docs/FEATURE-property-details.md */
    {
      id: "property",
      name: "Property Details",
      desc: "Areas, occupancy, teams, parking, technical assets and more",
      group: "Property Overview & Info",
      icon: "book",
      color: "#6B3F8F",
      url: "/tools/property"
    },
    /* Executive Report feature — see docs/FEATURE-exec-report.md */
    {
      id: "exec",
      name: "Executive Report",
      desc: "Monthly executive summary — occupancy, leasing, CAPEX, QC",
      group: "Reports",
      icon: "chart",
      color: "#0F5C7A",
      url: "/tools/exec"
    },
    /* Budget (CAPEX / OPEX) feature — see docs/FEATURE-budget.md */
    {
      id: "budget",
      name: "Budget · CAPEX & OPEX",
      desc: "Budget lines by flagship — prepare the JDE request",
      group: "Property Overview & Info",
      icon: "wallet",
      color: "#8A6D1F",
      url: "/tools/budget"
    },
    /* Data Accuracy Score feature — see docs/FEATURE-accuracy.md */
    /* Tenant Sales & Score Card — sales file read on the page only, never saved (see docs/FEATURE-tenant-sales.md) */
    { id: "sales", name: "Tenant Sales & Score Card", desc: "YTD vs last year, sales / m², categories and a score card per tenant — file not saved", group: "Dashboards", icon: "chart", color: "#7B4BB0", url: "/tools/sales", hidden: true },
    {
      id: "accuracy",
      name: "Data Accuracy Score",
      desc: "When the GLA, property details, executive report and budget were last updated",
      group: "Dashboards", hidden: true,
      icon: "gauge",
      color: "#2E6B4F",
      url: "/tools/accuracy"
    },
    /* Operations Projects & Budget folder: opens a ring with Operations Projects and Budget · CAPEX & OPEX */
    { id: "projects-budget", name: "Operations Projects & Budget", desc: "Operations projects and CAPEX / OPEX budget", group: "Property Overview & Info", hidden: true, icon: "target", color: "#4A1F73", kind: "orbit", orbitGroup: "Operations Projects and Budget", url: "#projects-budget" },
    /* Mall Layouts feature — see docs/FEATURE-layouts.md */
    {
      id: "layouts",
      name: "Mall Layouts",
      desc: "Level plans with live unit status — find any brand",
      group: "Property Overview & Info",
      icon: "box",
      color: "#2F6F5E",
      url: "/tools/layouts"
    },
    {
      id: "snaglist",
      logo: "/logos/snaglist.png",   /* replace the file in /logos to change the picture */
      name: "Snaglist Manager",
      desc: "Log, assign and close site snags",
      group: "Hub Applications",
      icon: "clipboard",
      color: "#4A1F73",
      url: "https://abc-snaglist.sultanalachi-work.workers.dev",
      sso: true
    },
    /* Snaglist consolidated report — all flagships, from the Snaglist Manager (see docs/FEATURE-snaglist-report.md) */
    { id: "snagreport", name: "Snaglist Report", desc: "All flagships — findings open, added and solved, site visits, oldest open", group: "Dashboards", hidden: true, icon: "chart", color: "#4A1F73", url: "/tools/snagreport" },
    /* Cleaning headcount control — punching record PDF vs planned headcount (see docs/FEATURE-cleaning-control.md) */
    /* Cleaning Control — the cleaner app (own link) and the cleaning company's work against the schedule — see docs/FEATURE-cleaning-app.md */
    { id: "induction", name: "Operations Induction", desc: "Newcomer induction PowerPoint per flagship — the current team with photos, animations", group: "Property Overview & Info", icon: "users", color: "#4A1F73", url: "/tools/induction" },
    { id: "beforeafter", name: "Before / After", desc: "Ghost camera for same-angle before / after photos, and a PowerPoint deck — all on your phone, nothing sent to the hub", group: "Micro Tools", icon: "camera", color: "#8B5A2B", url: "/tools/beforeafter" },
    { id: "cleanctl", name: "Cleaning Control", desc: "Cleaning schedule, before / after photos, compliance and the cleaner app phones", group: "Soft Services Management", icon: "clipboard", color: "#2F6F73", url: "/tools/cleanctl" },
    { id: "rollout", name: "Hub Training & Rollout", desc: "The hub rollout plan — 4 phases, sessions, who attended, accounts set up, modules trained", group: "Hub Applications", icon: "book", color: "#4A1D6E", url: "/tools/rollout" },   /* docs/FEATURE-rollout.md */
    { id: "mkt", name: "Marketing Participation", desc: "Send marketing activation memos — tenants answer Participating / Not participating from the email, daily reminders, live % per flagship", group: "Hub Applications", icon: "megaphone", color: "#B8456B", url: "/tools/mkt" },
    { id: "memo", name: "Memo", desc: "Official memos to tenants — text + attachment, Acknowledge or Reply, reminders to the ones who don't answer, filters by category, CRM, Direct Banking, level", group: "Hub Applications", icon: "scroll", color: "#9A5B13", url: "/tools/memo" },
    { id: "pm", name: "Preventive Maintenance", desc: "Tenant PM certificates — setup, monthly launch, tenant upload link, review, reminders, extensions and breaches", group: "Hub Applications", icon: "shield", color: "#2F6F73", url: "/tools/pm" },
    { id: "tlist", name: "Tenant List", desc: "Tenants with their SKU (CRM sheet) — YES / NO for each, live YES % of the tenants selected; one shared list per flagship", group: "Tenant Management", icon: "clipboard", color: "#1E7A6B", url: "/tools/tlist" },
    /* Nov 2026: no tile — opened from Mall Layouts (🔑 Key Box) */ { id: "keybox", name: "Key Box", desc: "Keys of the vacant units — who has which key, back by when, signed hand-over and late alerts", group: "Property Overview & Info", hidden: true, icon: "box", color: "#B08A2E", url: "/tools/keybox" },
    /* Nov 2026: no tile — inside the Operations Schedule (🕒 Supervisor coverage) */ { id: "coverage", name: "Supervisor Coverage", desc: "Hour-by-hour timeline of the week — who covers each hour (SMS / MS), management hours and gaps", group: "Property Overview & Info", hidden: true, icon: "calendar", color: "#2E9E5B", url: "/tools/coverage" },
    { id: "cleaning", name: "Cleaning Headcount", desc: "Provider punching record vs planned headcount — shortages, lates, missing punches", group: "Soft Services Management", icon: "users", color: "#2F6F73", url: "/tools/cleaning" },
    {
      id: "restroom",
      logo: "/logos/restroom.png",   /* replace the file in /logos to change the picture */
      name: "Restroom Inspection Dashboard",
      desc: "Restroom QR inspection findings and reports",
      group: "Dashboards", hidden: true,   /* Nov 2026: inside the Performance Dashboard (Restroom Inspections) */
      icon: "qr",
      color: "#2F6F73",
      url: "https://abc-restroom-report.sultanachi-lb-61f.workers.dev/",
      sso: true   /* signs in with the hub account once connectors/hub-sso-connector.js is in that system; until then its own sign-in page opens */
    },
    {
      id: "incidents",
      logo: "/logos/incidents.png",   /* replace the file in /logos to change the picture */
      name: "Incident Report System",
      desc: "Incident log, SLAs, blacklist and escalation",
      group: "Hub Applications",
      icon: "alert",
      color: "#A33B3B",
      url: "https://abc-incident-system.sultanachi-lb-61f.workers.dev/",
      sso: true
    },
    {
      id: "cleaner-qr",
      logo: "/logos/cleaner-qr.png",   /* replace the file in /logos to change the picture */
      name: "Cleaner Access",
      desc: "Cleaner passes per flagship — register, badges, check-ins at the Loading Gate, daily report",
      group: "Access and Security",
      icon: "shield",
      color: "#3C4F8A",
      url: "/tools/cleaners"   /* the Cleaner QR system moved into the hub (Oct 2026) — docs/FEATURE-cleaner-access.md */
    },
    {
      id: "abc-connect",
      logo: "/logos/abc-connect.png",   /* replace the file in /logos to change the picture */
      name: "ABC Connect",
      desc: "Employee portal (Salesforce)",
      group: "ABC Platforms",
      icon: "users",
      color: "#1B5E9E",
      url: "https://abclebanon.my.site.com/abcemployee/s/",
      embed: false
    },
    {
      id: "tenant-connect",
      logo: "/logos/tenant-connect.png",   /* replace the file in /logos to change the picture */
      name: "Tenant Connect",
      desc: "Tenant portal (Salesforce) — requests and approvals",
      group: "ABC Platforms",
      icon: "handshake",
      color: "#2F6F7E",
      url: "https://abclebanon.my.site.com/abctenant/s/",
      embed: false
    },
    {
      id: "jde",
      logo: "/logos/jde.png",   /* replace the file in /logos to change the picture */
      name: "JD Edwards",
      desc: "Procurement — office network only",
      group: "ABC Platforms",
      icon: "box",
      color: "#B4471F",
      url: "https://jdesrvweb.abc.com.lb:8882/jde/E1Menu.maf",
      embed: false
    },
    {
      id: "archibus",
      logo: "/logos/archibus.png",   /* replace the file in /logos to change the picture */
      name: "Archibus",
      desc: "Technical / maintenance — office network only",
      group: "ABC Platforms",
      icon: "bolt",
      color: "#2E6B4F",
      url: "http://192.168.5.68:8080/archibus/login.axvw",
      embed: false
    },
    {
      id: "pm-portal",
      logo: "/logos/pm-portal.png",   /* replace the file in /logos to change the picture */
      name: "PM Portal",
      desc: "Company PM system — office network only",
      group: "ABC Platforms",
      icon: "clipboard",
      color: "#5A3E8A",
      url: "http://pm/pm/Home.aspx?dir=ltr&HeaderId=20",   /* no employee ID in the link: each person signs in as themselves */
      embed: false
    },
    {
      id: "successfactors",
      logo: "/logos/successfactors.png",   /* replace the file in /logos to change the picture */
      name: "SAP SuccessFactors",
      desc: "HR — performance and people",
      group: "ABC Platforms",
      icon: "users",
      color: "#0A6ED1",
      url: "https://performancemanager8.successfactors.com/sf/home?bplte_company=abcsal",   /* company sign-in (SSO) */
      embed: false
    },
    { id: "sign-in-help", name: "Sign-in help", desc: "Save company passwords safely in your browser — one-tap sign-in", group: "ABC Platforms", icon: "shield", color: "#5A3E8A", url: "/tools/sign-in-help" },
    { id: "reports", name: "Reports", desc: "Reports from the hub — subscribe to receive them, open the last ones", group: "Reports", icon: "chart", color: "#2A0F45", url: "/tools/reports" },   /* Report builder (Nov 2026) — docs/FEATURE-reports.md */
    /* Footfall Hub (footfall-hub worker) removed 2 Nov 2026 — replaced by the Footfall object inside the hub */
    {
      id: "footfall",
      name: "Footfall",
      desc: "Daily car counts from Liban Park per flagship — daily import, monthly report, analysis",
      group: "Reports",
      icon: "footfall",
      color: "#4A1F73",
      url: "/tools/footfall"   /* docs/FEATURE-footfall.md */
    },
    /* Policies & Procedures — the three systems are placeholders until their content is built */
    /* Training & induction tracker (see docs/FEATURE-training.md) */
    { id: "training", name: "Training Tracker", desc: "Who completed which training, what expires, what is still needed", group: "OFF", icon: "book", color: "#2E6B4F", url: "/tools/training" },
    /* Hub Guidebooks — step-by-step flip-books of the hub, one per audience, with check questions and progress (see docs/FEATURE-guide.md) */
    { id: "guide", name: "Hub Guidebooks", desc: "Step-by-step guide of the hub for your title — pictures, videos, check questions and your progress", group: "Upcoming - Testing", icon: "book", color: "#4A1F73", url: "/tools/guide" },
    { id: "policies", name: "Policies & Procedures", desc: "Owner, Assist, ABC General policies and the Verdun Tenant Manual — searchable, and ABCON answers from them", group: "Property Overview & Info", icon: "scale", color: "#4A1F73", url: "/tools/policies" },

    /* Next system goes here — add a comma after the } above, then paste:
    ,{
      id: "unique-id",
      name: "System name",
      desc: "One-line description",
      group: "Operations",
      icon: "calendar",
      color: "#2E6B4F",
      url: "https://..."
    }
    */

    /* QC Snaglists (Nov 2026) — the Snaglists ABC Audit shares, each department to its own team */
    { id: "qc-snag", name: "QC Snaglists", desc: "Quality Control audit findings shared by ABC Audit — Operations, Technical and Retail packs", group: "Reports", icon: "clipboard", color: "#6B3FA0", url: "/tools/qcsnag" },
    /* ABC Audit (Nov 2026) — Quality Control + Departmental audits; the address is set in Admin → Systems & jobs (/go/audit) */
    {
      id: "abc-audit",
      name: "ABC Audit",
      desc: "Quality Control and departmental audits",
      group: "ABC Platforms",
      icon: "clipboard",
      color: "#4A1F73",
      url: "/go/audit",
      embed: false
    },
  ]
};/* full apps_final.js content — 79 tiles including Performance Hub */

