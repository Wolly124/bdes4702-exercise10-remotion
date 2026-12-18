/**
 * Batch render script — generates a personalized welcome video for each guest.
 * Usage: node render-all.mjs
 *
 * This demonstrates the scalable programmatic video pipeline:
 * instead of manually editing 30+ videos in After Effects,
 * we define one template and render variations automatically.
 */

import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const GUEST_NAMES = [
  "Alice", "Bob", "Charlie", "Diana", "Ethan",
  "Fiona", "George", "Hannah", "Isaac", "Julia",
  "Kevin", "Laura", "Michael", "Nadia", "Oliver",
  "Priya", "Quinn", "Rachel", "Sam", "Tina",
  "Uma", "Victor", "Wendy", "Xavier", "Yara",
  "Zara", "Amir", "Bella", "Carlos", "Devi",
];

async function main() {
  const outDir = path.join(__dirname, "out");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  console.log("Bundling Remotion project...");
  const bundled = await bundle({
    entryPoint: path.join(__dirname, "src/index.ts"),
    webpackOverride: (config) => config,
  });

  for (const name of GUEST_NAMES) {
    const compositionId = `Welcome-${name}`;
    console.log(`Rendering ${compositionId}...`);

    const composition = await selectComposition({
      serveUrl: bundled,
      id: compositionId,
    });

    await renderMedia({
      composition,
      serveUrl: bundled,
      codec: "h264",
      outputLocation: path.join(outDir, `welcome-${name.toLowerCase()}.mp4`),
    });

    console.log(`Done: welcome-${name.toLowerCase()}.mp4`);
  }

  console.log(`\nAll ${GUEST_NAMES.length} videos rendered to ./out/`);
}

main().catch(console.error);
