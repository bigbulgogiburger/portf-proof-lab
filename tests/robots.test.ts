import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import robots from "../src/app/robots";

const original = process.env.NEXT_PUBLIC_SITE_URL;
afterEach(() => {
  if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = original;
});

function disallowed(): string[] {
  const rules = robots().rules;
  const list = Array.isArray(rules) ? rules : [rules];
  return list.flatMap((r) =>
    r.disallow === undefined ? [] : ([] as string[]).concat(r.disallow),
  );
}

test("robots blocks the API and print routes", () => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
  const blocked = disallowed();
  assert.ok(blocked.includes("/api/"));
  assert.ok(blocked.includes("/print"));
});

test("robots omits the sitemap without a site URL", () => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
  assert.equal(robots().sitemap, undefined);
  assert.ok(!("sitemap" in robots()));
});

test("robots points to the sitemap when the site URL is set", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.example";
  assert.equal(robots().sitemap, "https://portfolio.example/sitemap.xml");
});
