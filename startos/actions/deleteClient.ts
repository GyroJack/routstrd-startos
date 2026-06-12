import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

const { InputSpec, Value } = sdk

const deleteClientSpec = InputSpec.of({
  id: Value.text({
    name: i18n("Client ID"),
    description: null,
    required: true,
    default: "",
  }),
})

export const deleteClient = sdk.Action.withInput(
  "delete-client",
  async () => ({
    name: i18n("Delete Client"),
    description: i18n("Remove a registered API client"),
    warning: null,
    allowedStatuses: "any",
    group: "4. Clients",
    visibility: "enabled",
    hasInput: true,
  }),
  deleteClientSpec,
  async ({ effects }) => ({ id: "" }),
  async ({ effects, input }) => {
    const base = `http://localhost:${daemonPort}`
    const id = input.id?.trim() || ""

    if (!id) {
      return { version: "1", title: i18n("Delete Client"), message: "Client ID is required.", result: null }
    }

    const res = await fetch(`${base}/clients/delete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
      .then((r) => r.json())
      .catch(() => ({ error: i18n("Daemon unreachable") }))

    if (res.error) {
      return { version: "1", title: i18n("Delete Client"), message: res.error, result: null }
    }

    return {
      version: "1",
      title: i18n("Delete Client"),
      message: res.output?.message || "Client deleted.",
      result: null,
    }
  },
)
