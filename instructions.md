# Routstrd on StartOS

routstrd is a Bun-based daemon for the Routstr protocol. It discovers LLM providers via Nostr, routes chat completion requests to the best available provider, and manages a Cashu wallet for micropayment-based routing.

## Getting Started

1. **Fund your wallet** — use the Connect NWC + Fund from NWC actions, or use Receive Bolt11 to create an invoice anyone can pay
2. **Add a client** — use Add Client (e.g. "OpenCode", "Goose", "Hermes") and save the API key
3. **Connect your client** — point your AI coding agent at the connection URL with the API key

## API

OpenAI-compatible at the connection URL shown in StartOS:

```
curl -k https://<host>:<port>/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <api-key>" \
  -d '{"model":"claude-sonnet-4.6","messages":[{"role":"user","content":"hello"}]}'
```

Note: StartOS uses self-signed certificates. Use `-k` with curl.
