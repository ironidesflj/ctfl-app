// A promoção só é permitida depois da publicação das duas cópias e das rotas.
import { verifyVersions } from "./lib/axon-versions.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(url + " HTTP " + response.status);
  return Buffer.from(await response.arrayBuffer());
}
const [app, hub, xml] = await Promise.all(
  [
    "https://ctfl-app.vercel.app/manifest.jsonl",
    "https://noos.study/manifestos/SYN.jsonl",
    "https://noos.study/sitemap.xml",
  ].map(download)
);
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
assert.equal(hash(app), hash(hub), "publicações divergentes");
const parse = (bytes) =>
  bytes
    .toString()
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
const published = parse(hub);
verifyVersions(published, parse(fs.readFileSync("public/manifest.jsonl")));
const ids = new Set(published.map((r) => r.id));
const urls = Array.from(xml.toString().matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
const sitemap = new Set(urls);
assert.equal(sitemap.size, urls.length, "sitemap duplicado");
const alternates = new Set(
  Array.from(xml.toString().matchAll(/hreflang="en" href="([^"]+)"/g), (m) => m[1])
);
assert.equal(urls.filter((url) => url.includes("/q/SYN-")).length, ids.size);
for (const id of ids)
  for (const lang of ["pt", "en"]) {
    const url = "https://noos.study/" + lang + "/q/" + id + "/";
    assert((lang === "pt" ? sitemap : alternates).has(url), url);
  }
const dir = "src/synapse/data/";
const live = dir + "axon-live-ids.json";
const candidate = dir + "axon-public-ids.json";
const map = JSON.parse(fs.readFileSync(candidate));
const active = JSON.parse(fs.readFileSync(live));
for (const [id, pub] of Object.entries(active)) {
  assert(ids.has(pub) && map[id] === pub, pub);
}
console.log(hash(app), ids.size, "SYN", sitemap.size, "URLs totais");
if (process.argv.includes("--activate")) {
  assert.equal(hash(app), hash(fs.readFileSync("public/manifest.jsonl")));
  assert.deepEqual(new Set(Object.values(map)), ids);
  fs.copyFileSync(candidate, live);
} else {
  assert.deepEqual(new Set(Object.values(active)), ids, "links ativos divergentes do Hub");
}
