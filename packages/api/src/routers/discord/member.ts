import { schema } from '@my/db'
import { profileDisplayName } from '@my/db/helpers'
import { asc, eq } from '@my/db/sql'
import { z } from '@my/lib/zod'

import { protectedProcedure, publicProcedure } from '../../trpc'

export const memberRouter = {
  list: publicProcedure
    .input(z.object({ serverId: z.string() }))
    .query(({ ctx: { rls }, input }) => {
      return rls((tx) =>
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
      )
    }),

  join: protectedProcedure
    .input(
      z.object({
        serverId: z.string(),
        nickname: z.string().trim().max(100).nullish(),
        status: z.string().trim().max(200).nullish(),
      }),
    )
    .mutation(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [member] = await tx
          .insert(schema.dc__member)
          .values({
            serverId: input.serverId,
            nickname: input.nickname ?? null,
            status: input.status ?? null,
          })
          .onConflictDoNothing()
          .returning({ id: schema.dc__member.id })

        return { joined: true, id: member?.id ?? null }
      })
    }),
}
