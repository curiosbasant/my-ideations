import Link from 'next/link'

import { getProfileDetails } from '~/features/user/dal'
import { joinAction } from '../actions'
import { ActionButton } from '../client'

export default async function DotsAndBoxesPage() {
  const profile = await getProfileDetails()

  return (
    <div className='flex flex-col gap-4'>
      <form className='contents' action={joinAction}>
        <input
          className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 shadow-inner'
          placeholder='Enter game id'
          name='gameId'
          required
          type='text'
        />
        {!profile && (
          <input
            className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 shadow-inner'
            placeholder='Enter your name'
            name='playerName'
            type='text'
          />
        )}
        <ActionButton>Join Game</ActionButton>
      </form>
      <div className='flex items-center gap-4 text-sm text-slate-400'>
        <div className='h-px flex-1 bg-slate-200' />
        OR
        <div className='h-px flex-1 bg-slate-200' />
      </div>
      <Link
        href='/dots-and-boxes/create'
        className='block w-full rounded-md px-4 py-2 text-center text-sky-500 outline-1 -outline-offset-1 outline-current transition-colors hover:bg-sky-50'>
        Create New Game
      </Link>
    </div>
  )
}
