import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const getUsage = sdk.Action.withoutInput(
  "get-usage",
  async () => ({
    name: i18n("Get Usage"),
    description: i18n("Shows recent usage logs"),
    warning: null,
    allowedStatuses: "any",
    group: "1. Status",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/usage?limit=20`)
      .then((r) => r.json())
      .catch(() => null)

    if (!res?.output || res.output.length === 0) {
      return {
        version: "1",
        title: i18n("Get Usage"),
        message: i18n("No usage entries yet"),
        result: null,
      }
    }

    const entries = res.output
    const totalSats = entries.reduce(
      (sum: number, e: any) => sum + (e.satsCost || 0),
      0,
    )

    const items: any[] = [
      {
        type: "single",
        name: i18n("Usage Entries"),
        description: null,
        value: String(entries.length),
        masked: false,
        copyable: false,
        qr: false,
      },
      {
        type: "single",
        name: i18n("Total Cost"),
        description: null,
        value: `${totalSats.toFixed(3)} sats`,
        masked: false,
        copyable: false,
        qr: false,
      },
    ]

    for (const e of entries.slice(0, 10)) {
      const time = new Date(e.timestamp)
        .toISOString()
        .replace("T", " ")
        .slice(0, 19)
      items.push({
        type: "single",
        name: time,
        description: e.modelId || null,
        value: `${e.satsCost?.toFixed(3)} sats`,
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    return {
      version: "1",
      title: i18n("Get Usage"),
      message: null,
      result: { type: "group", value: items },
    }
  },
)
