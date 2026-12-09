import { dalTrpcQuery, dalVerifySuccess } from '~/lib/dal/server'
import { api } from '~/lib/trpc'

export const getDiscordServers = dalTrpcQuery(api.discord.server.list, dalVerifySuccess)
export const getDiscordServer = dalTrpcQuery(api.discord.server.get, dalVerifySuccess)
export const getDiscordChannel = dalTrpcQuery(api.discord.channel.get, dalVerifySuccess)
export const getDiscordMessages = dalTrpcQuery(api.discord.message.list, dalVerifySuccess)
