# Generate RWA Report

## Example User Prompt

```text
Generate a Pharos RWA monitoring report from public Centrifuge data.
```

## Tool Used

`generate_pharos_rwa_report`

## What The Tool Returns

The tool returns a valid JSON monitoring report.

The report includes:

- Report name
- Generation time
- Public data source
- Read-only mode
- Pool count
- Strategic summary
- Monitored assets
- Category, priority, and suggested agent action for each pool

## Why This Is Useful For A Pharos Agent

This gives a Pharos agent a structured RWA snapshot that is easier to reason about than raw GraphQL data.

The report helps the agent identify Treasury, Credit, Equity, Test/Unknown, and Other pools.

## Safety Note

This skill is read-only. It does not use private keys, connect to wallets, sign messages, or execute transactions.
