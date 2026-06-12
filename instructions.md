# Routstr on StartOS

Routstr is a decentralized LLM request routing daemon. It discovers LLM providers via Nostr and routes chat completion requests to the best available provider. It integrates with Cashu for micropayment-based routing and exposes an OpenAI-compatible API on port 8008.

## Setup

1. **Connect a Nostr Wallet Connect provider** — use the "Connect NWC" action in the Actions tab. Paste your NWC connection string (e.g., from Nostr Wallet Connect or Alby).

2. **Fund your wallet** — use the "Fund from NWC" action to pull sats from your NWC wallet to your Cashu mint. You can also configure auto-refill with the "NWC Auto-Refill" action.

3. **Receive funds directly** — use "Receive Bolt11" to create a Lightning invoice anyone can pay.

4. **Start using the API** — point any OpenAI-compatible client at the connection URL shown in the Interfaces tab.

## API Access

The service exposes an OpenAI-compatible API. Use the connection URL shown in StartOS:

```
curl -k https://<startos-host>:<port>/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"claude-sonnet-4.6","messages":[{"role":"user","content":"hello"}]}'
```

Note: StartOS uses self-signed certificates. Use `-k` with curl or configure your client to skip TLS verification when connecting via LAN.

## Important Notes

- Read the **Instructions** section for information on StartOS Services.
- You must fund your wallet before making chat requests. The initial wallet balance is 0.
- Routstrd auto-discovers models from the Nostr network. No manual configuration needed.
- Autofill is enabled by default.
