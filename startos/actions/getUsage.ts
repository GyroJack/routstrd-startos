import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { daemonPort } from '../utils'

export const getUsage = sdk.Action.withoutInput(
  'get-usage',
  async ({ effects }) => ({
    name: i18n('Get Usage'),
    description: i18n('Shows recent usage logs'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/usage?limit=20`)
      .then(r => r.json())
      .catch(() => null)

    if (!res?.output || res.output.length === 0) {
      return { version: '1', title: 'Usage', message: 'No usage entries yet.', result: null }
    }

    const entries = res.output
    const totalSats = entries.reduce((sum: number, e: any) => sum + (e.satsCost || 0), 0)

    const lines = [
      `Usage entries: ${entries.length}`,
      `Total sats cost (all time): ${totalSats.toFixed(3)} sats`,
      '',
    ]
    for (const e of entries.slice(0, 10)) {
      const time = new Date(e.timestamp).toISOString().replace('T', ' ').slice(0, 19)
      lines.push(`${time} | ${e.modelId} | ${e.satsCost?.toFixed(3)} sats`)
    }

    return { version: '1', title: 'Usage', message: lines.join('\n'), result: null }
  },
)
