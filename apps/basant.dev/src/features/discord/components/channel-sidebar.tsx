'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { FolderIcon, HashIcon, UserPlusIcon, Volume2Icon } from 'lucide-react'
import { toast } from 'sonner'

import { cn } from '@my/lib/tw'
import { actionJoinServer } from '../actions'
import { ChannelCreateDialog } from './channel-create-dialog'

export interface ChannelItem {
  id: string
  serverId: string
  name: string
  description: string | null
  position: number
  pingCount: number
  type: 'text' | 'voice' | 'category'
}

export function ChannelSidebar({
  server,
  channels,
  isMember,
}: {
  server: { id: string; name: string; description: string | null }
  channels: ChannelItem[]
  isMember: boolean
}) {
  const params = useParams<{ channelId?: string }>()
  const [isJoining, startJoining] = useTransition()

  function handleJoin() {
    startJoining(async () => {
      try {
        await actionJoinServer({ serverId: server.id })
        toast.success(`Joined ${server.name}`)
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Sign in to join this server')
      }
    })
  }

  return (
    <aside className='flex h-full w-60 shrink-0 flex-col border-r border-slate-900/60 bg-slate-800/90'>
      <header className='flex h-12 items-center justify-between border-b border-slate-900/60 px-4'>
        <h2 className='truncate font-semibold text-slate-100' title={server.name}>
          {server.name}
        </h2>
        <ChannelCreateDialog serverId={server.id} />
      </header>

      {!isMember && (
        <div className='border-b border-slate-900/60 bg-indigo-500/10 p-2.5'>
          <button
            type='button'
            onClick={handleJoin}
            disabled={isJoining}
            className='flex w-full items-center justify-center gap-1.5 rounded-md bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 disabled:opacity-60'>
            <UserPlusIcon className='size-3.5' />
            {isJoining ? 'Joining...' : 'Join Server'}
          </button>
        </div>
      )}

      <nav className='scrollbar-hidden flex-1 overflow-y-auto p-2'>
        {channels.length === 0 ? (
          <p className='px-2 py-4 text-center text-xs text-slate-500'>No channels yet</p>
        ) : (
          <ul className='space-y-0.5'>
            {channels.map((channel) => {
              const active = params?.channelId === channel.id
              const Icon =
                channel.type === 'voice'
                  ? Volume2Icon
                  : channel.type === 'category'
                    ? FolderIcon
                    : HashIcon

              return (
                <li key={channel.id}>
                  <Link
                    href={`/${server.id}/${channel.id}`}
                    className={cn(
                      'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
                      active
                        ? 'bg-slate-700/80 font-medium text-white'
                        : 'text-slate-400 hover:bg-slate-700/40 hover:text-slate-200',
                    )}>
                    <Icon className='size-4 shrink-0 text-slate-400' />
                    <span className='flex-1 truncate'>{channel.name}</span>
                    {channel.pingCount > 0 && (
                      <span className='rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] leading-none font-bold text-white'>
                        {channel.pingCount}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </nav>
    </aside>
  )
}
