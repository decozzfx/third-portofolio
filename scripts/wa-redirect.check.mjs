// Run: node scripts/wa-redirect.check.mjs  (Node 24, strips TS types natively)
import assert from "node:assert/strict";
import { buildWaUrl } from "../src/lib/wa-redirect.ts";
import { onRequestGet } from "../functions/wa/[loc].ts";

const call = (loc, qs = "", env = {}, referer) =>
  onRequestGet({
    request: new Request(`https://decoz.top/wa/${loc}${qs}`, {
      headers: referer ? { referer } : {},
    }),
    params: { loc },
    env,
  });

const points = [];
const env = { WA_CLICKS: { writeDataPoint: (p) => points.push(p) } };

let r = call("hero", "?text=Halo%20kak%20%26%20hi", env, "https://decoz.top/works/x?secret=1");
assert.equal(r.status, 302);
assert.equal(r.headers.get("cache-control"), "no-store");
const loc = new URL(r.headers.get("location"));
assert.equal(loc.host, "wa.me");
assert.equal(loc.searchParams.get("text"), "Halo kak & hi");
assert.deepEqual(points[0], { indexes: ["hero"], blobs: ["hero", "/works/x"], doubles: [1] });

for (const bad of ["Bad_Loc", "x".repeat(41), "a.b"]) {
  call(bad, "", env);
  assert.equal(points.at(-1).indexes[0], "unknown");
}

r = call("hero", `?text=${"a".repeat(5000)}`);
assert.equal(new URL(r.headers.get("location")).searchParams.get("text").length, 600);

// Boundary cut must not split a surrogate pair (encodeURIComponent would throw).
for (const t of ["a".repeat(599) + "😀"]) {
  r = call("hero", `?text=${encodeURIComponent(t)}`);
  assert.equal(r.status, 302);
  assert.equal(new URL(r.headers.get("location")).host, "wa.me");
}

assert.doesNotThrow(() => buildWaUrl("a\ud800b")); // lone surrogate

r = call("hero");
assert.match(new URL(r.headers.get("location")).searchParams.get("text"), /^Halo kak/);

const boom = { WA_CLICKS: { writeDataPoint: () => { throw new Error("x"); } } };
assert.equal(call("hero", "", boom).status, 302);
assert.equal(call("hero", "", {}).status, 302);

for (const q of ["?text=//evil.com", "?text=https://evil.com"]) {
  assert.equal(new URL(call("hero", q).headers.get("location")).host, "wa.me");
}
console.log("wa-redirect: ok");
