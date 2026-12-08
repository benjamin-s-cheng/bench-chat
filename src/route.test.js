import assert from "node:assert/strict";
import test from "node:test";
import { reply, route } from "./route.js";

test("plant is not a plan", () => {
  assert.equal(route("plant the basil"), "desk");
});

test("import error mentions the venv", () => {
  const result = reply("ModuleNotFoundError: no module named kiln");
  assert.equal(result.specialist, "debugger");
  assert.match(result.reply, /venv/);
});

test("scribe drops filler", () => {
  const result = reply("rewrite this: I just really need a shorter note");
  assert.equal(result.specialist, "scribe");
  assert.equal(result.reply.toLowerCase().includes("really"), false);
});
