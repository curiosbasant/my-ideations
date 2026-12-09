import Link from 'next/link'

import { createAction } from '../../actions'
import { ActionButton } from '../../client'

export default function DotsAndBoxesCreatePage() {
  return (
    <form className='space-y-4' action={createAction}>
      <fieldset className='flex gap-4'>
        <label className='block flex-1 space-y-1'>
          <span className='text-sm'>Rows</span>
          <input
            className='w-full rounded-md border border-slate-300 bg-slate-100 px-3 py-2 shadow-inner'
            defaultValue={7}
            min={2}
            max={20}
            name='rows'
            required
            type='number'
          />
        </label>
        <label className='block flex-1 space-y-1'>
          <span className='text-sm'>Cols</span>
          <input
            className='w-full rounded-md border border-slate-300 bg-slate-100 px-3 py-2 shadow-inner'
            defaultValue={10}
            min={2}
            max={20}
            name='cols'
            required
            type='number'
          />
        </label>
      </fieldset>
      <input
        className='w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 shadow-inner'
        placeholder='Enter your name'
        name='playerName'
        required
        type='text'
      />
      <ActionButton>Create Game</ActionButton>
      <Link
        href='/dots-and-boxes'
        className='block w-full rounded-md px-4 py-2 text-center text-sky-500 outline-1 -outline-offset-1 outline-current transition-colors hover:bg-sky-50'>
        Cancel
      </Link>
    </form>
  )
}
