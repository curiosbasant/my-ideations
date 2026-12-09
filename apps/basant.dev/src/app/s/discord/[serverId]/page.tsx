import { redirect } from 'next/navigation'
import { HashIcon } from 'lucide-react'

import { getDiscordServer } from '~/features/discord/dal'

export default async function DiscordServerPage(
  props: PageProps<'/s/discord/[serverId]'>,
) {
  const { serverId } = await props.params
  const { server, channels } = await getDiscordServer({ serverId })

  const firstTextChannel = channels.find((c) => c.type === 'text') ?? channels[0]
  if (firstTextChannel) {
    redirect(`/${serverId}/${firstTextChannel.id}`)
  }

  return (
    <main className='flex flex-1 flex-col items-center justify-center p-6 text-center'>
      <div className='mb-4 flex size-14 items-center justify-center rounded-full bg-slate-700 text-slate-300'>
        <HashIcon className='size-7' />
      </div>
      <h1 className='text-xl font-bold text-slate-100'>{server.name}</h1>
      <p className='mt-2 max-w-sm text-sm text-slate-400'>
        {server.description || 'No channels in this server yet. Create one from the sidebar!'}
      </p>
    </main>
  )
}
