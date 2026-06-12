import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const getStatus = sdk.Action.withoutInput(
  "get-status",
  async () => ({
    name: i18n("Get Status"),
    description: i18n("Shows daemon and wallet status"),
    warning: null,
    allowedStatuses: "any",
    group: "1. Status",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`

    const [statusRes, nwcRes] = await Promise.all([
      fetch(`${base}/status`).then((r) => r.json()).catch(() => null),
      fetch(`${base}/nwc/status`).then((r) => r.json()).catch(() => null),
    ])

    const s = statusRes?.output
    if (!s) {
      return { version: "1", title: i18n("Get Status"), message: i18n("Daemon unreachable"), result: null }
    }

    const items: any[] = [
      {
        type: "single",
        name: i18n("Daemon"),
        description: null,
        value: s.daemon === "running" ? i18n("Running") : i18n("Stopped"),
        masked: false,
        copyable: false,
        qr: false,
      },
      {
        type: "single",
        name: i18n("Wallet"),
        description: null,
        value: s.wallet === "connected" ? i18n("Connected") : s.walletState || i18n("Not connected"),
        masked: false,
        copyable: false,
        qr: false,
      },
      {
        type: "single",
        name: "Mode",
        description: null,
        value: s.mode || "unknown",
        masked: false,
        copyable: false,
        qr: false,
      },
    ]

    if (s.error) {
      items.push({
        type: "single",
        name: i18n("Error"),
        description: null,
        value: s.error,
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    const nwcOut = nwcRes?.output
    items.push({
      type: "single",
      name: i18n("NWC"),
      description: null,
      value: nwcOut?.connected ? i18n("Connected") : i18n("Not connected"),
      masked: false,
      copyable: false,
      qr: false,
    })

    if (nwcOut?.connected) {
      if (nwcOut.balance != null) {
        items.push({
          type: "single",
          name: i18n("NWC Balance"),
          description: null,
          value: `${nwcOut.balance} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
    }

    return {
      version: "1",
      title: i18n("Get Status"),
      message: null,
      result: { type: "group", value: items },
    }
  },
)
