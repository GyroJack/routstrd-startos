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
  id: Value.text({
    name: i18n("Client ID"),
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

export const addClient = sdk.Action.withInput(
  "add-client",
  async () => ({
    name: i18n("Add Client"),
    description: i18n("Register a new API client"),
    warning: null,
    allowedStatuses: "any",
    group: "Clients",
    visibility: "enabled",
    hasInput: true,
  }),
  addClientSpec,
  async ({ effects }) => ({ name: "", id: "", ownerNpub: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const name = input.name?.trim() || ""
    const id = input.id?.trim() || ""

    if (!name || !id) {
      return { version: "1", title: i18n("Add Client"), message: "Name and ID are required.", result: null }
    }

    const body: any = { name, id }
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
        type: "single",
        name: i18n("API Key"),
        description: null,
        value: res.output?.client?.apiKey || "",
        masked: true,
        copyable: true,
        qr: false,
      },
    }
  },
)
