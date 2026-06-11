import { i18n } from './i18n'
import { sdk } from './sdk'
import { daemonPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Routstr Daemon!'))

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: await sdk.SubContainer.of(
      effects,
      { imageId: 'routstrd' },
      sdk.Mounts.of().mountVolume({
        volumeId: 'main',
        subpath: null,
        mountpoint: '/data',
        readonly: false,
      }),
      'routstrd-sub',
    ),
    exec: {
      command: ['bun', 'dist/daemon/index.js'],
    },
    ready: {
      display: i18n('Routstr Daemon'),
      fn: () =>
        sdk.healthCheck.checkWebUrl(effects, `http://localhost:${daemonPort}/health`, {
          successMessage: i18n('The Routstr daemon is ready'),
          errorMessage: i18n('The Routstr daemon is not ready'),
        }),
    },
    requires: [],
  })
})
