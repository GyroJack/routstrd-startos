import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { daemonPort } from '../utils'

export const listModels = sdk.Action.withoutInput(
  'list-models',
  async ({ effects }) => ({
    name: i18n('List Models'),
    description: i18n('Shows available routstr21 models'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/v1/models`)
      .then(r => r.json())
      .catch(() => null)

    if (!res?.data || res.data.length === 0) {
      return { version: '1', title: 'Models', message: 'No models found', result: null }
    }

    const lines = [`Found ${res.data.length} routstr21 models:\n`]
    for (const m of res.data) {
      const ctx = m.context_length ? ` (${m.context_length} ctx)` : ''
      lines.push(`  ${m.id}${ctx}`)
    }

    return { version: '1', title: 'Models', message: lines.join('\n'), result: null }
  },
)
