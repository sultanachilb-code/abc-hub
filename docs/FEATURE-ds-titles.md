# Department store titles and Verdun DS shifts (Dec 2026)

**Titles.** In Dbayeh, Achrafieh and Verdun Department Stores (`DS_SITES` in the worker) the operations team shows store titles:
Senior Mall Supervisor → **Floor Manager**, Mall Supervisor → **Deputy Floor Manager**. Same position keys (`SMS`, `MS`), same rights —
only the name shown changes (`posLabel(position, site)`): people lists, schedule, handover, brief, emails, usage report. The malls keep
the old titles. Admin's position pickers keep the hub position names.

**Verdun DS shifts.** The schedule's shift picker shows two fixed "Store shifts" for VRS first — 09:00–17:00 and 14:30–22:30
(`SITE_SHIFTS` in tools/schedule.html) — then the usual shifts and custom hours, for every user.
