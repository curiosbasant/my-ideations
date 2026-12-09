import { notFound } from 'next/navigation'

import { getProfileDetails } from '~/features/user/dal'
import { api } from '~/lib/trpc'
import { Arena, PlayerList, StoreProvider } from './client'
import type { GameStatus } from './client/store'

export const instant = false

export default async function DotsAndBoxesPage(
  props: PageProps<'/s/games/dots-and-boxes/[gameId]'>,
) {
  const { gameId } = await props.params
  const board = await api.dotsAndBoxes.get({ boardId: gameId })
  if (!board) notFound()
  board.players?.forEach((p) => (p.id = String(p.id)))
  console.log(board)

  const profile = await getProfileDetails()
  return (
    <div className='flex w-full flex-col gap-8 lg:flex-row'>
      UserId: {profile?.id}
      <StoreProvider
        initialState={{
          players: board.players ?? [],
          activePlayerIndex: board.activePlayerIndex,
          boxes: board.boxes ?? {},
          dashes: board.dashes ?? {},
          status: board.status as GameStatus,
        }}>
        <Arena
          gameId={gameId}
          rows={board.rows}
          cols={board.cols}
          onToggleDash={async (dashName: string) => {
            'use server'
            await api.dotsAndBoxes.move({ boardId: gameId, dashName })
          }}
        />
        <PlayerList gameId={gameId} userId={profile?.id} />
      </StoreProvider>
    </div>
  )
}
