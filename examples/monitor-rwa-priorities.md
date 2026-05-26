# Monitor RWA Priorities

## Example User Prompt

```text
Which Centrifuge RWA pools should a Pharos agent prioritize for monitoring?
```

## Tool Used

`generate_pharos_rwa_report`

## What The Tool Returns

The tool returns a JSON report with a `strategicSummary` object.

The strategic summary includes:

- Total pools
- Treasury count
- Credit count
- Equity count
- Unknown count
- High priority count
- Main insight
- Suggested next step

High priority assets are currently Treasury and Credit pools.

## Why This Is Useful For A Pharos Agent

This helps a Pharos agent focus attention on the most relevant RWA categories first.

It also reminds the agent to manually review unknown or test pools before using them in any workflow.

## Safety Note

This skill is read-only. It does not use private keys, connect to wallets, sign messages, or execute transactions.
