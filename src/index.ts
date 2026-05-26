import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { rwaSentinelTools } from "./rwaSentinelTools.js";

export { rwaSentinelTools };
export {
  generatePharosRwaReportTool,
  listCentrifugeRwaAssetsTool
} from "./rwaSentinelTools.js";

async function runLocalDemo() {
  console.log("Pharos RWA Sentinel tools are ready.");
  console.log(
    "Available tools:",
    rwaSentinelTools.map((tool) => tool.name).join(", ")
  );

  const reportTool = rwaSentinelTools.find(
    (tool) => tool.name === "generate_pharos_rwa_report"
  );

  if (!reportTool) {
    throw new Error("Report tool was not found.");
  }

  const report = await reportTool.invoke({});
  console.log(report);
}

const currentFile = fileURLToPath(import.meta.url);
const entryFile = process.argv[1] ? resolve(process.argv[1]) : "";

if (currentFile === entryFile) {
  runLocalDemo().catch((error: unknown) => {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error("Unexpected error while running the local demo.");
    }

    process.exitCode = 1;
  });
}
