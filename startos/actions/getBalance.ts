import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { daemonPort } from '../utils'

export const getBalance = sdk.Action.withoutInput(
  'get-balance',
  async ({ effects }) => ({
    name: i18n('Get Balance'),
    description: i18n('Retrieves wallet and API key balances'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const base = `http://localhost:${daemonPort}`

    const [walletRes, keysRes] = await Promise.all([
      fetch(`${base}/balance`).then(r => r.json()).catch(() => ({ error: 'Daemon unreachable' })),
      fetch(`${base}/keys/balance`).then(r => r.json()).catch(() => ({ error: 'Daemon unreachable' })),
    ])

    const lines: string[] = []
    lines.push('=== Wallet Balance ===')
    if (walletRes.balances && typeof walletRes.balances === 'object') {
      let total = 0
      for (const [mint, bal] of Object.entries<number>(walletRes.balances)) {
        lines.push(`  ${mint}: ${bal} sats`)
        total += bal
      }
      lines.push(`  Total: ${total} sats`)
    } else {
      lines.push(`  ${walletRes.error || 'No balance data'}`)
    }

    lines.push('')
    lines.push('=== API Keys ===')
    if (keysRes.keys && Array.isArray(keysRes.keys)) {
      const apiKeys = keysRes.keys.filter((k: any) => k.id?.startsWith('apikey:'))
      let total = 0
      for (const key of apiKeys) {
        lines.push(`  ${key.name || key.id}: ${key.balance || 0} sats`)
        total += key.balance || 0
      }
      lines.push(`  Total: ${total} sats`)
    } else {
      lines.push(`  ${keysRes.error || 'No API key data'}`)
    }

    return {
      version: '1',
      title: 'Balance',
      message: lines.join('\n'),
      result: null,
    }
  },
)
