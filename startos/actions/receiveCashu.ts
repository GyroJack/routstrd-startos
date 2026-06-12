import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const cashuInputSpec = InputSpec.of({
  token: Value.text({
    name: i18n("Cashu Token"),
    description: null,
    required: true,
    default: "",
  }),
})

export const receiveCashu = sdk.Action.withInput(
  "receive-cashu",
  async () => ({
    name: i18n("Receive Cashu"),
    description: i18n("Receive a Cashu token"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
    hasInput: true,
  }),
  cashuInputSpec,
  async ({ effects }) => ({ token: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const token = input.token?.trim() || ""

    if (!token) {
      return { version: "1", title: i18n("Receive Cashu"), message: "No Cashu token provided.", result: null }
    }

    const res = await fetch(`${base}/wallet/receive/cashu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Receive Cashu"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Receive Cashu"),
      message: typeof res.output === "string" ? res.output : JSON.stringify(res, null, 2),
      result: null,
    }
  },
)
