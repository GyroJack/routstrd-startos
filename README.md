# Routstrd

routstrd is a Bun-based daemon for the [Routstr](https://github.com/routstr/routstrd) protocol on StartOS. It discovers LLM providers via Nostr, routes chat completion requests to the best available provider, integrates with cocod for Cashu wallet management, and exposes an OpenAI-compatible API.

## Features

- **OpenAI-compatible API** on port 8008 — point any OpenAI client at the connection URL
- **Automatic provider discovery** via Nostr (routstr21 protocol)
- **Cashu wallet** for micropayment-based access to paid models
- **NWC (Nostr Wallet Connect)** for auto-refill and funding
- **22 built-in actions** for wallet, providers, clients, and NWC management

## Differences from upstream

This package wraps routstrd as a StartOS service with Dockerized deployment on `oven/bun:1-slim`, persistent data on the `main` volume at `/data`, cocod bundled for wallet management, StartOS-native actions for all daemon operations, and file model-backed config with self-healing defaults.
