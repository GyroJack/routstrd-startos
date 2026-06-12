import { FileHelper, z } from "@start9labs/start-sdk"
import { sdk } from "../sdk"

const nwcAutoRefillShape = z
  .object({
    enabled: z.boolean().catch(false),
    threshold: z.number().catch(500),
    amount: z.number().catch(1000),
    cooldownMs: z.number().catch(300_000),
  })
  .catch(() => ({ enabled: false, threshold: 500, amount: 1000, cooldownMs: 300_000 }))

const nwcShape = z
  .object({
    mode: z.literal("funding_source").catch("funding_source"),
    connectionString: z.string().optional().catch(undefined),
    autoRefill: nwcAutoRefillShape,
  })
  .catch(() => ({
    mode: "funding_source" as const,
    autoRefill: { enabled: false, threshold: 500, amount: 1000, cooldownMs: 300_000 },
  }))

const shape = z.object({
  port: z.literal(8008).catch(8008),
  provider: z.string().nullable().catch(null),
  cocodPath: z.string().nullable().catch(null),
  mode: z.enum(["xcashu", "apikeys"]).catch("apikeys"),
  daemonUrl: z.string().nullable().optional().catch(undefined),
  authUrl: z.string().nullable().optional().catch(undefined),
  nsec: z.string().optional().catch(undefined),
  routstrPubkey: z.string().optional().catch(undefined),
  relays: z.array(z.string()).optional().catch(undefined),
  nwc: nwcShape.optional().catch(undefined),
})

export const configJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: "./config.json" },
  shape,
)
