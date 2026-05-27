import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dashboardDir = dirname(fileURLToPath(import.meta.url));
const distDir = join(dashboardDir, "dist");

await rm(distDir, { force: true, recursive: true });
await mkdir(distDir, { recursive: true });

await cp(join(dashboardDir, "index.html"), join(distDir, "index.html"));
await cp(join(dashboardDir, "styles.css"), join(distDir, "styles.css"));
await cp(join(dashboardDir, "assets"), join(distDir, "assets"), { recursive: true });

console.log("Dashboard build complete: dist/");
