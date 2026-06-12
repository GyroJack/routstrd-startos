import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const payBolt11Spec = InputSpec.of({
  invoice: Value.text({
    name: i18n("Invoice"),
    description: null,
    required: true,
    default: "",
  }),
  mintUrl: Value.text({
    name: i18n("Mint URL (optional)"),
    description: null,
    required: false,
    default: "",
  }),
})

export const payBolt11 = sdk.Action.withInput(
  "pay-bolt11",
  async () => ({
    name: i18n("Pay Bolt11"),
    description: i18n("Pay a Lightning invoice with your wallet balance"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
    hasInput: true,
  }),
  payBolt11Spec,
  async ({ effects }) => ({ invoice: "", mintUrl: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const invoice = input.invoice?.trim() || ""

    if (!invoice) {
      return { version: "1", title: i18n("Pay Bolt11"), message: "No invoice provided.", result: null }
    }

    const body: any = { invoice }
    if (input.mintUrl?.trim()) body.mintUrl = input.mintUrl.trim()

    const res = await fetch(`${base}/wallet/send/bolt11`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Pay Bolt11"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Pay Bolt11"),
      message: i18n("Payment sent"),
      result: null,
    }
  },
)
