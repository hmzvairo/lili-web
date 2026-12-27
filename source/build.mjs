// Builds the static GitHub Pages copy of Lili into
// ~/workspace/github-publish/lili-web/ (deployable as-is).
// Run from the hasad artifact root:  bun .lili-web-build/build.mjs
import tailwindPlugin from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";

const outdir = `${process.env.HOME}/workspace/github-publish/lili-web`;
await rm(outdir, { force: true, recursive: true });

const result = await Bun.build({
  entrypoints: ["./.lili-web-build/index.html"],
  outdir,
  plugins: [tailwindPlugin],
  minify: true,
  publicPath: "./",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
console.log(`built ${result.outputs.length} files -> ${outdir}`);
