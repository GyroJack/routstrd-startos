import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const nwcFundSpec = InputSpec.of({
  amount: Value.number({
    name: i18n("Amount (sats)"),
    description: null,
    required: true,
    default: 1000,
    integer: true,
    min: 1,
  }),
})

export const nwcFund = sdk.Action.withInput(
  "nwc-fund",
  async () => ({
    name: i18n("Fund from NWC"),
    description: i18n("Pull sats from the connected NWC wallet"),
    warning: null,
    allowedStatuses: "any",
    group: "3. NWC",
    visibility: "enabled",
    hasInput: true,
  }),
  nwcFundSpec,
  async ({ effects }) => ({ amount: 1000 }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const amount = input.amount || 1000

    const res = await fetch(`${base}/nwc/fund`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Fund from NWC"), message: res.error, result: null }
    }

    const items: any[] = [
      {
        type: "single",
        name: i18n("Amount (sats)"),
        description: null,
        value: `${amount} sats`,
        masked: false,
        copyable: false,
        qr: false,
      },
    ]
    if (res.output?.balance != null) {
      items.push({
        type: "single",
        name: i18n("Wallet"),
        description: null,
        value: `${res.output.balance} sats`,
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    return {
      version: "1",
      title: i18n("Fund from NWC"),
      message: `${i18n("Successfully funded")} ${amount} ${i18n("via NWC")}`,
      result: { type: "group", value: items },
    }
  },
)
