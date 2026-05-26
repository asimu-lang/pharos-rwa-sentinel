# List RWA Assets

## Example User Prompt

```text
List the public Centrifuge RWA assets that this Pharos agent can monitor.
```

## Tool Used

`list_centrifuge_rwa_assets`

## What The Tool Returns

The tool returns a JSON response with public Centrifuge pool data.

The response includes:

- Data source
- Query type
- Total asset count
- Pool IDs
- Pool names when available

## Why This Is Useful For A Pharos Agent

This helps a Pharos agent discover which public RWA pools are available before deciding what to monitor or analyze.

It is a simple first step for RWA discovery.

## Safety Note

This skill is read-only. It does not use private keys, connect to wallets, sign messages, or execute transactions.
