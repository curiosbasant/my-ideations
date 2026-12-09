import { TRPCError } from '@trpc/server'

import { schema } from '@my/db'
import { asc, eq } from '@my/db/sql'
import { z } from '@my/lib/zod'

import { protectedProcedure, publicProcedure } from '../../trpc'

export const channelRouter = {
  list: publicProcedure
    .input(z.object({ serverId: z.string() }))
    .query(({ ctx: { rls }, input }) => {
      return rls((tx) =>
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
      )
    }),

  get: publicProcedure
    .input(z.object({ channelId: z.string() }))
    .query(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [channel] = await tx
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
          .where(eq(schema.dc__channel.id, input.channelId))

        if (!channel) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Channel not found' })
        }

        return channel
      })
    }),

  create: protectedProcedure
    .input(
      z.object({
        serverId: z.string(),
        name: z.string().trim().min(1).max(100),
        description: z.string().trim().max(500).nullish(),
        type: z.enum(['text', 'voice', 'category']).default('text'),
      }),
    )
    .mutation(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const slugifiedName = input.name
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-_]/g, '')

        const [channel] = await tx
          .insert(schema.dc__channel)
          .values({
            serverId: input.serverId,
            name: slugifiedName || input.name,
            description: input.description ?? null,
            type: input.type,
            position: 0,
          })
          .returning({
            id: schema.dc__channel.id,
            name: schema.dc__channel.name,
            serverId: schema.dc__channel.serverId,
            type: schema.dc__channel.type,
          })

        return channel
      })
    }),
}
