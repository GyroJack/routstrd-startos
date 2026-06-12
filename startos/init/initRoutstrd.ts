import { sdk } from "../sdk"
import { configJson } from "../fileModels/config.json"
import { storeJson } from "../fileModels/store.json"

export const seedConfig = sdk.setupOnInit(async (effects) => {
  await configJson.merge(effects, {})
})

export const seedStore = sdk.setupOnInit(async (effects) => {
  await storeJson.merge(effects, {})
})
