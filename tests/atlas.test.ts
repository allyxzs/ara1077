import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, AtlasError, demoBridges } from "../src/atlas.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo atlas summary", () => {
  const s = analyze({ bridges: demoBridges() });
  assert.equal(s.count, 6);
  assert.equal(s.mean_age_years, 55);
  assert.equal(s.total_length_m, 1405);
  assert.equal(s.oldest, "Vale Verde Bridge");
  assert.equal(s.oldest_age_years, 87);
  assert.deepEqual(s.by_condition, { good: 2, fair: 2, poor: 1, critical: 1 });
  assert.equal(s.by_region.Central, 2);
  assert.equal(s.by_river["Rio Claro"], 2);
  assert.equal(s.bridges[0].age_years, 87);
});

test("ages use the fixed reference year", () => {
  const s = analyze({ bridges: [{ name: "X", river: "R", region: "N", year: 2026, length_m: 10, condition: "good", x: 1, y: 2 }] });
  assert.equal(s.bridges[0].age_years, 0);
});

test("invalid input throws", () => {
  assert.throws(() => analyze({ bridges: [] }), AtlasError);
  assert.throws(() => analyze({}), AtlasError);
  assert.throws(() => analyze({ bridges: [{ name: "X", river: "R", region: "N", year: 3000, length_m: 1, condition: "good" }] }), AtlasError);
  assert.throws(() => analyze({ bridges: [{ name: "X", river: "R", region: "N", year: 2000, length_m: 1, condition: "shiny" }] }), AtlasError);
  assert.throws(() => analyze({ bridges: [{ name: "X", river: "R", region: "N", year: 2000, length_m: 1, condition: "good", x: 101 }] }), AtlasError);
});

test("example file parses and chart is deterministic", () => {
  const raw = JSON.parse(readFileSync(new URL("../exemplo/pontes.json", import.meta.url), "utf-8"));
  assert.equal(analyze(raw).count, 6);
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("critical"));
});
