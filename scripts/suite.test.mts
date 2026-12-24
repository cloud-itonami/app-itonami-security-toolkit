import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { neighbours, passed, pins } from "./suite.mts";

const edn = readFileSync(new URL("../nbb.edn", import.meta.url), "utf8");

test("reads the libraries nbb.edn pins", () => {
  const p = pins(edn);
  assert.deepEqual(p.roots, ["lib/kotoba.coll", "lib/kotoba.test", "lib/kotoba.text"]);
  assert.match(p.sha, /^[0-9a-f]{40}$/);
});

test("refuses a short commit id and mixed commits", () => {
  const sha = pins(edn).sha;
  assert.throws(() => pins(edn.replaceAll(sha, "abc123")), /full commit id/);
  assert.throws(() => pins(edn.replace(sha, "0".repeat(40))), /share one/);
});

test("follows a library to its neighbours and stays inside lib/", () => {
  assert.deepEqual(neighbours("lib/kotoba.test", '{a {:local/root "../kotoba.text"}} ; {:local/root "../old"}'), ["lib/kotoba.text"]);
  assert.throws(() => neighbours("lib/a", '{a {:local/root "../../../x"}}'), /outside lib/);
});

test("accepts only one finished run without failures", () => {
  const ran = (n: number, f: number, e: number) => `Ran 3 tests containing ${n} assertions.\n${f} failures, ${e} errors.\n`;
  assert.equal(passed(ran(9, 0, 0)), true);
  for (const bad of ["", ran(9, 1, 0), ran(9, 0, 1), ran(0, 0, 0), ran(9, 0, 0) + ran(9, 0, 0)]) assert.equal(passed(bad), false);
});
