import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const nwcDisconnect = sdk.Action.withoutInput(
  "nwc-disconnect",
  async () => ({
    name: i18n("Disconnect NWC"),
    description: i18n("Disconnect from the NWC provider"),
    warning: null,
    allowedStatuses: "any",
    group: "3. NWC",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/nwc/disconnect`, { method: "POST" })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Disconnect NWC"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Disconnect NWC"),
      message: res.output?.message || i18n("NWC disconnected"),
      result: null,
    }
  },
)
