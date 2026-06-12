import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { daemonPort } from '../utils'

export const getStatus = sdk.Action.withoutInput(
  'get-status',
  async ({ effects }) => ({
    name: i18n('Get Status'),
    description: i18n('Shows daemon and wallet status'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`
    const res = await fetch(`${base}/status`)
      .then(r => r.json())
      .catch(() => ({ error: 'Daemon unreachable' }))

    return {
      version: '1',
      title: 'Status',
      message: JSON.stringify(res, null, 2),
      result: null,
    }
  },
)
