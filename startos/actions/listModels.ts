import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const listModels = sdk.Action.withoutInput(
  "list-models",
  async () => ({
    name: i18n("List Models"),
    description: i18n("Shows available models. First load may take 10-20s while discovering models via Nostr."),
    warning: null,
    allowedStatuses: "any",
    group: "1. Status",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`

    const res = await fetch(`${base}/v1/models`, {
      signal: AbortSignal.timeout(15_000),
    })
      .then((r) => r.json())
      .catch(() => null)

    if (!res?.data || res.data.length === 0) {
      return {
        version: "1",
        title: i18n("List Models"),
        message: i18n("No models found"),
        result: null,
      }
    }

    const items = res.data.map((m: any) => ({
      type: "single" as const,
      name: m.context_length ? `${m.context_length} ctx` : "",
      description: null,
      value: m.id,
      masked: false,
      copyable: false,
      qr: false,
    }))

    return {
      version: "1",
      title: i18n("List Models"),
      message: `${i18n("Models Found")}: ${res.data.length}`,
      result: { type: "group", value: items },
    }
  },
)
