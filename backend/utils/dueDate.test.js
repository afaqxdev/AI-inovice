// run (from backend/): node --test utils/dueDate.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { dueDateFromPrompt, toYMD } from "./dueDate.js";

const today = new Date(2026, 11, 1); // 2026-12-01

test("relative due phrases", () => {
  assert.equal(dueDateFromPrompt("Consulting, due in 14 days", today), "2026-12-15");
  assert.equal(dueDateFromPrompt("payment in 2 weeks", today), "2026-12-15");
  assert.equal(dueDateFromPrompt("due in 1 month", today), "2027-01-01");
  assert.equal(dueDateFromPrompt("terms: Net 30", today), "2026-12-31");
  assert.equal(dueDateFromPrompt("due tomorrow", today), "2026-12-02");
});

test("no phrase -> empty", () => {
  assert.equal(dueDateFromPrompt("Built a landing page for 800", today), "");
});

test("toYMD is local date", () => {
  assert.equal(toYMD(today), "2026-12-01");
});
