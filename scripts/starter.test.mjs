import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { templateManifestSchema, templateViewDefinitions } from "../products/popinet/snapshot/template-manifest.mjs";

const load = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const all = await load("../products/popinet/examples/all-views.json");
const studio = await load("../examples/studio-sluzeb/manifest.json");

test("Studio and the all-views example pass the POPInet format", () => {
  for (const manifest of [studio, all]) {
    const result = templateManifestSchema.safeParse(manifest);
    assert.ok(result.success, result.success ? undefined : JSON.stringify(result.error.issues));
    assert.ok(manifest.catalog.name.cs && manifest.catalog.name.en);
  }
  assert.equal(studio.views["service.archive"].variants["studio-list"].options.desktopColumns, 1);
});

test("all views, component alternatives and visual examples are present", async () => {
  const visual = await readFile(new URL("../examples/studio-sluzeb/preview.html", import.meta.url), "utf8");
  for (const [view, definition] of Object.entries(templateViewDefinitions)) {
    assert.ok(all.views[view], view);
    const variants = Object.values(all.views[view].variants);
    for (const component of definition.components) {
      assert.ok(variants.some((variant) => variant.component === component), view + " · " + component);
    }
    assert.ok(visual.includes('data-view="' + view + '"'), view);
  }
  assert.deepEqual(new Set(Object.values(all.parts.navigation.variants).map((variant) => variant.options.submenuDisplay)), new Set(["classic", "overlay", "columns"]));
  assert.ok(visual.includes('data-view="navigation.part"'));
  assert.doesNotMatch(visual, /<script\b|<iframe\b|<(?:link|img)[^>]+https?:/i);
});

test("unsupported component source, custom fallback and pay action fail the same schema", () => {
  for (const update of [
    (data) => { data.views["home.page"].variants["studio-home"].bind.title = "literal.customer"; },
    (data) => { data.views["home.page"].variants["studio-home"].fallbacks.desktopImage = "https://example.invalid/photo"; },
    (data) => { data.views["service.single"].variants["studio-detail"].actions = ["payment.provider"]; },
  ]) {
    const draft = structuredClone(studio);
    update(draft);
    assert.equal(templateManifestSchema.safeParse(draft).success, false);
  }
});

test("the documented CLI checks both manifests", () => {
  const output = execFileSync(process.execPath, ["scripts/validate.mjs", "examples/studio-sluzeb/manifest.json",
    "products/popinet/examples/all-views.json"], { encoding: "utf8" });
  assert.match(output, /OK studio-sluzeb@1.0.0/);
  assert.match(output, /OK ukazka-vsech-pohledu@1.0.0/);
});
