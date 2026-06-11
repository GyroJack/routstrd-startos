import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.1:1',
  releaseNotes: {
    en_US: 'Initial StartOS packaging of routstrd v0.3.1.',
    es_ES: 'Paquete inicial de StartOS para routstrd v0.3.1.',
    de_DE: 'Erstes StartOS-Paket für routstrd v0.3.1.',
    pl_PL: 'Pierwszy pakiet StartOS dla routstrd v0.3.1.',
    fr_FR: 'Premier paquet StartOS pour routstrd v0.3.1.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
