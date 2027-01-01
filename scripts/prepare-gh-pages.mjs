import { existsSync } from "node:fs";
import { join } from "node:path";

const clientDir = join(process.cwd(), "dist", "client");

// GitHub Pages serves index.html for the home page and 404.html for unknown addresses.
for (const file of ["index.html", "404.html"]) {
  if (!existsSync(join(clientDir, file))) {
    console.error(`Missing dist/client/${file}. Check the prerender settings in vite.config.ts.`);
    process.exit(1);
  }
}

console.log("dist/client is ready for GitHub Pages.");
