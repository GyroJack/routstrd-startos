import { sdk } from "../sdk"
import { getBalance } from "./getBalance"
import { getStatus } from "./getStatus"
import { listModels } from "./listModels"
import { getUsage } from "./getUsage"
import { receiveBolt11 } from "./receiveBolt11"
import { receiveCashu } from "./receiveCashu"
import { refreshModels } from "./refreshModels"
import { nwcStatus } from "./nwcStatus"
import { nwcConnect } from "./nwcConnect"
import { nwcDisconnect } from "./nwcDisconnect"
import { nwcAutoRefill } from "./nwcAutoRefill"
import { nwcFund } from "./nwcFund"
import { sendCashu } from "./sendCashu"
import { payBolt11 } from "./payBolt11"

export const actions = sdk.Actions.of()
  .addAction(getStatus)
  .addAction(getBalance)
  .addAction(listModels)
  .addAction(refreshModels)
  .addAction(getUsage)
  .addAction(receiveBolt11)
  .addAction(receiveCashu)
  .addAction(sendCashu)
  .addAction(payBolt11)
  .addAction(nwcStatus)
  .addAction(nwcConnect)
  .addAction(nwcDisconnect)
  .addAction(nwcAutoRefill)
  .addAction(nwcFund)
