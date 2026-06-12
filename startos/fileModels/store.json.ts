import { FileHelper, z } from "@start9labs/start-sdk"
import { sdk } from "../sdk"

const shape = z.object({
  nwcConnectionString: z.string().optional().catch(undefined),
  autoRefillEnabled: z.boolean().catch(false),
  autoRefillThreshold: z.number().catch(500),
  autoRefillAmount: z.number().catch(1000),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: "./store.json" },
  shape,
)
