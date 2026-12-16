/* =====================================================================
   Day to Day Operations — the live "today" timeline on the home screen
   GET /api/ops/today?site=XX  → shifts, handovers, contractors, meetings
   and events of today at one flagship, plus a line for each of the four
   tools (Schedule, Minutes of Meeting, Shift Handover, Contractors).
   Read-only. See docs/FEATURE-day-to-day.md
   ===================================================================== */
import { dayList } from "./contractors.js";
import { gateDay } from "./gate.js";   // Loading Gate scans on the timeline
import { qpDay } from "./quickpass.js";   // Quick Access Passes pinned on the timeline
import { patrolDay } from "./patrol.js";   // Security Patrol rounds on the timeline

const isShift = v => /^([01]\d|2[0-4]):[03]0-([01]\d|2[0-4]):[03]0$/.test(String(v || ""));
const hm = iso => { try { return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso)).replace(/^24/, "00"); } catch { return ""; } };
const prevDay = d => new Date(Date.parse(d + "T12:00:00Z") - 864e5).toISOString().slice(0, 10);
const first = s => String(s || "").trim().split(/\s+/)[0] || "";

/* Daily deadlines shown on the timeline (Beirut time) */
export const DEADLINES = { amCheck: "11:00", pmCheck: "22:45", amHandover: "15:00", pmHandover: "22:50" };
export const MALL_CLOSE = "22:00";   // a tenant's final operating day ends at mall closing
const AM_FROM = "11:00", PM_FROM = "18:00";   // hand-overs 11:00–18:00 count as the AM hand-over, after 18:00 as the PM one (earlier ones are the night → morning hand-over)
/* Restroom windows when the Restroom system cannot be reached (same as Reminders) */
const RR_WINDOWS = [["Window 1", "10:00", "11:00"], ["Window 2", "12:30", "13:30"], ["Window 3", "14:30", "15:30"], ["Window 4", "16:30", "17:30"], ["Window 5", "18:30", "19:30"], ["Window 6", "20:30", "21:30"]];
const rrCache = new Map();   // site|day → { at, data }   (2 minutes)
async function restroomDay(d, env, site, day) {
  const k = site + "|" + day, hit = rrCache.get(k);
  if (hit && Date.now() - hit.at < 120000) return hit.data;
  const rr = await d.pullDay(env, "restroom", site, day).catch(() => ({ error: "Not reachable" }));
  let data;
  if (rr && !rr.error && Array.isArray(rr.windows)) {
    const rooms = rr.rooms || [];
    data = { rooms: rooms.length, windows: rr.windows.map((w, i) => {
      const t = String(w.display || "").match(/(\d{1,2}:\d{2})\D+(\d{1,2}:\d{2})/);
      const pad = x => x.padStart(5, "0");
      let ops = 0, ss = 0;
      for (const r of rooms) { const c = (rr.grid || {})[`${r.id}|${w.id}`] || {}; if (c.ops) ops++; if (c.usm) ss++; }
      return { label: w.label || `Window ${i + 1}`, from: t ? pad(t[1]) : (RR_WINDOWS[i] || [])[1] || "", to: t ? pad(t[2]) : (RR_WINDOWS[i] || [])[2] || "", state: w.state || "", ops, ss };
    }).filter(w => w.from && w.to) };
  } else data = { error: (rr && rr.error) || "Not reachable", rooms: 0, windows: RR_WINDOWS.map(([label, from, to]) => ({ label, from, to, state: "", ops: 0, ss: 0 })) };
  rrCache.set(k, { at: Date.now(), data });
  return data;
}

export async function todayRoute(env, d) {
  const { site, me } = d;
  if (!d.canSite(me, site)) throw Object.assign(new Error("No access to this flagship"), { status: 403 });
  const day = d.today(), yday = prevDay(day);
  const full = d.isFull(me);
  const seeCon = full || ["SUPERVISOR", "SECURITY", "MANAGER"].includes(me.role);
  const seeRR = full || ["SUPERVISOR", "MANAGER"].includes(me.role);
  const seeMf = full || me.role === "SUPERVISOR";
  /* Malfunction Records found today: a bar from the time found to the time fixed (or now, while still open) */
  const dayStart = new Date(Date.parse(day + "T00:00:00+03:00") - 3600e3).toISOString(), dayEnd = new Date(Date.parse(day + "T23:59:59+03:00") + 3600e3).toISOString();
  const mfP = seeMf ? env.DB.prepare(`SELECT r.id, r.category, r.location, r.asset, r.description, r.priority, r.status, r.found_at, r.fixed_at, r.closed_at, p.name AS provider
    FROM mf_records r LEFT JOIN mf_providers p ON p.id = r.provider_id WHERE r.site = ? AND r.deleted = 0 AND r.found_at >= ? AND r.found_at <= ? ORDER BY r.found_at`).bind(site, dayStart, dayEnd).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] });

  const [staff, cells, hov, momToday, calToday, acts, cons, runs, restroom, closeAnn, closeCon, gate] = await Promise.all([
    d.schedStaff(env, site),
    env.DB.prepare("SELECT day, email, val FROM sched_cells WHERE site = ? AND day IN (?, ?)").bind(site, day, yday).all(),
    env.DB.prepare("SELECT id, day, status, created_name, submitted_at, received_by, received_at, handoffs FROM handovers WHERE site = ? AND day = ? ORDER BY id DESC LIMIT 1").bind(site, day).first(),
    env.DB.prepare("SELECT id, title, status FROM mom_meetings WHERE site = ? AND meet_date = ?").bind(site, day).all(),
    env.DB.prepare("SELECT id, kind, title, time_from, time_to, location, extra FROM cal_items WHERE site = ? AND deleted = 0 AND kind IN ('mom','ops','marketing') AND start_day <= ? AND (CASE WHEN end_day = '' THEN start_day ELSE end_day END) >= ?").bind(site, day, day).all().catch(() => ({ results: [] })),
    env.DB.prepare(`SELECT COUNT(*) AS n, SUM(CASE WHEN a.due != '' AND a.due < ? THEN 1 ELSE 0 END) AS late
      FROM mom_actions a JOIN mom_meetings m ON m.id = a.meeting_id WHERE a.site = ? AND m.status = 'published' AND a.status = 'Open'`).bind(day, site).first(),
    seeCon ? dayList(env, site, day, day).catch(() => []) : Promise.resolve(null),
    env.DB.prepare("SELECT form, status, submitted_at, submitted_name, created_name FROM form_runs WHERE site = ? AND day = ? AND form IN ('am','pm') ORDER BY id").bind(site, day).all().catch(() => ({ results: [] })),
    seeRR ? restroomDay(d, env, site, day) : Promise.resolve(null),
    env.DB.prepare("SELECT brand, unit, level, type FROM tm_announcements WHERE site = ? AND eff_date = ? AND type IN ('close','reloc')").bind(site, day).all().catch(() => ({ results: [] })),
    env.DB.prepare("SELECT tenant, account FROM contracts_ending WHERE site = ? AND active = 1 AND departure_day = ?").bind(site, day).all().catch(() => ({ results: [] })),
    seeCon ? gateDay(env, site, day).catch(() => null) : Promise.resolve(null)
  ]);
  const [mfRows, qps, pat] = await Promise.all([mfP, seeCon ? qpDay(env, site, day).catch(() => []) : Promise.resolve([]), seeCon ? patrolDay(env, site, day).catch(() => null) : Promise.resolve(null)]);
  const isToday = iso => { try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Beirut", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso)) === day; } catch { return false; } };
  const malfunctions = (mfRows.results || []).filter(r => isToday(r.found_at)).map(r => { const end = r.fixed_at || r.closed_at;
    return { id: r.id, what: r.asset || r.category, category: r.category, location: r.location, desc: String(r.description || "").slice(0, 200), priority: r.priority, status: r.status, provider: r.provider || "",
      from: hm(r.found_at), to: end && isToday(end) ? hm(end) : "", fixed: !!end }; });
  /* tenants closing today (closure / relocation announcement, or the contracts report's departure date) */
  const nb = x => String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const closing = [];
  for (const a of closeAnn.results || []) closing.push({ brand: a.brand, unit: [a.level, a.unit].filter(Boolean).join(" "), why: a.type === "reloc" ? "Relocating — last day in the current unit" : "Final operating day", at: MALL_CLOSE });
  for (const c of closeCon.results || []) { const b = c.tenant || c.account; if (b && !closing.some(x => nb(x.brand) === nb(b))) closing.push({ brand: b, unit: "", why: "Final operating day (contract departure)", at: MALL_CLOSE }); }

  /* ----- shifts: today's cells, plus last night's shift that runs past midnight ----- */
  const C = new Map((cells.results || []).map(c => [c.day + "|" + c.email, c.val]));
  const shifts = [], off = [];
  for (const p of staff) {
    const v = C.get(day + "|" + p.email) || "";
    if (isShift(v)) { const [f, t] = v.split("-"); shifts.push({ name: p.name, first: first(p.name), email: p.email, pos: p.position, title: p.title || p.positionLabel, from: f, to: t <= f ? "24:00" : t, overnight: t <= f }); }
    else if (v) off.push({ name: p.name, code: v.split(/[\s:]/)[0] });
    const y = C.get(yday + "|" + p.email) || "";
    if (isShift(y)) { const [f, t] = y.split("-"); if (t <= f && t !== "00:00") shifts.push({ name: p.name, first: first(p.name), email: p.email, pos: p.position, title: p.title || p.positionLabel, from: "00:00", to: t, carry: true }); }
  }

  /* ----- CCTV team (Dec 2026): same bars, their own lane — names kept by security, cells in cctv_cells ----- */
  const cctv = [];
  try {
    const [cs, cc] = await Promise.all([
      env.DB.prepare("SELECT id, name FROM cctv_staff WHERE site = ? AND active = 1 AND team = 'cctv' ORDER BY sort, id").bind(site).all()
        .catch(() => env.DB.prepare("SELECT id, name FROM cctv_staff WHERE site = ? AND active = 1 ORDER BY sort, id").bind(site).all()),   // before the team column exists
      env.DB.prepare("SELECT day, sid, val FROM cctv_cells WHERE site = ? AND day IN (?, ?)").bind(site, day, yday).all()
    ]);
    const CC = new Map((cc.results || []).map(c => [c.day + "|" + c.sid, c.val]));
    for (const r of cs.results || []) {
      const id = "cctv:" + r.id, v = CC.get(day + "|" + id) || "", y = CC.get(yday + "|" + id) || "";
      if (isShift(v)) { const [f, t] = v.split("-"); cctv.push({ name: r.name, first: first(r.name), title: "CCTV", from: f, to: t <= f ? "24:00" : t, overnight: t <= f }); }
      if (isShift(y)) { const [f, t] = y.split("-"); if (t <= f && t !== "00:00") cctv.push({ name: r.name, first: first(r.name), title: "CCTV", from: "00:00", to: t, carry: true }); }
    }
  } catch {}   // tables not created yet (no CCTV roster at any flagship)

  /* ----- handover of today: each hand-off with its time ----- */
  let handover = null;
  if (hov) {
    const L = JSON.parse(hov.handoffs || "[]");
    handover = { id: hov.id, status: hov.status, startedBy: hov.created_name || "",
      handoffs: L.map(h => ({ by: h.by, at: hm(h.at), receivedBy: h.receivedBy || "", receivedAt: h.receivedAt ? hm(h.receivedAt) : "" })),
      waiting: hov.status === "submitted" && !hov.received_by };
  }

  /* ----- reminders: AM / PM checklists and the two hand-overs, each with its deadline ----- */
  const ck = f => { const L = (runs.results || []).filter(r => r.form === f); const sub = L.find(r => r.status === "submitted");
    return sub ? { done: true, at: hm(sub.submitted_at), by: sub.submitted_name || sub.created_name || "" } : { done: false, started: L.length > 0, by: L.length ? L[0].created_name || "" : "" }; };
  const hs = handover ? handover.handoffs : [];
  const amH = [...hs].reverse().find(h => h.at && h.at >= AM_FROM && h.at < PM_FROM), pmH = [...hs].reverse().find(h => h.at && h.at >= PM_FROM);
  const hOut = h => h ? { done: true, at: h.at, by: h.by, receivedBy: h.receivedBy } : { done: false };
  const reminders = [
    { id: "amCheck", label: "AM Checklist", due: DEADLINES.amCheck, app: "form-am", ...ck("am") },
    { id: "amHandover", label: "AM Handover", due: DEADLINES.amHandover, app: "handover", ...hOut(amH) },
    { id: "pmCheck", label: "PM Checklist", due: DEADLINES.pmCheck, app: "form-pm", ...ck("pm") },
    { id: "pmHandover", label: "PM Handover", due: DEADLINES.pmHandover, app: "handover", ...hOut(pmH) }
  ];

  /* ----- meetings and events ----- */
  const items = (calToday.results || []).map(r => { let x = {}; try { x = JSON.parse(r.extra || "{}"); } catch {}
    return { kind: r.kind, title: r.title, from: r.time_from, to: r.time_to, location: r.location, cancelled: x.status === "Cancelled" }; })
    .filter(x => !x.cancelled);
  const meetings = items.filter(x => x.kind === "mom");
  for (const m of momToday.results || []) if (!meetings.some(x => x.title.toLowerCase() === m.title.toLowerCase())) meetings.push({ kind: "mom", title: m.title, from: "", to: "", status: m.status });

  return {
    site, siteName: d.siteName(site), day, now: d.hm(),
    shifts, off, cctv,
    handover, reminders, restroom, closing,
    meetings, events: items.filter(x => x.kind !== "mom"),
    actions: { open: Number(acts && acts.n || 0), late: Number(acts && acts.late || 0) },
    /* contractor access is information only: who attended and when (no overdue / late flags) */
    contractors: cons && cons.map(v => ({ id: v.id, company: v.company || v.tenant, tenant: v.tenant, work: v.work, from: v.timeFrom, to: v.timeTo, src: v.src,
      state: v.state, workers: v.workers, inAt: v.inAt ? hm(v.inAt) : "", outAt: v.outAt ? hm(v.outAt) : "" })),
    malfunctions,
    patrol: pat && pat.points.length ? pat.rounds.map(r => ({ name: r.name, from: r.from, to: r.to, done: r.done, total: r.total, issues: r.issues, guards: r.guards })) : [],
    quickPasses: qps.map(q => ({ id: q.id, at: q.at, until: q.until, name: q.name, company: q.company, tenant: q.tenant, reason: q.reason, by: q.decidedBy, usedAt: q.usedHm, code: q.code, state: q.state })),
    /* Loading Gate: today's counts and every refused scan (a red mark on the timeline at the time of the scan) */
    gate: gate && { in: gate.counts.in, out: gate.counts.out, workers: gate.counts.workers,
      refused: gate.list.filter(x => x.decision === "out").map(x => ({ at: hm(x.at), contractor: x.contractor || "", tenant: x.tenant || "", req: x.req || "", reason: x.reason || "", by: x.by || "" })) },
    sites: d.sites
  };
}
