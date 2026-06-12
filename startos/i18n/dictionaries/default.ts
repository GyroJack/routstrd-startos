export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Routstrd Daemon!': 0,
  'Routstrd Daemon': 1,
  'The Routstrd daemon is ready': 2,
  'The Routstrd daemon is not ready': 3,

  // interfaces.ts
  'Routstrd API': 4,
  'The OpenAI-compatible API for routstrd': 5,

  // actions — metadata
  'Get Balance': 6,
  'Retrieves wallet and API key balances': 7,
  'List Models': 8,
  'Shows available models. First load may take 10-20s while discovering models via Nostr.': 9,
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
  'NWC Status': 22,
  'Shows NWC connection and auto-refill status': 23,
  'Connect NWC': 24,
  'Connect to a Nostr Wallet Connect provider': 25,
  'Disconnect NWC': 26,
  'Disconnect from the NWC provider': 27,
  'NWC Auto-Refill': 28,
  'Configure automatic refill from your NWC wallet': 29,
  'Fund from NWC': 30,
  'Pull sats from the connected NWC wallet': 31,
  'Send Cashu': 32,
  'Create a Cashu token to send to someone': 33,
  'Pay Bolt11': 34,
  'Pay a Lightning invoice with your wallet balance': 35,
  'NWC Connection String': 36,
  'Enable Auto-Refill': 37,
  'Threshold (sats)': 38,
  'Invoice': 39,
  'Mint URL (optional)': 40,
  'Send Amount (sats)': 41,
  'Refill Amount (sats)': 65,

  // action result labels
  'Daemon': 42,
  'Wallet': 43,
  'NWC': 44,
  'Connected': 45,
  'Not connected': 46,
  'Running': 47,
  'Stopped': 48,
  'Enabled': 49,
  'Disabled': 50,
  'API Keys': 51,
  'Total': 52,
  'Models Found': 53,
  'Model Description': 54,
  'Usage Entries': 55,
  'Total Cost': 56,
  'NWC Balance': 58,
  'Active Mint': 59,
  'Error': 60,
  'Daemon unreachable': 61,
  'No models found': 62,
  'No usage entries yet': 63,
  'No wallet data': 64,
  'Token': 68,

  // result messages
  'Models refreshed from Nostr': 57,
  'Payment sent': 69,
  'Pay this Lightning invoice from any wallet': 70,
  'Connected to NWC provider': 71,
  'NWC disconnected': 72,
  'Successfully funded': 73,
  'via NWC': 74,
  'NWC not connected. Use the Connect NWC action.': 75,

  // clients
  'List Clients': 76,
  'Shows registered API clients': 77,
  'Add Client': 78,
  'Register a new API client (e.g. OpenCode, Goose, Hermes)': 79,
  'Delete Client': 80,
  'Remove a registered API client': 81,
  'Client Name': 82,
  'Client ID': 83,
  'Owner npub (optional)': 84,
  'API Key': 85,

  // providers
  'List Providers': 86,
  'Shows all providers and their status': 87,
  'Disable Providers': 88,
  'Disable providers by index number(s), e.g. 0,2,5': 89,
  'Enable Providers': 90,
  'Enable previously disabled providers by index number(s), e.g. 0,2,5': 91,
  'Provider indices': 92,

  // mints
  'List Mints': 93,
  'Shows configured Cashu mints': 94,
  'Add Mint': 95,
  'Add a new Cashu mint by URL': 96,
  'Mint URL': 97,
} as const

export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict