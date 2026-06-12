import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const getBalance = sdk.Action.withoutInput(
  "get-balance",
  async () => ({
    name: i18n("Get Balance"),
    description: i18n("Retrieves wallet and API key balances"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`

    const [balRes, keysRes] = await Promise.all([
      fetch(`${base}/balance`).then((r) => r.json()).catch(() => null),
      fetch(`${base}/keys/balance`).then((r) => r.json()).catch(() => null),
    ])

    if (!balRes && !keysRes) {
      return { version: "1", title: i18n("Get Balance"), message: i18n("Daemon unreachable"), result: null }
    }

    const items: any[] = []

    const balances = balRes?.output?.balances
    if (balances && typeof balances === "object") {
      let total = 0
      for (const bal of Object.values<number>(balances)) total += bal
      items.push({
        type: "single",
        name: `${i18n("Wallet")} ${i18n("Total")}`,
        description: null,
        value: `${total} sats`,
        masked: false,
        copyable: false,
        qr: false,
      })
    } else {
      items.push({
        type: "single",
        name: i18n("Wallet"),
        description: null,
        value: i18n("No wallet data"),
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    const keys = keysRes?.output?.keys
    if (keys && Array.isArray(keys)) {
      const apiKeys = keys.filter((k: any) => k.id?.startsWith("apikey:"))
      let total = 0
      for (const key of apiKeys) total += key.balance || 0
      if (apiKeys.length > 0) {
        items.push({
          type: "single",
          name: `${i18n("API Keys")} ${i18n("Total")}`,
          description: null,
          value: `${total} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
        for (const key of apiKeys) {
          items.push({
            type: "single",
            name: key.name || key.id,
            description: null,
            value: `${key.balance || 0} sats`,
            masked: false,
            copyable: false,
            qr: false,
          })
        }
      }
    }

    return {
      version: "1",
      title: i18n("Get Balance"),
      message: null,
      result: items.length > 0 ? { type: "group", value: items } : null,
    }
  },
)
