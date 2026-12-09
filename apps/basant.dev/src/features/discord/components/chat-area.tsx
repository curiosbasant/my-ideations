'use client'

import { useEffect, useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { HashIcon, SendHorizontalIcon } from 'lucide-react'
import { toast } from 'sonner'

import { useTrpc } from '@my/core/trpc/client'
import { getSupabaseClient } from '@my/lib/supabase/client'

export interface ChatMessageItem {
  id: string
  channelId: string
  content: string
  description: string | null
  createdBy: string
  createdAt: Date
  authorName: string | null
  authorAvatar: string | null
  authorUsername: string | null
}

export function ChatArea({
  channel,
  initialMessages,
}: {
  channel: { id: string; name: string; description: string | null }
  initialMessages: ChatMessageItem[]
}) {
  const trpc = useTrpc()
  const queryClient = useQueryClient()
  const [draft, setDraft] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  const messagesQueryOptions = trpc.discord.message.list.queryOptions({
    channelId: channel.id,
    limit: 50,
  })

  const { data: messages = initialMessages } = useQuery({
    ...messagesQueryOptions,
    initialData: initialMessages,
  })

  const sendMutation = useMutation(
    trpc.discord.message.create.mutationOptions({
      onSuccess: () => {
        setDraft('')
        queryClient.invalidateQueries({ queryKey: messagesQueryOptions.queryKey })
      },
      onError: (err) => {
        toast.error(err.message || 'Sign in to send messages')
      },
    }),
  )

  useEffect(() => {
    const supabase = getSupabaseClient()
    const realtimeChannel = supabase.realtime
      .channel(`discord-channel-${channel.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'dc__message',
          filter: `channel_id=eq.${channel.id}`,
        },
        () => {
          queryClient.invalidateQueries({ queryKey: messagesQueryOptions.queryKey })
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(realtimeChannel)
    }
  }, [channel.id, queryClient, messagesQueryOptions.queryKey])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const content = draft.trim()
    if (!content || sendMutation.isPending) return
    sendMutation.mutate({ channelId: channel.id, content })
  }

  return (
    <div className='flex min-w-0 flex-1 flex-col bg-slate-700/40'>
      <header className='flex h-12 shrink-0 items-center gap-2 border-b border-slate-900/60 px-4'>
        <HashIcon className='size-5 shrink-0 text-slate-400' />
        <h1 className='font-semibold text-slate-100'>{channel.name}</h1>
        {channel.description && (
          <>
            <span className='mx-1 h-4 w-px bg-slate-600' />
            <p className='truncate text-sm text-slate-400'>{channel.description}</p>
          </>
        )}
      </header>

      <div className='scrollbar-hidden flex-1 space-y-4 overflow-y-auto p-4'>
        {messages.length === 0 ? (
          <div className='flex h-full flex-col items-center justify-center text-center text-slate-400'>
            <div className='mb-3 flex size-14 items-center justify-center rounded-full bg-slate-700'>
              <HashIcon className='size-7 text-slate-200' />
            </div>
            <h2 className='text-lg font-bold text-slate-100'>
              Welcome to #{channel.name}!
            </h2>
            <p className='mt-1 text-sm text-slate-400'>
              This is the start of the #{channel.name} channel.
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const author = msg.authorName || msg.authorUsername || 'User'
            const timestamp = new Date(msg.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })

            return (
              <div
                key={msg.id}
                className='group flex items-start gap-3 rounded-md px-2 py-1 transition-colors hover:bg-slate-800/40'>
                <div className='mt-0.5 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-500/30 text-xs font-semibold text-indigo-200'>
                  {msg.authorAvatar ? (
                    <img
                      src={msg.authorAvatar}
                      alt={author}
                      className='size-full object-cover'
                    />
                  ) : (
                    author.slice(0, 2).toUpperCase()
                  )}
                </div>
                <div className='min-w-0 flex-1'>
                  <div className='flex items-baseline gap-2'>
                    <span className='font-medium text-slate-100'>{author}</span>
                    <span className='text-xs text-slate-500'>{timestamp}</span>
                  </div>
                  <p className='break-words whitespace-pre-wrap text-sm text-slate-200'>
                    {msg.content}
                  </p>
                </div>
              </div>
            )
          })
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className='shrink-0 p-4 pt-2'>
        <div className='flex items-center gap-2 rounded-lg bg-slate-800/90 px-3 py-2 ring-1 ring-slate-700/80 focus-within:ring-indigo-500'>
          <input
            type='text'
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message #${channel.name}`}
            className='min-w-0 flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none'
          />
          <button
            type='submit'
            disabled={!draft.trim() || sendMutation.isPending}
            className='rounded-md p-1.5 text-slate-400 transition-colors hover:bg-indigo-500 hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-400'
            title='Send message'>
            <SendHorizontalIcon className='size-4' />
          </button>
        </div>
      </form>
    </div>
  )
}
