import { channelRouter } from './channel'
import { memberRouter } from './member'
import { messageRouter } from './message'
import { serverRouter } from './server'

export const discordRouter = {
  channel: channelRouter,
  member: memberRouter,
  message: messageRouter,
  server: serverRouter,
}
