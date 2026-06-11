import { writeFile, mkdir } from 'node:fs/promises'
import { sdk } from '../sdk'

export const initRoutstrd = sdk.setupOnInit(async (effects, kind) => {
  if (kind !== 'install') return

  console.log('Initializing routstrd...')

  await mkdir('/data/logs', { recursive: true }).catch(() => {})
  await mkdir('/data/requests', { recursive: true }).catch(() => {})

  const config = {
    port: 8008,
    provider: null,
    cocodPath: null,
    mode: 'apikeys' as const,
  }

  await writeFile('/data/config.json', JSON.stringify(config, null, 2))
  console.log('routstrd config seeded.')
})
