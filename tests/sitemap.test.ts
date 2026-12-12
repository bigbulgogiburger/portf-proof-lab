import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import sitemap from "../src/app/sitemap";
import { projects } from "../src/data/portfolio";

const original = process.env.NEXT_PUBLIC_SITE_URL;
afterEach(() => {
  if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = original;
});

test("sitemap is empty when NEXT_PUBLIC_SITE_URL is not set", () => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
  assert.deepEqual(sitemap(), []);
});

test("sitemap lists the home page and one detail page per project", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.example";
  const entries = sitemap();
  assert.equal(entries.length, 1 + projects.length);
  assert.equal(entries[0].url, "https://portfolio.example");
  assert.deepEqual(
    entries.slice(1).map((e) => e.url),
    projects.map((p) => `https://portfolio.example/projects/${p.id}`),
  );
});
