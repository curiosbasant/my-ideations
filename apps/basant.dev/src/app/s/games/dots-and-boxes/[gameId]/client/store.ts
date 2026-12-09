export type GameStatus = 'waiting' | 'playing' | 'finished' | null

export interface Player {
  id: string
  displayName: string | null
  boxCount?: number
}

export interface State {
  activePlayerIndex: number | null
  players: Player[]
  boxes: Record<string, number>
  dashes: Record<string, number>
  status: GameStatus
}

export type BoardUpdate = Omit<State, 'players'> & {
  players?: string[]
}

export interface Store extends State {
  setBoard: (board: BoardUpdate) => void
}

export const defaultInitState: State = {
  activePlayerIndex: null,
  players: [],
  boxes: {},
  dashes: {},
  status: 'waiting',
}

export function withBoxCounts(players: Player[], boxes: Record<string, number>): Player[] {
  const playerBoxMap: Record<number, number> = {}
  for (const playerIndex of Object.values(boxes)) {
    playerBoxMap[playerIndex] = (playerBoxMap[playerIndex] ?? 0) + 1
  }

  return players.map((player, index) => ({
    ...player,
    boxCount: playerBoxMap[index],
  }))
}
