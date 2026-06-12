# Routstr

Routstr is a decentralized LLM request routing daemon for StartOS. It discovers LLM providers via Nostr, routes chat completion requests to the best available provider, integrates with Cashu for micropayment-based routing, and exposes an OpenAI-compatible API.

## Dependencies

None.

## Features

- **OpenAI-compatible API** on port 8008 — point any OpenAI client at the connection URL shown in StartOS
- **Automatic model discovery** via Nostr (routstr21 protocol)
- **Cashu wallet** for micropayment-based access to paid models
- **NWC (Nostr Wallet Connect)** integration for auto-refill and funding
- **14 built-in actions** to manage wallet, models, providers, NWC, and usage

## Getting Started

1. Install the service on your StartOS device
2. Start it from the dashboard
3. Use the **Connect NWC** action to link your Nostr Wallet Connect provider
4. Use the **Fund from NWC** action to deposit sats
5. Point any OpenAI-compatible client at the connection URL (LAN, Tor)

## API

Routstr exposes an OpenAI-compatible API. Use the connection URL shown in the StartOS interfaces tab.

```
# Health check
curl -k https://<startos-host>:<port>/health

# List models
curl -k https://<startos-host>:<port>/v1/models

# Chat completion
curl -k https://<startos-host>:<port>/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"claude-sonnet-4.6","messages":[{"role":"user","content":"hello"}]}'
```

## Differences from upstream

This package wraps routstrd v0.3.1 as a StartOS service with:
- Dockerized deployment on `oven/bun:1-slim`
- Persistent data on the `main` volume at `/data`
- Cocod bundled for wallet management
- StartOS-native actions for wallet operations and NWC management
- File model-backed config with self-healing defaults
