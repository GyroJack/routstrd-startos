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

  // actions
  'Get Balance': 6,
  'Retrieves wallet and API key balances': 7,
  'List Models': 8,
  'Shows available routstr21 models': 9,
  'Refresh Models': 10,
  'Force refresh models from Nostr': 11,
  'Get Status': 12,
  'Shows daemon and wallet status': 13,
  'Receive Bolt11': 14,
  'Create a Lightning invoice to receive sats': 15,
  'Receive Cashu': 16,
  'Receive a Cashu token': 17,
  'Get Usage': 18,
  'Shows recent usage logs': 19,
  'Amount (sats)': 20,
  'Cashu Token': 21,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
