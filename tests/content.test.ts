import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/data/portfolio";

test("each project lists its tags without duplicates", () => {
  for (const p of projects) {
    const normalized = p.tags.map((t) => t.trim().toLowerCase());
    assert.equal(
      new Set(normalized).size,
      p.tags.length,
      `${p.id} has duplicate tags: ${p.tags.join(", ")}`,
    );
  }
});
