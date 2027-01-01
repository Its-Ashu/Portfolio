import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const publicDir = join(process.cwd(), "public");
const clientDir = join(process.cwd(), "dist", "client");

// GitHub Pages serves index.html for the home page and 404.html for unknown addresses.
for (const file of ["index.html", "404.html"]) {
  if (!existsSync(join(clientDir, file))) {
    console.error(`Missing dist/client/${file}. Check the prerender settings in vite.config.ts.`);
    process.exit(1);
  }
}

// Files such as the résumé PDF must reach the site exactly as they are in public/.
for (const entry of readdirSync(publicDir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const source = join(entry.parentPath, entry.name);
  const built = join(clientDir, source.slice(publicDir.length));
  if (!existsSync(built) || !readFileSync(source).equals(readFileSync(built))) {
    console.error(`${built} is missing or differs from public/. The build changed it.`);
    process.exit(1);
  }
}

console.log("dist/client is ready for GitHub Pages.");
