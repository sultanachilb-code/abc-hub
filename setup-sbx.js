/* Sandbox workflow helper (.github/workflows/sandbox.yml): reads wrangler's JSON on stdin.
   find → id of hub-db-sandbox · tables → "--table a --table b…" · hasSession → 1 when SESSION_SECRET is set */
let s = "";
process.stdin.on("data", d => s += d).on("end", () => {
  const mode = process.argv[2];
  let j; try { j = JSON.parse(s); } catch { j = null; }
  if (mode === "find") { const x = (j || []).find(d => d.name === "hub-db-sandbox"); process.stdout.write(x ? x.uuid : ""); }
  else if (mode === "tables") process.stdout.write(((j && j[0] && j[0].results) || []).map(r => "--table " + r.name).join(" "));
  else if (mode === "hasSession") process.stdout.write(Array.isArray(j) && j.some(x => x.name === "SESSION_SECRET") ? "1" : "0");
});
