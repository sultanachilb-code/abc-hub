# CCTV team roster (Dec 2026)

Under the operations table of **Operations Schedule**, each flagship has a **CCTV Team** table.

- **Who edits:** the flagship's security — Security Manager, deputy and security supervisors (role `SECURITY`, any position except
  Site Visit Officer), the Head of Security, and Admin (`rights().cctv`). The mall's Security Manager also keeps the roster of the
  department store he covers (Verdun Mall → Verdun DS, Achrafieh Mall → Achrafieh DS); each property has its own roster.
  Everyone else who opens the schedule sees it read-only. The Schedule tile is now open to security positions (`SEC`, `SECM`, `HOS`).
- **Names only:** CCTV operators have no hub accounts. Names are typed once (`＋ Add CCTV team member`), stay every week, and can be
  moved up, renamed or removed (removed = hidden; past weeks keep their shifts).
- **Shifts:** CCTV presets 07–15, 15–23, 23–07 and 12-hour 07–19 / 19–07, plus the usual shifts, custom hours and status codes.
  48-hour weekly total as for operations. "On duty" counts day (D), evening (E) and night (N) cover.
- **Storage:** `cctv_staff` and `cctv_cells` (created on first use, meta `cctv:v1`). Cells are keyed `cctv:<id>` and kept apart
  from `sched_cells`, so the brief, Today, schedule emails and the data explorer still read the operations team only.
- **API:** `GET ops/schedule` also returns `cctv` and the CCTV cells; `POST ops/schedule` saves `cctv:<id>` cells for security;
  `POST ops/cctv/staff` `{op: add | rename | remove | move}`.

## Light red + Day to Day timeline (16 Dec 2026)
- The CCTV table on the schedule is light red (header `#F4C7C3`, shifts `rgba(229,115,115,.18)`, night shifts a shade darker).
- `GET ops/today` returns `cctv` (today's CCTV shifts + last night's overnight carry-over); the home **Day to Day Operations**
  timeline draws them in their own lane under "Team on shift", light red `#E57373` with dark red text, legend "CCTV on shift".
  Same switch as the shift lane (Landing pages → lane "shift").
- 16 Dec 2026: the CCTV Team section always shows on the schedule for everyone who opens it (operations team included), with an empty note until security adds names.
- 16 Dec 2026: the WhatsApp schedule picture includes the CCTV Team (light red section with its own on-duty line) under the operations team.

## Liban Park Team (16 Dec 2026)
- Second name-only roster under the CCTV Team, every flagship, **blue** (header `#CFE0F5`, shifts `rgba(61,124,201,.16)`).
- Kept by the flagship's management and Senior Mall Supervisor (`rights().lp` = opsLead); everyone else who opens the schedule sees it.
- Same table: `cctv_staff` gets a `team` column (`cctv` | `lp`, migration meta `cctv:v2`); cells in `cctv_cells` keyed `lp:<id>`.
  `POST ops/cctv/staff` takes `team`; `GET ops/schedule` returns `lp`.
- Usual shift presets and custom hours (no team presets). Included in Copy / Clear week and in the WhatsApp picture.
- Not on the Day to Day timeline (CCTV only).

## Security Schedule, aligned tables (16 Dec 2026)
- New roster **Security Schedule** (team `sec`, keys `sec:<id>`), first under the operations team, dark slate header, kept by security (`rights().sec`).
- Security (Security Manager, deputy, supervisors) can also edit the **Liban Park Team** (`rights().lp` = opsLead or security).
- CCTV and Security shifts use the operations shift colours (morning / midday / evening / night); only the header keeps the team colour.
  Liban Park keeps its blue cells.
- Every schedule table uses the same columns (`table.grid.al` + colgroup: name 230 px, 7 equal days, total 72 px), so they line up.
- Order on the page and in the WhatsApp picture: Operations → Security → CCTV → Liban Park.
