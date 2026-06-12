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
import { listClients } from "./listClients"
import { addClient } from "./addClient"
import { deleteClient } from "./deleteClient"
import { listProviders } from "./listProviders"
import { disableProviders } from "./disableProviders"
import { enableProviders } from "./enableProviders"
import { listMints } from "./listMints"
import { addMint } from "./addMint"

export const actions = sdk.Actions.of()
  .addAction(getStatus)
  .addAction(listModels)
  .addAction(refreshModels)
  .addAction(getUsage)
  .addAction(getBalance)
  .addAction(receiveBolt11)
  .addAction(receiveCashu)
  .addAction(sendCashu)
  .addAction(payBolt11)
  .addAction(listMints)
  .addAction(addMint)
  .addAction(nwcStatus)
  .addAction(nwcConnect)
  .addAction(nwcDisconnect)
  .addAction(nwcAutoRefill)
  .addAction(nwcFund)
  .addAction(listClients)
  .addAction(addClient)
  .addAction(deleteClient)
  .addAction(listProviders)
  .addAction(disableProviders)
  .addAction(enableProviders)
