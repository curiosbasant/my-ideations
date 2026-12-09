import { Suspense } from 'react'

import { ChannelSidebar } from '~/features/discord/components/channel-sidebar'
import { MemberList } from '~/features/discord/components/member-list'
import { getDiscordServer } from '~/features/discord/dal'
import { getProfileDetails } from '~/features/user/dal'

export default async function DiscordServerLayout(props: LayoutProps<'/s/discord/[serverId]'>) {
  const { serverId } = await props.params

  return (
    <Suspense
      fallback={
        <div className='flex flex-1 items-center justify-center text-sm text-slate-500'>
          Loading server...
        </div>
      }>
      <ServerShell serverId={serverId}>{props.children}</ServerShell>
    </Suspense>
  )
}

async function ServerShell({
  serverId,
  children,
}: {
  serverId: string
  children: React.ReactNode
}) {
  const [{ server, channels, members }, profile] = await Promise.all([
    getDiscordServer({ serverId }),
    getProfileDetails(),
  ])

  const isMember = Boolean(profile && members.some((m) => m.userId === profile.id))

  return (
    <>
      <ChannelSidebar server={server} channels={channels} isMember={isMember} />
      <div className='flex min-w-0 flex-1 overflow-hidden'>{children}</div>
      <MemberList members={members} />
    </>
  )
}
