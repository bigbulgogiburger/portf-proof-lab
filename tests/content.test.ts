import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/data/portfolio";

test("project ids are unique lowercase kebab-case slugs", () => {
  const ids = projects.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, `duplicate id in ${ids.join(", ")}`);
  for (const id of ids)
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `bad project id: ${id}`);
});
