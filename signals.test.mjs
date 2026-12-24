import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stages, specimen } from "./signals.mjs";

test("each tag includes the selected status in readable text", () => {
  for (const [stage, {label}] of Object.entries(stages)) {
    assert.equal(specimen(stage, "tag"), `<span class="ps-signal ps-tag" data-stage="${stage}">${label}</span>`);
  }
});
test("each notice explains the next action", () => {
  for (const [stage, {label, detail}] of Object.entries(stages)) {
    const html = specimen(stage, "notice");
    assert.ok(html.includes(`data-stage="${stage}"`));
    assert.ok(html.includes(`<strong>${label}</strong>`));
    assert.ok(html.includes(`<p>${detail}</p>`));
  }
});
test("unknown inputs cannot become exported markup", () => {
  for (const stage of ["toString", "", "<img>"]) assert.throws(() => specimen(stage, "tag"), RangeError);
  assert.throws(() => specimen("ready", "other"), RangeError);
});
function luminance(hex) {
  const [r, g, b] = hex.match(/\w\w/g).map(pair => parseInt(pair, 16) / 255)
    .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
}
test("all three shipped ink and stock pairs exceed 4.5 to 1 contrast", () => {
  const css = readFileSync(new URL("./kit.css", import.meta.url), "utf8");
  const pairs = [...css.matchAll(/--ps-ink: #(\w{6});\s*--ps-stock: #(\w{6});/g)];
  assert.equal(pairs.length, Object.keys(stages).length);
  for (const [, ink, stock] of pairs) assert.ok((luminance(stock) + .05) / (luminance(ink) + .05) >= 4.5);
});
