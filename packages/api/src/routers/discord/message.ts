import { schema } from '@my/db'
import { profileDisplayName } from '@my/db/helpers'
import { desc, eq } from '@my/db/sql'
import { z } from '@my/lib/zod'

import { protectedProcedure, publicProcedure } from '../../trpc'

export const messageRouter = {
  list: publicProcedure
    .input(
      z.object({
        channelId: z.string(),
        limit: z.number().min(1).max(100).default(50),
      }),
    )
    .query(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const rows = await tx
          .select({
            id: schema.dc__message.id,
            channelId: schema.dc__message.channelId,
            content: schema.dc__message.content,
            description: schema.dc__message.description,
            createdBy: schema.dc__message.createdBy,
            createdAt: schema.dc__message.createdAt,
            authorName: profileDisplayName(),
            authorAvatar: schema.profile.avatarUrl,
            authorUsername: schema.profile.username,
          })
          .from(schema.dc__message)
          .innerJoin(schema.profile, eq(schema.profile.id, schema.dc__message.createdBy))
          .where(eq(schema.dc__message.channelId, input.channelId))
          .orderBy(desc(schema.dc__message.createdAt))
          .limit(input.limit)

        return rows.reverse()
      })
    }),

  create: protectedProcedure
    .input(
      z.object({
        channelId: z.string(),
        content: z.string().trim().min(1).max(4000),
        description: z.string().nullish(),
      }),
    )
    .mutation(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [message] = await tx
          .insert(schema.dc__message)
          .values({
            channelId: input.channelId,
            content: input.content,
            description: input.description ?? null,
          })
          .returning({
            id: schema.dc__message.id,
            channelId: schema.dc__message.channelId,
            content: schema.dc__message.content,
            createdBy: schema.dc__message.createdBy,
            createdAt: schema.dc__message.createdAt,
          })

        return message
      })
    }),
}
