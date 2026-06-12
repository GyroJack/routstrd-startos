import { utils } from "@start9labs/start-sdk"

export const daemonPort = 8008

export function getDefaultNsec(): string {
  return utils.getDefaultString({
    charset: "a-z,A-Z,0-9",
    len: 64,
  })
}
