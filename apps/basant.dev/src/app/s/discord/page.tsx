import { MessageSquareIcon } from 'lucide-react'

export default function DiscordHomePage() {
  return (
    <main className='flex flex-1 flex-col items-center justify-center p-6 text-center'>
      <div className='mb-4 flex size-16 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400'>
        <MessageSquareIcon className='size-8' />
      </div>
      <h1 className='text-2xl font-bold text-slate-100'>Welcome to Discord</h1>
      <p className='mt-2 max-w-md text-sm text-slate-400'>
        Select a server from the left sidebar or create a new one with the{' '}
        <span className='font-semibold text-emerald-400'>+</span> button to start chatting.
      </p>
    </main>
  )
}
