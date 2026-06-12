import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const sendCashuSpec = InputSpec.of({
  amount: Value.number({
    name: i18n("Send Amount (sats)"),
    description: null,
    required: true,
    default: 0,
    integer: true,
    min: 1,
  }),
  mintUrl: Value.text({
    name: i18n("Mint URL (optional)"),
    description: null,
    required: false,
    default: "",
  }),
})

export const sendCashu = sdk.Action.withInput(
  "send-cashu",
  async () => ({
    name: i18n("Send Cashu"),
    description: i18n("Create a Cashu token to send to someone"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
    hasInput: true,
  }),
  sendCashuSpec,
  async ({ effects }) => ({ amount: 0, mintUrl: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const amount = input.amount || 0

    if (!amount) {
      return { version: "1", title: i18n("Send Cashu"), message: "Amount must be greater than 0.", result: null }
    }

    const body: any = { amount }
    if (input.mintUrl?.trim()) body.mintUrl = input.mintUrl.trim()

    const res = await fetch(`${base}/wallet/send/cashu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Send Cashu"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Send Cashu"),
      message: `Token created for ${amount} sats.`,
      result: {
        type: "single",
        name: i18n("Token"),
        description: null,
        value: res.output?.token || "",
        masked: false,
        copyable: true,
        qr: false,
      },
    }
  },
)
