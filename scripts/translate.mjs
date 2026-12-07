// Usage: ANTHROPIC_API_KEY=... npm run translate
// Edit messages/en.json only. This fills/refreshes mr.json and hi.json for every
// key that is new or whose English text changed, then lists them in messages/review-needed.json
// so a native speaker can approve them before you deploy.
import fs from "node:fs";
import crypto from "node:crypto";

const TARGETS = { mr: "Marathi", hi: "Hindi" };
const MODEL = process.env.TRANSLATE_MODEL ?? "claude-sonnet-5-5";
const key = process.env.ANTHROPIC_API_KEY;
if (!key) { console.error("Set ANTHROPIC_API_KEY"); process.exit(1); }

const read = (p, d = {}) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : d);
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 12);

function flatten(o, p = "", out = {}) {
  for (const [k, v] of Object.entries(o)) {
    const path = p ? `${p}.${k}` : k;
    if (v && typeof v === "object") flatten(v, path, out); else out[path] = v;
  }
  return out;
}
function unflatten(flat) {
  const root = {};
  for (const [path, v] of Object.entries(flat)) {
    const parts = path.split(".");
    let cur = root;
    parts.forEach((part, i) => {
      if (i === parts.length - 1) { cur[part] = v; return; }
      cur[part] ??= /^\d+$/.test(parts[i + 1]) ? [] : {};
      cur = cur[part];
    });
  }
  return root;
}

const en = flatten(read("messages/en.json"));
const oldHashes = read("messages/.source-hashes.json");
const newHashes = Object.fromEntries(Object.entries(en).map(([k, v]) => [k, hash(v)]));
const review = {};

for (const [loc, language] of Object.entries(TARGETS)) {
  const existing = flatten(read(`messages/${loc}.json`));
  const todo = Object.keys(en).filter((k) => !(k in existing) || oldHashes[k] !== newHashes[k]);
  const result = Object.fromEntries(Object.keys(en).filter((k) => k in existing).map((k) => [k, existing[k]]));
  if (todo.length) {
    console.log(`${loc}: translating ${todo.length} string(s)…`);
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: MODEL, max_tokens: 8000,
        system: `You are a professional medical translator for an Indian eye and dental clinic website. Translate English to ${language}. Return ONLY a JSON object with exactly the same keys. Keep {placeholders}, numbers, "WhatsApp", "Google Maps" and the clinic name unchanged. Use a neutral, factual, respectful tone. Never add promotional claims, superlatives, guarantees or discounts (Indian medical advertising rules). Prefer terms patients actually use; transliterate common English dental terms (e.g. root canal) into Devanagari.`,
        messages: [{ role: "user", content: JSON.stringify(Object.fromEntries(todo.map((k) => [k, en[k]]))) }],
      }),
    });
    const data = await res.json();
    if (!res.ok) { console.error(data); process.exit(1); }
    const text = data.content.filter((b) => b.type === "text").map((b) => b.text).join("").replace(/```json|```/g, "").trim();
    Object.assign(result, JSON.parse(text));
    review[loc] = todo;
  }
  fs.writeFileSync(`messages/${loc}.json`, JSON.stringify(unflatten(result), null, 2) + "\n");
}
fs.writeFileSync("messages/.source-hashes.json", JSON.stringify(newHashes, null, 2) + "\n");
fs.writeFileSync("messages/review-needed.json", JSON.stringify(review, null, 2) + "\n");
console.log("Done. Have a native speaker check messages/review-needed.json keys before deploying.");
