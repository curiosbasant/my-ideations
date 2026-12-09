'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { HashIcon, PlusIcon, Volume2Icon } from 'lucide-react'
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
import { actionCreateChannel } from '../actions'

export function ChannelCreateDialog({ serverId }: { serverId: string }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'text' | 'voice'>('text')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return

    startTransition(async () => {
      try {
        const channel = await actionCreateChannel({
          serverId,
          name: name.trim(),
          description: description.trim() || null,
          type,
        })
        setOpen(false)
        setName('')
        setDescription('')
        toast.success(`Created #${channel?.name}`)
        if (channel?.id) {
          router.push(`/${serverId}/${channel.id}`)
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to create channel')
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type='button'
          title='Create Channel'
          className='rounded p-1 text-slate-400 transition-colors hover:bg-slate-700 hover:text-slate-100'>
          <PlusIcon className='size-4' />
        </button>
      </DialogTrigger>
      <DialogContent className='border-slate-700 bg-slate-800 text-slate-100 sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>Create Channel</DialogTitle>
          <DialogDescription className='text-slate-400'>
            Add a new text or voice channel to this server.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='space-y-2'>
            <Label>Channel Type</Label>
            <div className='grid grid-cols-2 gap-2'>
              <button
                type='button'
                onClick={() => setType('text')}
                className={`flex items-center gap-2 rounded-md border p-2.5 text-sm transition-colors ${
                  type === 'text'
                    ? 'border-indigo-500 bg-indigo-500/20 text-white'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}>
                <HashIcon className='size-4' />
                Text
              </button>
              <button
                type='button'
                onClick={() => setType('voice')}
                className={`flex items-center gap-2 rounded-md border p-2.5 text-sm transition-colors ${
                  type === 'voice'
                    ? 'border-indigo-500 bg-indigo-500/20 text-white'
                    : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}>
                <Volume2Icon className='size-4' />
                Voice
              </button>
            </div>
          </div>
          <div className='space-y-2'>
            <Label htmlFor='channel-name'>Channel Name</Label>
            <Input
              id='channel-name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='new-channel'
              className='border-slate-700 bg-slate-900 text-slate-100'
              required
              autoFocus
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='channel-desc'>Topic (optional)</Label>
            <Input
              id='channel-desc'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='What is this channel for?'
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
              {isPending ? 'Creating...' : 'Create Channel'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
