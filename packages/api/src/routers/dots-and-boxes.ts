import { TRPCError } from '@trpc/server'

import { schema } from '@my/db'
import { userProfileId } from '@my/db/db-functions'
import { profileDisplayName } from '@my/db/helpers'
import { any, cardinality, eq, jsonAgg, jsonBuildObject, mod, random, sql } from '@my/db/sql'
import { z } from '@my/lib/zod'

import { anonymousProcedure, protectedProcedure, publicProcedure } from '../trpc'

export const dotsAndBoxesRouter = {
  get: publicProcedure.input(z.object({ boardId: z.string() })).query(({ ctx: { rls }, input }) => {
    return rls(async (tx) => {
      const [board] = await tx
        .select({
          id: schema.gdb__board.id,
          rows: schema.gdb__board.rows,
          cols: schema.gdb__board.cols,
          boxes: schema.gdb__board.boxes,
          dashes: schema.gdb__board.dashes,
          activePlayerIndex: schema.gdb__board.activePlayerIndex,
          status: schema.gdb__board.status,
          players: jsonAgg(
            jsonBuildObject({
              id: schema.profile.id,
              displayName: profileDisplayName(),
            }),
          ),
        })
        .from(schema.gdb__board)
        .innerJoin(
          sql`unnest(${schema.gdb__board.players}) as pid`,
          eq(userProfileId, any(schema.gdb__board.players)),
        )
        .leftJoin(schema.profile, eq(schema.profile.id, sql`pid`))
        .groupBy(schema.gdb__board.id)
        .where(eq(schema.gdb__board.id, input.boardId))
      return board
    })
  }),
  create: anonymousProcedure
    .input(z.object({ rows: z.number(), cols: z.number() }))
    .mutation(({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [board] = await tx
          .insert(schema.gdb__board)
          .values({
            rows: input.rows,
            cols: input.cols,
          })
          .returning({ id: schema.gdb__board.id })

        return board
      })
    }),
  join: anonymousProcedure
    .input(z.object({ boardId: z.string() }))
    .mutation(({ ctx: { rls }, input }) => {
      return rls((tx) =>
        tx
          .update(schema.gdb__board)
          .set({
            players: sql`${schema.gdb__board.players} || ${userProfileId}`,
          })
          .where(eq(schema.gdb__board.id, input.boardId)),
      )
    }),
  start: protectedProcedure
    .input(z.object({ boardId: z.string() }))
    .mutation(async ({ ctx: { rls }, input }) => {
      return rls((tx) =>
        tx
          .update(schema.gdb__board)
          .set({
            status: 'playing',
            activePlayerIndex: random(cardinality(schema.gdb__board.players)),
          })
          .where(eq(schema.gdb__board.id, input.boardId)),
      )
    }),
  move: protectedProcedure
    .input(z.object({ boardId: z.string(), dashName: z.string() }))
    .mutation(async ({ ctx: { rls }, input }) => {
      return rls(async (tx) => {
        const [board] = await tx
          .select({
            activePlayerIndex: schema.gdb__board.activePlayerIndex,
            dashes: schema.gdb__board.dashes,
          })
          .from(schema.gdb__board)
          .where(eq(schema.gdb__board.id, input.boardId))
        if (!board) {
          throw new TRPCError({ code: 'NOT_FOUND' })
        }
        await tx
          .update(schema.gdb__board)
          .set({
            activePlayerIndex: mod(
              sql`${schema.gdb__board.activePlayerIndex} + 1`,
              cardinality(schema.gdb__board.players),
            ),
            dashes: { ...board.dashes, [input.dashName]: board.activePlayerIndex ?? 0 },
          })
          .where(eq(schema.gdb__board.id, input.boardId))
      })
    }),
}
