import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const listProviders = sdk.Action.withoutInput(
  "list-providers",
  async () => ({
    name: i18n("List Providers"),
    description: i18n("Shows all providers and their status"),
    warning: null,
    allowedStatuses: "any",
    group: "5. Providers",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/providers`)
      .then((r) => r.json())
      .catch(() => null)

    const providers = res?.output?.providers
    if (!providers || providers.length === 0) {
      return { version: "1", title: i18n("List Providers"), message: "No providers found.", result: null }
    }

    const items = providers.map((p: any) => ({
      type: "single" as const,
      name: `[${p.index}]`,
      description: p.baseUrl,
      value: p.disabled ? "DISABLED" : "enabled",
      masked: false,
      copyable: false,
      qr: false,
    }))

    return {
      version: "1",
      title: i18n("List Providers"),
      message: `${providers.length} total, ${res.output.disabledCount} disabled`,
      result: { type: "group", value: items },
    }
  },
)
