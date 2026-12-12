import { readFile } from "node:fs/promises";
import { templateManifestSchema } from "../products/popinet/snapshot/template-manifest.mjs";

const inputs = process.argv.slice(2);
if (inputs.length === 0) {
  console.error("Usage: npm run validate -- <manifest.json> [more-manifests.json]");
  process.exitCode = 1;
}

for (const path of inputs) {
  try {
    const data = JSON.parse(await readFile(path, "utf8"));
    const result = templateManifestSchema.safeParse(data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        console.error(`${path}:${issue.path.join(".")}: ${issue.message}`);
      }
      process.exitCode = 1;
      continue;
    }
    const manifest = result.data;
    const min = manifest.renderer.minVersion.split(".").map(Number);
    if (!manifest.catalog || min[0] > 1 || min[1] > 0 || min[2] > 0) {
      console.error(`${path}: Catalog metadata and compatibility with popinet.sections@1.0.0 are required for this starter.`);
      process.exitCode = 1;
      continue;
    }
    console.log(`OK ${manifest.themeId}@${manifest.themeVersion}`);
  } catch (error) {
    console.error(`${path}: ${error.message}`);
    process.exitCode = 1;
  }
}
