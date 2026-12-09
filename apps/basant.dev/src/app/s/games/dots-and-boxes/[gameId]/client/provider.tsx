'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

import {
  defaultInitState,
  withBoxCounts,
  type BoardUpdate,
  type Player,
  type State,
  type Store,
} from './store'

const Context = createContext<Store | null>(null)

export interface StoreProviderProps {
  children: ReactNode
  initialState: Partial<State>
}

export function StoreProvider(props: StoreProviderProps) {
  const [state, setState] = useState<State>(() => {
    const boxes = props.initialState.boxes ?? defaultInitState.boxes
    const players = withBoxCounts(props.initialState.players ?? defaultInitState.players, boxes)
    return {
      ...defaultInitState,
      ...props.initialState,
      boxes,
      players,
    }
  })

  const setBoard = useCallback((board: BoardUpdate) => {
    setState((prev) => {
      const nextPlayers: Player[] =
        board.players?.map((id, i) => {
          const existing = prev.players.find((p) => p.id === id)
          return existing ?? { id, displayName: `Player ${i + 1}` }
        }) ?? prev.players

      return {
        ...prev,
        activePlayerIndex: board.activePlayerIndex,
        boxes: board.boxes,
        dashes: board.dashes,
        status: board.status,
        players: withBoxCounts(nextPlayers, board.boxes),
      }
    })
  }, [])

  return <Context.Provider value={{ ...state, setBoard }}>{props.children}</Context.Provider>
}

export function useStore(): Store
export function useStore<T>(selector: (state: Store) => T): T
export function useStore<T>(selector?: (state: Store) => T) {
  const store = useContext(Context)
  if (!store) {
    throw new Error(`${useStore.name} must be used within ${StoreProvider.name}`)
  }

  return selector ? selector(store) : store
}
