export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Routstr Daemon!': 0,
  'Routstr Daemon': 1,
  'The Routstr daemon is ready': 2,
  'The Routstr daemon is not ready': 3,

  // interfaces.ts
  'Routstr API': 4,
  'The OpenAI-compatible API for routstrd': 5,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
