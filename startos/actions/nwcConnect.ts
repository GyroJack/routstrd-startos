import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const nwcConnectSpec = InputSpec.of({
  connectionString: Value.text({
    name: i18n("NWC Connection String"),
    description: null,
    required: true,
    default: "",
  }),
})

export const nwcConnect = sdk.Action.withInput(
  "nwc-connect",
  async () => ({
    name: i18n("Connect NWC"),
    description: i18n("Connect to a Nostr Wallet Connect provider"),
    warning: null,
    allowedStatuses: "any",
    group: "3. NWC",
    visibility: "enabled",
    hasInput: true,
  }),
  nwcConnectSpec,
  async ({ effects }) => ({ connectionString: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const cs = input.connectionString?.trim() || ""

    if (!cs) {
      return {
        version: "1",
        title: i18n("Connect NWC"),
        message: "No NWC connection string provided.",
        result: null,
      }
    }

    const res = await fetch(`${base}/nwc/connect`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ connectionString: cs }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Connect NWC"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Connect NWC"),
      message: i18n("Connected to NWC provider"),
      result: null,
    }
  },
)
