import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const enableSpec = InputSpec.of({
  indices: Value.text({
    name: i18n("Provider indices"),
    description: null,
    required: true,
    default: "",
  }),
})

export const enableProviders = sdk.Action.withInput(
  "enable-providers",
  async () => ({
    name: i18n("Enable Providers"),
    description: i18n("Enable previously disabled providers by index number(s), e.g. 0,2,5"),
    warning: null,
    allowedStatuses: "any",
    group: "5. Providers",
    visibility: "enabled",
    hasInput: true,
  }),
  enableSpec,
  async ({ effects }) => ({ indices: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const raw = input.indices?.trim() || ""

    const indices = raw
      .split(/[,\s]+/)
      .map((s: string) => Number(s.trim()))
      .filter((n: number) => !isNaN(n))

    if (indices.length === 0) {
      return { version: "1", title: i18n("Enable Providers"), message: "No valid indices provided.", result: null }
    }

    const res = await fetch(`${base}/providers/enable`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ indices }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Enable Providers"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Enable Providers"),
      message: res.output?.message || "Done",
      result: null,
    }
  },
)
