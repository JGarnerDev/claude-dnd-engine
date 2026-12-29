// Vite plugin: writes the player site's service worker (sw.js), so a guide opened once
// also opens with no signal. The worker's source is offline-worker.js; the plugin puts
// the build's file list and a version made from the files' contents at its top.

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const WORKER = fileURLToPath(new URL("./offline-worker.js", import.meta.url));

export interface BuiltFile {
  name: string;
  content: string | Uint8Array;
}

/** sw.js's text for one build: same files, same text. */
export function workerText(files: readonly BuiltFile[], worker: string): string {
  const sorted = [...files].sort((a, b) => (a.name < b.name ? -1 : 1));
  const hash = createHash("sha256").update(worker);
  for (const f of sorted) hash.update(f.name).update(f.content);
  const version = hash.digest("hex").slice(0, 12);
  // The page is saved as "./": Cloudflare redirects /index.html to /, and a browser
  // refuses a saved redirect as the answer to opening a page.
  const names = sorted.map((f) => (f.name === "index.html" ? "./" : `./${f.name}`));
  return `const VERSION = "${version}";\nconst FILES = ${JSON.stringify(names)};\n${worker}`;
}

export function offline(): Plugin {
  return {
    name: "player-site-offline",
    apply: "build",
    enforce: "post",
    generateBundle: {
      // After Vite has put index.html in the bundle.
      order: "post",
      handler(_, bundle) {
        const files = Object.values(bundle).map((f) => ({
          name: f.fileName,
          content: f.type === "chunk" ? f.code : f.source,
        }));
        if (!files.some((f) => f.name === "index.html"))
          this.error("index.html isn't in the bundle yet, so the site would not open offline");
        this.emitFile({
          type: "asset",
          fileName: "sw.js",
          source: workerText(files, readFileSync(WORKER, "utf8")),
        });
      },
    },
  };
}
