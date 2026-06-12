import { sdk } from '../sdk'
import { getBalance } from './getBalance'
import { getStatus } from './getStatus'
import { listModels } from './listModels'
import { getUsage } from './getUsage'
import { receiveBolt11 } from './receiveBolt11'
import { receiveCashu } from './receiveCashu'

export const actions = sdk.Actions.of()
  .addAction(getStatus)
  .addAction(getBalance)
  .addAction(listModels)
  .addAction(getUsage)
  .addAction(receiveBolt11)
  .addAction(receiveCashu)
