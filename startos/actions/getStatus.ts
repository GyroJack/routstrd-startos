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
    group: null,
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`

    const [statusRes, nwcRes] = await Promise.all([
      fetch(`${base}/status`).then((r) => r.json()).catch(() => null),
      fetch(`${base}/nwc/status`).then((r) => r.json()).catch(() => null),
    ])

    if (!statusRes) {
      return { version: "1", title: i18n("Get Status"), message: i18n("Daemon unreachable"), result: null }
    }

    const items: any[] = []

    items.push({
      type: "single",
      name: i18n("Daemon"),
      description: null,
      value: statusRes.ok !== false ? i18n("Running") : i18n("Stopped"),
      masked: false,
      copyable: false,
      qr: false,
    })

    const nwcOutput = nwcRes?.output
    items.push({
      type: "single",
      name: i18n("NWC"),
      description: null,
      value: nwcOutput?.connected ? i18n("Connected") : i18n("Not connected"),
      masked: false,
      copyable: false,
      qr: false,
    })

    if (nwcOutput?.connected) {
      if (nwcOutput.alias) {
        items.push({
          type: "single",
          name: "Alias",
          description: null,
          value: nwcOutput.alias,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
      if (nwcOutput.balance != null) {
        items.push({
          type: "single",
          name: i18n("NWC Balance"),
          description: null,
          value: `${nwcOutput.balance} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
    }

    const walletStatus = statusRes.walletStatus || statusRes.wallet
    if (walletStatus) {
      const state = typeof walletStatus === "string" ? walletStatus : walletStatus.state || walletStatus.status || (walletStatus.connected ? "connected" : "disconnected")
      items.push({
        type: "single",
        name: i18n("Wallet"),
        description: null,
        value: state,
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    if (walletStatus?.activeMint || walletStatus?.active_mint) {
      const mintUrl = walletStatus.activeMint || walletStatus.active_mint
      items.push({
        type: "single",
        name: i18n("Active Mint"),
        description: null,
        value: typeof mintUrl === "string" ? new URL(mintUrl).hostname : JSON.stringify(mintUrl),
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    const modelCount = statusRes.modelCount ?? statusRes.models ?? (statusRes.output?.modelCount)
    if (modelCount != null) {
      items.push({
        type: "single",
        name: i18n("Models Found"),
        description: null,
        value: String(modelCount),
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    return {
      version: "1",
      title: i18n("Get Status"),
      message: null,
      result: { type: "group", value: items },
    }
  },
)
