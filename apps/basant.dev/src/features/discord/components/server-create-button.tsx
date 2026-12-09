'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { PlusIcon } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '~/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { actionCreateServer } from '../actions'

export function ServerCreateButton() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return

    startTransition(async () => {
      try {
        const result = await actionCreateServer({
          name: name.trim(),
          description: description.trim() || null,
        })
        setOpen(false)
        setName('')
        setDescription('')
        toast.success(`Created server "${result.name}"`)
        router.push(
          result.defaultChannelId
            ? `/${result.id}/${result.defaultChannelId}`
            : `/${result.id}`,
        )
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to create server')
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className='px-3'>
          <button
            className='flex aspect-square w-full items-center justify-center rounded-3xl bg-slate-700/60 text-emerald-400 transition-all duration-300 hover:rounded-2xl hover:bg-emerald-500 hover:text-white'
            type='button'
            title='Add a Server'>
            <PlusIcon className='size-6' />
          </button>
        </div>
      </DialogTrigger>
      <DialogContent className='border-slate-700 bg-slate-800 text-slate-100 sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>Create a Server</DialogTitle>
          <DialogDescription className='text-slate-400'>
            Give your new server a name and optional description. A #general channel will be
            created automatically.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='space-y-2'>
            <Label htmlFor='server-name'>Server Name</Label>
            <Input
              id='server-name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='My Awesome Server'
              className='border-slate-700 bg-slate-900 text-slate-100'
              required
              autoFocus
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='server-desc'>Description (optional)</Label>
            <Input
              id='server-desc'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='What is this server about?'
              className='border-slate-700 bg-slate-900 text-slate-100'
            />
          </div>
          <DialogFooter>
            <Button
              type='button'
              variant='ghost'
              onClick={() => setOpen(false)}
              className='text-slate-300 hover:bg-slate-700'>
              Cancel
            </Button>
            <Button
              type='submit'
              disabled={isPending || !name.trim()}
              className='bg-indigo-500 text-white hover:bg-indigo-600'>
              {isPending ? 'Creating...' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
