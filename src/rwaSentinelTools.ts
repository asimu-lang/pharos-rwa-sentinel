import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";
import { listCentrifugePools } from "./centrifugeClient.js";

const emptyInputSchema = z.object({});

type RwaCategory = "Treasury" | "Credit" | "Equity" | "Test/Unknown" | "Other";

type RwaClassification = {
  category: RwaCategory;
  priority: "High" | "Medium" | "Low";
  agentAction: string;
};

function formatToolError(error: unknown): string {
  if (error instanceof Error) {
    return `Error: ${error.message}`;
  }

  return "Error: Something went wrong while reading public Centrifuge data.";
}

function classifyPoolByName(name: string): RwaClassification {
  const upperName = name.toUpperCase();

  let category: RwaCategory = "Other";

  if (name === "Unknown" || upperName.includes("TEST")) {
    category = "Test/Unknown";
  } else if (
    upperName.includes("TREASURY") ||
    upperName.includes("T-BILL") ||
    upperName.includes("TRSY") ||
    upperName.includes("JTRSY")
  ) {
    category = "Treasury";
  } else if (
    upperName.includes("CREDIT") ||
    upperName.includes("CLO") ||
    upperName.includes("AAA") ||
    upperName.includes("APOLLO") ||
    upperName.includes("CRDX") ||
    upperName.includes("JAAA")
  ) {
    category = "Credit";
  } else if (
    upperName.includes("S&P500") ||
    upperName.includes("SPXA") ||
    upperName.includes("S&P")
  ) {
    category = "Equity";
  }

  if (category === "Treasury") {
    return {
      category,
      priority: "High",
      agentAction: "Monitor for treasury-backed RWA workflows on Pharos."
    };
  }

  if (category === "Credit") {
    return {
      category,
      priority: "High",
      agentAction:
        "Monitor for structured credit and institutional yield workflows."
    };
  }

  if (category === "Equity") {
    return {
      category,
      priority: "Medium",
      agentAction: "Monitor for tokenized equity index exposure."
    };
  }

  if (category === "Test/Unknown") {
    return {
      category,
      priority: "Low",
      agentAction: "Review manually before using in any workflow."
    };
  }

  return {
    category,
    priority: "Low",
    agentAction: "Review metadata and integration potential."
  };
}

export const listCentrifugeRwaAssetsTool = new DynamicStructuredTool({
  name: "list_centrifuge_rwa_assets",
  description:
    "Lists public Centrifuge RWA pool IDs and names using a read-only GraphQL query.",
  schema: emptyInputSchema,
  func: async () => {
    try {
      const pools = await listCentrifugePools();

      return JSON.stringify(
        {
          source: "Centrifuge public GraphQL API",
          queryType: "read-only",
          assetCount: pools.length,
          assets: pools
        },
        null,
        2
      );
    } catch (error) {
      return formatToolError(error);
    }
  }
});

export const generatePharosRwaReportTool = new DynamicStructuredTool({
  name: "generate_pharos_rwa_report",
  description:
    "Generates a simple agent-readable RWA monitoring report from public Centrifuge pool data.",
  schema: emptyInputSchema,
  func: async () => {
    try {
      const pools = await listCentrifugePools();
      const generatedAt = new Date().toISOString();
      const monitoredAssets = pools.map((pool) => {
        const name = pool.name ?? "Unknown";
        const classification = classifyPoolByName(name);

        return {
          id: pool.id,
          name,
          type: "centrifuge_pool",
          category: classification.category,
          priority: classification.priority,
          agentAction: classification.agentAction
        };
      });

      const treasuryCount = monitoredAssets.filter(
        (asset) => asset.category === "Treasury"
      ).length;
      const creditCount = monitoredAssets.filter(
        (asset) => asset.category === "Credit"
      ).length;
      const equityCount = monitoredAssets.filter(
        (asset) => asset.category === "Equity"
      ).length;
      const unknownCount = monitoredAssets.filter(
        (asset) => asset.category === "Test/Unknown"
      ).length;
      const highPriorityCount = monitoredAssets.filter(
        (asset) => asset.priority === "High"
      ).length;

      return JSON.stringify(
        {
          reportName: "Pharos RWA Sentinel Report",
          generatedAt,
          source: "Centrifuge public GraphQL API",
          mode: "read-only",
          transactionExecution: false,
          summary: {
            totalPoolsFound: pools.length,
            status:
              pools.length > 0
                ? "Public Centrifuge RWA pool data is reachable."
                : "No Centrifuge RWA pools were returned by the API."
          },
          strategicSummary: {
            totalPools: monitoredAssets.length,
            treasuryCount,
            creditCount,
            equityCount,
            unknownCount,
            highPriorityCount,
            mainInsight: `The agent found ${monitoredAssets.length} public Centrifuge pools, including ${highPriorityCount} high-priority treasury or credit RWA opportunities.`,
            suggestedNextStep:
              "A Pharos-based agent should prioritize monitoring high-priority Treasury and Credit pools while manually reviewing unknown pools before any workflow integration."
          },
          monitoredAssets,
          notes: [
            "This MVP only reads public data.",
            "No wallet, private key, or transaction execution is used.",
            "The starter GraphQL query requests pool IDs and pool names."
          ]
        },
        null,
        2
      );
    } catch (error) {
      return formatToolError(error);
    }
  }
});

export const rwaSentinelTools = [
  listCentrifugeRwaAssetsTool,
  generatePharosRwaReportTool
];
