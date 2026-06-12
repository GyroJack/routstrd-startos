import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const addClientSpec = InputSpec.of({
  name: Value.text({
    name: i18n("Client Name"),
    description: null,
    required: true,
    default: "",
  }),
  ownerNpub: Value.text({
    name: i18n("Owner npub (optional)"),
    description: null,
    required: false,
    default: "",
  }),
})

function sanitizeId(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
}

export const addClient = sdk.Action.withInput(
  "add-client",
  async () => ({
    name: i18n("Add Client"),
    description: i18n("Register a new API client (e.g. OpenCode, Goose, Hermes)"),
    warning: null,
    allowedStatuses: "any",
    group: "4. Clients",
    visibility: "enabled",
    hasInput: true,
  }),
  addClientSpec,
  async ({ effects }) => ({ name: "", ownerNpub: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const name = input.name?.trim() || ""

    if (!name) {
      return { version: "1", title: i18n("Add Client"), message: "Name is required.", result: null }
    }

    const body: any = { name, id: sanitizeId(name) }
    if (input.ownerNpub?.trim()) body.ownerNpub = input.ownerNpub.trim()

    const res = await fetch(`${base}/clients/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Add Client"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Add Client"),
      message: res.output?.message || "Client added.",
      result: {
        type: "group",
        value: [
          {
            type: "single",
            name: i18n("Client Name"),
            description: null,
            value: res.output?.client?.name || name,
            masked: false,
            copyable: false,
            qr: false,
          },
          {
            type: "single",
            name: i18n("API Key"),
            description: null,
            value: res.output?.client?.apiKey || "",
            masked: true,
            copyable: true,
            qr: false,
          },
        ],
      },
    }
  },
)
