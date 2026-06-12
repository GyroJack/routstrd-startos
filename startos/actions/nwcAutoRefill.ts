import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const autoRefillSpec = InputSpec.of({
  enabled: Value.toggle({
    name: i18n("Enable Auto-Refill"),
    description: null,
    default: false,
  }),
  threshold: Value.number({
    name: i18n("Threshold (sats)"),
    description: null,
    required: false,
    default: 500,
    integer: true,
    min: 1,
  }),
  amount: Value.number({
    name: i18n("Refill Amount (sats)"),
    description: null,
    required: false,
    default: 1000,
    integer: true,
    min: 1,
  }),
})

export const nwcAutoRefill = sdk.Action.withInput(
  "nwc-auto-refill",
  async () => ({
    name: i18n("NWC Auto-Refill"),
    description: i18n("Configure automatic refill from your NWC wallet"),
    warning: null,
    allowedStatuses: "any",
    group: "3. NWC",
    visibility: "enabled",
    hasInput: true,
  }),
  autoRefillSpec,
  async ({ effects }) => {
    const status = await fetch(`http://localhost:${daemonPort}/nwc/status`)
      .then((r) => r.json())
      .catch(() => null)
    const ar = status?.output?.autoRefill
    return {
      enabled: ar?.enabled ?? false,
      threshold: ar?.threshold ?? 500,
      amount: ar?.amount ?? 1000,
    }
  },
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`

    const body: any = { enabled: input.enabled === true || (input.enabled as any) === "true" }
    if (body.enabled) {
      body.threshold = input.threshold ?? 500
      body.amount = input.amount ?? 1000
    }

    const res = await fetch(`${base}/nwc/auto-refill`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("NWC Auto-Refill"), message: res.error, result: null }
    }

    const result = res.output?.autoRefill || {}
    const items: any[] = [
      {
        type: "single",
        name: "Auto-Refill",
        description: null,
        value: result.enabled ? i18n("Enabled") : i18n("Disabled"),
        masked: false,
        copyable: false,
        qr: false,
      },
    ]
    if (result.enabled) {
      items.push({
        type: "single",
        name: i18n("Threshold (sats)"),
        description: null,
        value: `${result.threshold} sats`,
        masked: false,
        copyable: false,
        qr: false,
      })
      items.push({
        type: "single",
        name: i18n("Refill Amount (sats)"),
        description: null,
        value: `${result.amount} sats`,
        masked: false,
        copyable: false,
        qr: false,
      })
    }

    return {
      version: "1",
      title: i18n("NWC Auto-Refill"),
      message: null,
      result: { type: "group", value: items },
    }
  },
)
