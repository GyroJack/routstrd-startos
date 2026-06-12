import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const listClients = sdk.Action.withoutInput(
  "list-clients",
  async () => ({
    name: i18n("List Clients"),
    description: i18n("Shows registered API clients"),
    warning: null,
    allowedStatuses: "any",
    group: "4. Clients",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/clients`)
      .then((r) => r.json())
      .catch(() => null)

    const clients = res?.output?.clients
    if (!clients || clients.length === 0) {
      return {
        version: "1",
        title: i18n("List Clients"),
        message: "No clients registered.",
        result: null,
      }
    }

    const items = clients.map((c: any) => ({
      type: "single" as const,
      name: c.id,
      description: c.name || null,
      value: "Active",
      masked: false,
      copyable: false,
      qr: false,
    }))

    return {
      version: "1",
      title: i18n("List Clients"),
      message: `${clients.length} registered`,
      result: { type: "group", value: items },
    }
  },
)
