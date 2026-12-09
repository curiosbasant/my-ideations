'use server'

import { redirect } from 'next/navigation'

import { api } from '~/lib/trpc'

export async function createAction(formData: FormData) {
  const game = await api.dotsAndBoxes.create({
    fullName: formData.get('playerName') as string,
    rows: Number(formData.get('rows')),
    cols: Number(formData.get('cols')),
  })

  if (!game) {
    throw new Error('Failed to create game')
  }

  redirect(`/dots-and-boxes/${game.id}`)
}

export async function joinAction(formData: FormData) {
  const gameId = formData.get('gameId') as string
  await api.dotsAndBoxes.join({
    fullName: formData.get('playerName') as string,
    boardId: gameId,
  })
  redirect(`/dots-and-boxes/${gameId}`)
}

export async function startAction(formData: FormData) {
  const gameId = formData.get('gameId') as string
  await api.dotsAndBoxes.start({ boardId: gameId })
}

export async function moveAction(params: { gameId: string; dashName: string }) {
  await api.dotsAndBoxes.move({ boardId: params.gameId, dashName: params.dashName })
}
