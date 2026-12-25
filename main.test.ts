import test from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("line is 1-160 characters", () => {
  assert.ok(LINE.length >= 1 && LINE.length <= 160, `length ${LINE.length}`);
});

test("line is a single line", () => {
  assert.ok(!LINE.includes("\n"));
  assert.ok(!LINE.includes("\r"));
});
