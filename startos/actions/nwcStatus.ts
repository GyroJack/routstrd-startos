import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const nwcStatus = sdk.Action.withoutInput(
  "nwc-status",
  async () => ({
    name: i18n("NWC Status"),
    description: i18n("Shows NWC connection and auto-refill status"),
    warning: null,
    allowedStatuses: "any",
    group: "3. NWC",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/nwc/status`)
      .then((r) => r.json())
      .catch(() => null)

    if (!res?.output) {
      return { version: "1", title: i18n("NWC Status"), message: i18n("Daemon unreachable"), result: null }
    }

    const items: any[] = [
      {
        type: "single",
        name: i18n("NWC"),
        description: null,
        value: res.output.connected ? i18n("Connected") : i18n("Not connected"),
        masked: false,
        copyable: false,
        qr: false,
      },
    ]

    if (res.output.connected) {
      if (res.output.alias) {
        items.push({
          type: "single",
          name: "Alias",
          description: null,
          value: res.output.alias,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
      if (res.output.balance != null) {
        items.push({
          type: "single",
          name: i18n("NWC Balance"),
          description: null,
          value: `${res.output.balance} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
    }

    const ar = res.output.autoRefill
    items.push({
      type: "single",
      name: "Auto-Refill",
      description: null,
      value: ar?.enabled ? i18n("Enabled") : i18n("Disabled"),
      masked: false,
      copyable: false,
      qr: false,
    })
    if (ar?.enabled) {
      if (ar.threshold != null) {
        items.push({
          type: "single",
          name: i18n("Threshold (sats)"),
          description: null,
          value: `${ar.threshold} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
      if (ar.amount != null) {
        items.push({
          type: "single",
          name: i18n("Refill Amount (sats)"),
          description: null,
          value: `${ar.amount} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
    }

    return {
      version: "1",
      title: i18n("NWC Status"),
      message: null,
      result: { type: "group", value: items },
    }
  },
)
