import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const disableSpec = InputSpec.of({
  indices: Value.text({
    name: i18n("Provider indices"),
    description: null,
    required: true,
    default: "",
  }),
})

export const disableProviders = sdk.Action.withInput(
  "disable-providers",
  async () => ({
    name: i18n("Disable Providers"),
    description: i18n("Disable providers by index number(s), e.g. 0,2,5"),
    warning: null,
    allowedStatuses: "any",
    group: "5. Providers",
    visibility: "enabled",
    hasInput: true,
  }),
  disableSpec,
  async ({ effects }) => ({ indices: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const raw = input.indices?.trim() || ""

    const indices = raw
      .split(/[,\s]+/)
      .map((s: string) => Number(s.trim()))
      .filter((n: number) => !isNaN(n))

    if (indices.length === 0) {
      return { version: "1", title: i18n("Disable Providers"), message: "No valid indices provided.", result: null }
    }

    const res = await fetch(`${base}/providers/disable`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ indices }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Disable Providers"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Disable Providers"),
      message: res.output?.message || "Done",
      result: null,
    }
  },
)
