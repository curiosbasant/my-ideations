import { MessageCircleIcon } from 'lucide-react'

import { getDiscordServers } from '../dal'
import { ServerCreateButton } from './server-create-button'
import { ServerGroupItem, type ServerGroupData } from './server-group-item'
import { ServerListItem, type ServerItemData } from './server-list-item'

export async function ServerSidebar() {
  const { groups, servers } = await getDiscordServers()

  const groupCache = new Map(groups.map((g) => [g.id, g]))
  const entries = new Map<string, ServerItemData | ServerGroupData>()

  for (const s of servers) {
    if (!s.groupId || !groupCache.has(s.groupId)) {
      entries.set(`server:${s.id}`, s)
      continue
    }

    const key = `group:${s.groupId}`
    const existing = entries.get(key)
    if (existing && 'servers' in existing) {
      existing.servers.push(s)
      existing.pingCount += s.pingCount
    } else {
      const group = groupCache.get(s.groupId)!
      entries.set(key, {
        ...group,
        pingCount: s.pingCount,
        servers: [s],
      })
    }
  }

  const sidebarItems = Array.from(entries.values())

  return (
    <aside className='flex h-full flex-col bg-slate-900'>
      <div className='flex items-center justify-evenly py-2.5'>
        <span className='size-3 rounded-full bg-rose-500' />
        <span className='size-3 rounded-full bg-amber-500' />
        <span className='size-3 rounded-full bg-emerald-500' />
      </div>
      <nav className='relative scrollbar-hidden h-0 flex-1 overflow-y-auto'>
        <NewPingLabel show />
        <ul className='isolate space-y-2 py-2'>
          <ServerListItem href='/me' name='Direct Messages'>
            <MessageCircleIcon className='size-6' />
          </ServerListItem>

          <li aria-hidden='true'>
            <div className='mx-5 h-0.5 rounded-full bg-slate-50/10' />
          </li>

          {sidebarItems.map((item) =>
            'servers' in item ?
              <ServerGroupItem
                key={item.id}
                name={item.name}
                color={item.color}
                pingCount={item.pingCount}
                servers={item.servers}
              />
            : <ServerListItem
                key={item.id}
                href={`/${item.id}`}
                name={item.name}
                iconUrl={item.iconUrl}
                pingCount={item.pingCount}
              />,
          )}

          <li>
            <ServerCreateButton />
          </li>
        </ul>
      </nav>
    </aside>
  )
}

function NewPingLabel({ top = false, show = false }) {
  return (
    <button
      className={`absolute inset-x-2 z-10 p-1.5 text-xs leading-none font-bold disabled:opacity-0 ${
        top ? 'top-1 disabled:-top-10' : 'bottom-3 disabled:-bottom-6'
      } rounded-full bg-rose-500/80 text-slate-300 shadow-md transition-all`}
      disabled={!show}>
      NEW
    </button>
  )
}
