/* Sandbox workflow helper (.github/workflows/sandbox.yml)
   find       → id of hub-db-sandbox (wrangler d1 list --json on stdin)
   tables     → "--table a --table b…" (wrangler d1 execute --json on stdin)
   hasSession → 1 when SESSION_SECRET is set (wrangler secret list on stdin)
   import <file.sql> <database id> → loads a `wrangler d1 export` into the sandbox database:
       ordinary statements in files of up to 4 MB (wrangler d1 execute --file); statements over D1's 100 KB limit
       (rows holding big texts, e.g. pictures kept as text) are sent one by one through the D1 API with bound values. */
const fs = require("fs"), { execFileSync } = require("child_process");
const mode = process.argv[2];

if (mode !== "import") {
  let s = "";
  process.stdin.on("data", d => s += d).on("end", () => {
    let j; try { j = JSON.parse(s); } catch { j = null; }
    if (mode === "find") { const x = (j || []).find(d => d.name === "hub-db-sandbox"); process.stdout.write(x ? x.uuid : ""); }
    else if (mode === "tables") process.stdout.write(((j && j[0] && j[0].results) || []).map(r => "--table " + r.name).join(" "));
    else if (mode === "hasSession") process.stdout.write(Array.isArray(j) && j.some(x => x.name === "SESSION_SECRET") ? "1" : "0");
  });
} else {
  (async () => {
    const [file, dbId] = process.argv.slice(3), sql = fs.readFileSync(file, "utf8");
    /* split into statements on ";" outside quotes ('…' with '' inside, "…" identifiers) */
    const st = []; let cur = 0, q = "";
    for (let i = 0; i < sql.length; i++) {
      const c = sql[i];
      if (q) { if (c === q) { if (sql[i + 1] === q) i++; else q = ""; } }
      else if (c === "'" || c === '"') q = c;
      else if (c === ";") { const t = sql.slice(cur, i).trim(); if (t) st.push(t); cur = i + 1; }
    }
    const rest = sql.slice(cur).trim(); if (rest) st.push(rest);
    const LIMIT = 95000, small = [], big = [];
    for (const s of st) (Buffer.byteLength(s) > LIMIT ? big : small).push(s);
    console.log(`statements: ${st.length} (${big.length} over 100 KB)`);
    /* ordinary statements, in files of ~4 MB */
    let part = [], size = 0, n = 0;
    const flush = () => { if (!part.length) return; const f = `sbx-part-${++n}.sql`; fs.writeFileSync(f, part.join(";\n") + ";\n");
      execFileSync("npx", ["-y", "wrangler@4", "d1", "execute", "hub-db-sandbox", "--remote", "--file", f, "-y"], { stdio: ["ignore", "ignore", "inherit"] }); fs.unlinkSync(f); part = []; size = 0; };
    for (const s of small) { const b = Buffer.byteLength(s) + 2; if (size + b > 4e6) flush(); part.push(s); size += b; }
    flush();
    console.log(`loaded in ${n} file(s)`);
    /* big rows through the API, values bound */
    const API = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/d1/database/${dbId}/query`;
    let ok = 0, bad = 0;
    for (const s of big) {
      const m = /^INSERT INTO\s+("(?:[^"]|"")+"|[^\s(]+)\s*(\((?:"(?:[^"]|"")*"|[^)"])*\))?\s*VALUES\s*\(([\s\S]*)\)$/i.exec(s);
      if (!m) { bad++; console.log("::warning::skipped a long statement that is not a plain INSERT"); continue; }
      const vals = []; let i = 0; const v = m[3], cols = m[2] || "";
      while (i < v.length) {
        while (/[\s,]/.test(v[i])) i++;
        if (i >= v.length) break;
        if (v[i] === "'") { let o = ""; i++; for (; i < v.length; i++) { if (v[i] === "'") { if (v[i + 1] === "'") { o += "'"; i++; } else { i++; break; } } else o += v[i]; } vals.push(o); }
        else { let j = i; while (j < v.length && v[j] !== ",") j++; const t = v.slice(i, j).trim(); i = j;
          if (/^NULL$/i.test(t)) vals.push(null); else if (/^X'/i.test(t)) vals.push({ hex: t.slice(2, -1) }); else vals.push(Number(t)); }
      }
      const r = await fetch(API, { method: "POST", headers: { authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, "content-type": "application/json" },
        body: JSON.stringify({ sql: `INSERT OR REPLACE INTO ${m[1]} ${cols} VALUES (${vals.map(x => x && x.hex !== undefined ? "unhex(?)" : "?").join(",")})`,   // pictures: sent as hex, turned back into bytes
          params: vals.map(x => x && x.hex !== undefined ? x.hex : x) }) });
      const j = await r.json().catch(() => ({}));
      if (j.success) ok++; else { bad++; console.log("::warning::a long row was not copied: " + JSON.stringify(j.errors || j).slice(0, 200)); }
    }
    console.log(`long rows: ${ok} copied, ${bad} not copied`);
  })().catch(e => { console.error("::error::" + e.message); process.exit(1); });
}
