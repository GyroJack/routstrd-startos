import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const refreshModels = sdk.Action.withoutInput(
  "refresh-models",
  async () => ({
    name: i18n("Refresh Models"),
    description: i18n("Force refresh models from Nostr"),
    warning: null,
    allowedStatuses: "any",
    group: "1. Status",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/v1/models?refresh=true`)
      .then((r) => r.json())
      .catch(() => null)

    if (!res?.data) {
      return {
        version: "1",
        title: i18n("Refresh Models"),
        message: i18n("Daemon unreachable"),
        result: null,
      }
    }

    return {
      version: "1",
      title: i18n("Refresh Models"),
      message: `${i18n("Models Found")}: ${res.data.length}`,
      result: {
        type: "single",
        name: i18n("Models refreshed from Nostr"),
        description: null,
        value: String(res.data.length),
        masked: false,
        copyable: false,
        qr: false,
      },
    }
  },
)
