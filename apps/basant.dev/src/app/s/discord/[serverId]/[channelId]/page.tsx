import { Suspense } from 'react'

import { ChatArea } from '~/features/discord/components/chat-area'
import { getDiscordChannel, getDiscordMessages } from '~/features/discord/dal'

async function ChannelContent({ channelId }: { channelId: string }) {
  const [channel, initialMessages] = await Promise.all([
    getDiscordChannel({ channelId }),
    getDiscordMessages({ channelId, limit: 50 }),
  ])

  return <ChatArea channel={channel} initialMessages={initialMessages} />
}

export default async function DiscordChannelPage(
  props: PageProps<'/s/discord/[serverId]/[channelId]'>,
) {
  const { channelId } = await props.params

  return (
    <Suspense
      fallback={
        <div className='flex flex-1 items-center justify-center text-sm text-slate-500'>
          Loading messages...
        </div>
      }>
      <ChannelContent channelId={channelId} />
    </Suspense>
  )
}
