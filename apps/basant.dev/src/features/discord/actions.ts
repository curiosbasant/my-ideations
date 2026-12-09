'use server'

import { revalidatePath } from 'next/cache'

import { dalTrpcAction, dalVerifySuccess } from '~/lib/dal/server'
import { api } from '~/lib/trpc'

export const actionCreateServer = dalTrpcAction(
  api.discord.server.create,
  async (operation) => {
    const data = await dalVerifySuccess(operation)
    revalidatePath('/s/discord', 'layout')
    return data
  },
)

export const actionCreateChannel = dalTrpcAction(
  api.discord.channel.create,
  async (operation) => {
    const data = await dalVerifySuccess(operation)
    revalidatePath(`/s/discord/${data?.serverId}`, 'layout')
    return data
  },
)

export const actionJoinServer = dalTrpcAction(
  api.discord.member.join,
  async (operation) => {
    const data = await dalVerifySuccess(operation)
    revalidatePath('/s/discord', 'layout')
    return data
  },
)

export const actionSendMessage = dalTrpcAction(api.discord.message.create, dalVerifySuccess)
