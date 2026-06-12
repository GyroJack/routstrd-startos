import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const addMintSpec = InputSpec.of({
  url: Value.text({
    name: i18n("Mint URL"),
    description: null,
    required: true,
    default: "",
  }),
})

export const addMint = sdk.Action.withInput(
  "add-mint",
  async () => ({
    name: i18n("Add Mint"),
    description: i18n("Add a new Cashu mint by URL"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
    hasInput: true,
  }),
  addMintSpec,
  async ({ effects }) => ({ url: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const url = input.url?.trim() || ""

    if (!url) {
      return { version: "1", title: i18n("Add Mint"), message: "Mint URL is required.", result: null }
    }

    const res = await fetch(`${base}/wallet/mints`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Add Mint"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Add Mint"),
      message: res.output?.message || "Mint added.",
      result: null,
    }
  },
)
