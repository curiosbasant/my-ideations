import { MessageCircleIcon } from 'lucide-react'

export default function DiscordDirectMessagesPage() {
  return (
    <main className='flex flex-1 flex-col items-center justify-center p-6 text-center'>
      <div className='mb-4 flex size-16 items-center justify-center rounded-2xl bg-slate-700/60 text-slate-300'>
        <MessageCircleIcon className='size-8' />
      </div>
      <h1 className='text-xl font-bold text-slate-100'>Direct Messages</h1>
      <p className='mt-2 max-w-sm text-sm text-slate-400'>
        Pick a server on the left to browse channels and chat with members.
      </p>
    </main>
  )
}
