import { sdk } from "../sdk"
import { i18n } from "../i18n"
import { daemonPort } from "../utils"

export const listMints = sdk.Action.withoutInput(
  "list-mints",
  async () => ({
    name: i18n("List Mints"),
    description: i18n("Shows configured Cashu mints"),
    warning: null,
    allowedStatuses: "any",
    group: "2. Wallet",
    visibility: "enabled",
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/wallet/mints`)
      .then((r) => r.json())
      .catch(() => null)

    const mints = res?.output?.mints
    if (!mints || mints.length === 0) {
      return { version: "1", title: i18n("List Mints"), message: "No mints configured.", result: null }
    }

    const activeMint = res.output.activeMint
    const items = mints.map((url: string) => ({
      type: "single" as const,
      name: url === activeMint ? "(active)" : "",
      description: url,
      value: url,
      masked: false,
      copyable: false,
      qr: false,
    }))

    return {
      version: "1",
      title: i18n("List Mints"),
      message: `${mints.length} mint(s)`,
      result: { type: "group", value: items },
    }
  },
)
