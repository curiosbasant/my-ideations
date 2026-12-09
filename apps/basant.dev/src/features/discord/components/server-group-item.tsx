'use client'

import { FolderIcon } from 'lucide-react'

import { ServerListItem, type ServerItemData } from './server-list-item'

export interface ServerGroupData {
  id: string
  name: string
  color: string | null
  pingCount: number
  servers: ServerItemData[]
}

export function ServerGroupItem({
  name,
  color,
  pingCount = 0,
  servers,
}: Omit<ServerGroupData, 'id'>) {
  return (
    <li className='relative'>
      <ul className='group relative isolate'>
        <div className='rounded-b-3xl rounded-t-2xl absolute inset-0 -z-10 mx-3 bg-slate-50/10 opacity-0 transition-all duration-500 group-[:has([data-toggle-folder]:checked)]:opacity-100' />

        <li className='relative z-10'>
          <span className='peer-[:has(:first-child:hover)]:h-6 absolute top-1/2 left-0 h-2 w-1 -translate-y-1/2 rounded-r-full transition-all duration-300 group-[:has([data-toggle-folder]:not(:checked))]:bg-slate-50' />
          <div className='relative mx-3'>
            {servers.length === 0 ? (
              <button
                type='button'
                className='flex aspect-square w-full items-center justify-center rounded-2xl text-white/80 hover:bg-slate-50/10'
                style={color ? { color } : undefined}
                title={name}>
                <FolderIcon className='size-5' />
              </button>
            ) : (
              <label
                className='group relative block aspect-square cursor-pointer overflow-hidden rounded-2xl bg-slate-50/20 transition-all duration-300 hover:bg-slate-50/10 group-[:has([data-toggle-folder]:checked)]:bg-transparent'
                title={name}
                role='button'>
                <input className='sr-only' data-toggle-folder type='checkbox' />
                <span className='absolute inset-0 grid -translate-y-full place-items-center opacity-0 transition-all duration-300 group-[:has([data-toggle-folder]:checked)]:translate-y-0 group-[:has([data-toggle-folder]:checked)]:opacity-100'>
                  <FolderIcon
                    className='size-5 text-slate-50/80'
                    style={color ? { color } : undefined}
                  />
                </span>
                <span className='relative grid h-full grid-cols-2 grid-rows-2 items-stretch gap-1 p-1.5 transition-all duration-300 group-[:has([data-toggle-folder]:checked)]:translate-y-full group-[:has([data-toggle-folder]:checked)]:opacity-0'>
                  {color && (
                    <span
                      className='absolute inset-0 opacity-40'
                      style={{ backgroundColor: color }}
                    />
                  )}
                  {servers.slice(0, 4).map((s) => (
                    <span key={s.id} className='relative rounded-full bg-slate-900' />
                  ))}
                </span>
              </label>
            )}
            {pingCount > 0 && (
              <span className='absolute right-0 bottom-0 z-10 rounded-full bg-rose-500 px-1 py-0.5 text-center text-[10px] leading-none font-bold text-slate-50 group-[:has([data-toggle-folder]:checked)]:opacity-0'>
                {pingCount}
              </span>
            )}
          </div>
        </li>

        {servers.map((server) => (
          <ServerListItem
            key={server.id}
            href={`/${server.id}`}
            name={server.name}
            iconUrl={server.iconUrl}
            pingCount={server.pingCount}
          />
        ))}
      </ul>
    </li>
  )
}
