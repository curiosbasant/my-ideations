import { TRPCError } from '@trpc/server'

import { schema } from '@my/db'
import { profileDisplayName } from '@my/db/helpers'
import { asc, eq } from '@my/db/sql'
import { z } from '@my/lib/zod'

import { protectedProcedure, publicProcedure } from '../../trpc'

export const serverRouter = {
  list: publicProcedure.query(({ ctx: { rls } }) => {
    return rls(async (tx) => {
      const [groups, servers] = await Promise.all([
        tx
          .select({
            id: schema.dc__serverGroup.id,
            name: schema.dc__serverGroup.name,
            position: schema.dc__serverGroup.position,
            color: schema.dc__serverGroup.color,
          })
          .from(schema.dc__serverGroup)
          .orderBy(asc(schema.dc__serverGroup.position), asc(schema.dc__serverGroup.createdAt)),
        tx
          .select({
            id: schema.dc__server.id,
            name: schema.dc__server.name,
            iconUrl: schema.dc__server.iconUrl,
            description: schema.dc__server.description,
            position: schema.dc__server.position,
            pingCount: schema.dc__server.pingCount,
            groupId: schema.dc__server.groupId,
          })
          .from(schema.dc__server)
          .orderBy(asc(schema.dc__server.position), asc(schema.dc__server.createdAt)),
      ])

      return { groups, servers }
    })
  }),

  get: publicProcedure
    .input(z.object({ serverId: z.string() }))
    .query(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [server] = await tx
          .select({
            id: schema.dc__server.id,
            name: schema.dc__server.name,
            iconUrl: schema.dc__server.iconUrl,
            description: schema.dc__server.description,
            position: schema.dc__server.position,
            pingCount: schema.dc__server.pingCount,
            groupId: schema.dc__server.groupId,
            createdBy: schema.dc__server.createdBy,
          })
          .from(schema.dc__server)
          .where(eq(schema.dc__server.id, input.serverId))

        if (!server) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Server not found' })
        }

        const [channels, members] = await Promise.all([
          tx
            .select({
              id: schema.dc__channel.id,
              serverId: schema.dc__channel.serverId,
              name: schema.dc__channel.name,
              description: schema.dc__channel.description,
              position: schema.dc__channel.position,
              pingCount: schema.dc__channel.pingCount,
              type: schema.dc__channel.type,
            })
            .from(schema.dc__channel)
            .where(eq(schema.dc__channel.serverId, input.serverId))
            .orderBy(asc(schema.dc__channel.position), asc(schema.dc__channel.createdAt)),
          tx
            .select({
              id: schema.dc__member.id,
              userId: schema.dc__member.userId,
              nickname: schema.dc__member.nickname,
              status: schema.dc__member.status,
              description: schema.dc__member.description,
              joinedAt: schema.dc__member.joinedAt,
              displayName: profileDisplayName(),
              avatarUrl: schema.profile.avatarUrl,
              username: schema.profile.username,
            })
            .from(schema.dc__member)
            .innerJoin(schema.profile, eq(schema.profile.id, schema.dc__member.userId))
            .where(eq(schema.dc__member.serverId, input.serverId))
            .orderBy(asc(schema.dc__member.joinedAt)),
        ])

        return { server, channels, members }
      })
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().trim().min(1).max(100),
        description: z.string().trim().max(500).nullish(),
        iconUrl: z.string().url().nullish(),
        groupId: z.string().nullish(),
      }),
    )
    .mutation(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [server] = await tx
          .insert(schema.dc__server)
          .values({
            name: input.name,
            description: input.description ?? null,
            iconUrl: input.iconUrl ?? null,
            groupId: input.groupId ?? null,
            position: 0,
          })
          .returning({
            id: schema.dc__server.id,
            name: schema.dc__server.name,
          })

        if (!server) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to create server' })
        }

        const [defaultChannel] = await tx
          .insert(schema.dc__channel)
          .values({
            serverId: server.id,
            name: 'general',
            description: 'General discussion',
            type: 'text',
            position: 0,
          })
          .returning({ id: schema.dc__channel.id })

        await tx.insert(schema.dc__member).values({
          serverId: server.id,
        })

        return {
          id: server.id,
          name: server.name,
          defaultChannelId: defaultChannel?.id ?? null,
        }
      })
    }),
}
