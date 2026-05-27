# Pharos RWA Sentinel

## Short Description

Pharos RWA Sentinel is a read-only TypeScript skill for Pharos Agent Center. It reads public Centrifuge RWA pool data through GraphQL and turns it into a clear JSON monitoring report for agents.

The project is intentionally simple, beginner-friendly, and safe for an MVP submission.

## Problem

Real-world asset data can be difficult for agents to use directly. Protocol APIs often expose raw identifiers and metadata, but an agent still needs help deciding what is important, what should be monitored first, and what needs manual review.

For a Pharos-based RWA agent, the first step should be low-risk discovery: read public data, classify it, and produce an agent-readable summary without touching wallets or transactions.

## Solution

Pharos RWA Sentinel provides a small read-only skill that:

- Fetches public Centrifuge pool data.
- Lists available RWA pool IDs and names.
- Generates a structured JSON monitoring report.
- Classifies pools into simple RWA categories.
- Assigns monitoring priority.
- Suggests the next agent action for each pool.

The result is a practical RWA discovery layer that a Pharos agent can use before deeper workflow integration.

## Why This Matters For Pharos

Pharos is focused on bringing real-world assets and institutional workflows onchain. Agents in that ecosystem need reliable ways to monitor RWA opportunities, identify relevant assets, and prepare structured next steps.

This skill demonstrates how a Pharos Agent Center skill can safely connect external public RWA data to agent-readable intelligence. It does not attempt execution. It prepares context.

## Why This Matters For RWA And Centrifuge Assets

Centrifuge is an important RWA protocol with public data about asset pools. Those pools may represent categories such as treasury products, structured credit, tokenized equity exposure, or unknown/test assets.

By reading Centrifuge pool names and deriving simple categories, this skill helps an agent understand the RWA landscape faster. It also highlights which assets need careful manual review before any workflow is considered.

## Tools Included

### `list_centrifuge_rwa_assets`

Lists public Centrifuge RWA pools from the GraphQL API.

Expected use:

- Discover available pools.
- Get pool IDs and names.
- Confirm that the public data source is reachable.

### `generate_pharos_rwa_report`

Generates an agent-readable JSON report from public Centrifuge pool data.

Expected use:

- Summarize public RWA pools.
- Classify assets by name.
- Count categories and high-priority pools.
- Recommend a safe next monitoring step for a Pharos-based agent.

## How The Skill Works

1. The skill calls the public Centrifuge GraphQL API.
2. It uses a small read-only query for pool IDs and names.
3. It validates empty tool input with `zod`.
4. It exposes tools using `@langchain/core` `DynamicStructuredTool`.
5. It derives simple categories from pool names.
6. It returns valid JSON for agent consumption.

Current GraphQL query:

```graphql
query {
  pools {
    items {
      id
      name
    }
  }
}
```

Derived categories:

- `Treasury`
- `Credit`
- `Equity`
- `Test/Unknown`
- `Other`

Priority logic:

- `High` for Treasury and Credit.
- `Medium` for Equity.
- `Low` for Test/Unknown and Other.

## Installation

Install dependencies:

```bash
npm install
```

Build the TypeScript project:

```bash
npm run build
```

## Usage

Run the development demo:

```bash
npm run dev
```

Run the compiled version:

```bash
npm start
```

Available npm scripts:

```bash
npm run dev
npm run build
npm start
npm run dashboard
```

## Visual Demo

This project also includes a simple read-only dashboard for hackathon and campaign screenshots. The dashboard is a visual demo only and does not require a wallet connection. It does not run the core skill, connect to wallets, sign transactions, or execute blockchain actions.

Run the core skill in development mode:

```bash
npm run dev
```

Build and run the compiled core skill:

```bash
npm run build
npm start
```

Run the dashboard locally:

```bash
npm run dashboard
```

Then open:

```text
http://localhost:4173
```

The dashboard source is located in the `dashboard` folder and uses static sample data mirrored from the current report output. Image assets are stored in `dashboard/assets`.

Important safety details:

- The dashboard is a visual read-only demo.
- No wallet connection is required.
- No wallet connection logic is included.
- No private keys are used.
- No transactions are executed.
- The existing TypeScript skill remains separate and read-only.

## Live Dashboard Deployment

The visual dashboard is located in the `dashboard/` folder. It is a static read-only demo with its own minimal `package.json` for Vercel builds.

The dashboard is a read-only visual demo. It does not require wallet connection, does not access private keys, and does not execute transactions.

Use these Vercel project settings:

```text
Project Name: pharos-rwa-sentinel
Root Directory: dashboard
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

If you keep the Vercel Root Directory as the repository root instead, the root `vercel.json` will build the dashboard from `dashboard/` and publish `dashboard/dist`.

The default public Vercel URL should use the project name if it is available:

```text
https://pharos-rwa-sentinel.vercel.app
```

Local deployment check:

```bash
cd dashboard
npm run build
npm run dev
```

Then open:

```text
http://localhost:4173
```

The static build copies `index.html`, `styles.css`, and `assets/` into `dashboard/dist`. The Pharos branding is rendered in the dashboard header, and the creator avatar badge loads from `dashboard/assets/bpcastro-avatar.jpg`.

## Example Prompts

```text
List the public Centrifuge RWA assets that this Pharos agent can monitor.
```

```text
Generate a Pharos RWA monitoring report from public Centrifuge data.
```

```text
Which Centrifuge RWA pools should a Pharos agent prioritize for monitoring?
```

Additional beginner-friendly examples are included in the `examples` folder.

## Example Output

The report tool returns valid JSON. Counts may change as the public Centrifuge API changes.

```json
{
  "reportName": "Pharos RWA Sentinel Report",
  "source": "Centrifuge public GraphQL API",
  "mode": "read-only",
  "transactionExecution": false,
  "summary": {
    "totalPoolsFound": 19,
    "status": "Public Centrifuge RWA pool data is reachable."
  },
  "strategicSummary": {
    "totalPools": 19,
    "treasuryCount": 3,
    "creditCount": 4,
    "equityCount": 2,
    "unknownCount": 10,
    "highPriorityCount": 7,
    "mainInsight": "The agent found 19 public Centrifuge pools, including 7 high-priority treasury or credit RWA opportunities.",
    "suggestedNextStep": "A Pharos-based agent should prioritize monitoring high-priority Treasury and Credit pools while manually reviewing unknown pools before any workflow integration."
  },
  "monitoredAssets": [
    {
      "id": "281474976710657",
      "name": "Janus Henderson Anemoy Treasury Fund",
      "type": "centrifuge_pool",
      "category": "Treasury",
      "priority": "High",
      "agentAction": "Monitor for treasury-backed RWA workflows on Pharos."
    }
  ]
}
```

## Safety Notes

This project is read-only by design.

- No wallet connections are added.
- No private keys are used.
- No seed phrases are used.
- No transactions are signed.
- No transactions are submitted.
- No smart contracts are called for writes.
- No blockchain state is modified.
- The skill only reads public data from the Centrifuge GraphQL API.

This makes the project suitable for safe beginner experimentation and for a conservative Pharos Agent Center Skill Builder Campaign MVP.

## Limitations

- The current query only reads pool IDs and names.
- Category and priority are derived from pool names, not verified legal documents.
- Some pools may have `null` names and are labeled as `Unknown`.
- The report is for monitoring and discovery only.
- The project does not provide financial advice.
- The project does not perform risk scoring.
- The project does not execute Pharos workflows directly.

## Future Improvements

- Add more Centrifuge GraphQL fields if they are supported safely.
- Include network, currency, status, asset type, or metadata when available.
- Add unit tests for the category and priority logic.
- Add configurable API endpoint support.
- Add scheduled monitoring output for recurring agent runs.
- Add Pharos Agent Center packaging metadata if required by the final submission format.
- Add richer RWA risk and opportunity signals while keeping execution separate.

## Submission Notes

Pharos RWA Sentinel is prepared as a campaign-ready MVP with a clear scope:

- Skill type: read-only RWA monitoring and reporting.
- Data source: public Centrifuge GraphQL API.
- Language: TypeScript.
- Tool framework: `@langchain/core` `DynamicStructuredTool`.
- Validation: `zod`.
- Output format: valid JSON for agent consumption.
- Safety model: no wallets, no private keys, no transaction execution.

The project can be demonstrated with:

```bash
npm run build
npm run dev
npm start
```

## Project Structure

```text
package.json                  npm scripts and dependencies
tsconfig.json                 TypeScript configuration
src/centrifugeClient.ts       Public Centrifuge GraphQL client
src/rwaSentinelTools.ts       LangChain tool definitions and report logic
src/index.ts                  Tool exports and local demo runner
dashboard/                    Read-only visual dashboard demo for Vercel
dashboard/package.json        Dashboard-only dev and build scripts
dashboard/build.mjs           Static dashboard build script
dashboard/assets/             Dashboard image assets
examples/                     Example prompts and expected summaries
```
