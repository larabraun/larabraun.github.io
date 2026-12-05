import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Expose the original images to the CMS media library; the site still uses Astro's optimized images.
export default function adminMedia() {
  return {
    name: "admin-media",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const root = path.dirname(fileURLToPath(import.meta.url));
        const assets = path.resolve(root, "../src/assets");
        const output = path.join(fileURLToPath(dir), "src", "assets");
        await mkdir(output, { recursive: true });
        await Promise.all([
          cp(path.join(assets, "projects"), path.join(output, "projects"), { recursive: true }),
          cp(path.join(assets, "shop"), path.join(output, "shop"), { recursive: true }),
          cp(path.join(assets, "uploads"), path.join(output, "uploads"), { recursive: true }),
          cp(path.join(assets, "portrait.png"), path.join(output, "portrait.png")),
          cp(path.join(assets, "fonts", "sacramento.woff2"), path.join(fileURLToPath(dir), "admin", "sacramento.woff2")),
        ]);
      },
    },
  };
}
