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
    group: null,
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`

    const [walletRes, keysRes] = await Promise.all([
      fetch(`${base}/balance`)
        .then((r) => r.json())
        .catch(() => null),
      fetch(`${base}/keys/balance`)
        .then((r) => r.json())
        .catch(() => null),
    ])

    if (!walletRes && !keysRes) {
      return { version: "1", title: i18n("Get Balance"), message: i18n("Daemon unreachable"), result: null }
    }

    const items: any[] = []

    if (walletRes?.balances && typeof walletRes.balances === "object") {
      let total = 0
      for (const [mint, bal] of Object.entries<number>(walletRes.balances)) {
        total += bal
      }
      items.push({
        type: "single",
        name: `${i18n("Wallet")} ${i18n("Total")}`,
        description: null,
        value: `${total} sats`,
        masked: false,
        copyable: false,
        qr: false,
      })
      for (const [mint, bal] of Object.entries<number>(walletRes.balances)) {
        const shortMint = new URL(mint).hostname
        items.push({
          type: "single",
          name: shortMint,
          description: null,
          value: `${bal} sats`,
          masked: false,
          copyable: false,
          qr: false,
        })
      }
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

    if (keysRes?.keys && Array.isArray(keysRes.keys)) {
      const apiKeys = keysRes.keys.filter((k: any) => k.id?.startsWith("apikey:"))
      let total = 0
      for (const key of apiKeys) total += key.balance || 0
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

    return {
      version: "1",
      title: i18n("Get Balance"),
      message: null,
      result:
        items.length > 0
          ? { type: "group", value: items }
          : null,
    }
  },
)
