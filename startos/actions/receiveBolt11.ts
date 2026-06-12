import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const bolt11InputSpec = InputSpec.of({
  amount: Value.number({
    name: i18n("Amount (sats)"),
    description: null,
    required: true,
    default: 2100,
    integer: true,
    min: 1,
  }),
})

export const receiveBolt11 = sdk.Action.withInput(
  "receive-bolt11",
  async () => ({
    name: i18n("Receive Bolt11"),
    description: i18n("Create a Lightning invoice to receive sats"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
    hasInput: true,
  }),
  bolt11InputSpec,
  async ({ effects }) => ({ amount: 2100 }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const amount = input.amount || 2100

    const res = await fetch(`${base}/wallet/receive/bolt11`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Receive Bolt11"), message: res.error, result: null }
    }

    const invoice = res.output?.invoice
    if (!invoice) {
      return { version: "1", title: i18n("Receive Bolt11"), message: "No invoice returned.", result: null }
    }

    return {
      version: "1",
      title: `${i18n("Receive Bolt11")} (${amount} sats)`,
      message: i18n("Pay this Lightning invoice from any wallet"),
      result: {
        type: "single",
        name: null,
        description: null,
        value: invoice,
        copyable: true,
        qr: true,
        masked: false,
      },
    }
  },
)
