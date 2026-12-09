'use client'

import type { PropsWithChildren } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Volume2Icon } from 'lucide-react'

import { cn } from '@my/lib/tw'

export interface ServerItemData {
  id: string
  name: string
  iconUrl: string | null
  pingCount: number
  description: string | null
  groupId: string | null
}

export function ServerListItem({
  href,
  iconUrl,
  name,
  pingCount = 0,
  hasVoiceActivity = false,
  children,
}: PropsWithChildren<{
  href: string
  iconUrl?: string | null
  name: string
  pingCount?: number
  hasVoiceActivity?: boolean
}>) {
  const pathname = usePathname()
  const active = pathname === href || pathname?.startsWith(`${href}/`)

  return (
    <li className='relative transition-all duration-300 group-[:has([data-toggle-folder]:checked)]:mt-2 group-[:not(:has([data-toggle-folder]:checked))]:opacity-0 first:mt-auto'>
      <Link
        className={cn(
          'peer relative mx-3 flex aspect-square items-center justify-center overflow-hidden bg-slate-700/60 text-center text-slate-200 transition-all duration-300 hover:rounded-2xl hover:bg-indigo-500 hover:text-white',
          active ? 'rounded-2xl bg-indigo-500 text-white' : 'rounded-3xl',
        )}
        title={name}
        href={href}>
        {children ?
          children
        : iconUrl ?
          <img
            className='size-full object-cover object-center'
            src={iconUrl}
            alt={`${name}'s icon`}
          />
        : <span className='text-lg font-semibold uppercase select-none'>{name.slice(0, 2)}</span>}
        {hasVoiceActivity && (
          <span className='absolute top-0 right-0 z-10 rounded-full bg-emerald-500 p-0.5 text-white'>
            <Volume2Icon className='size-3' />
          </span>
        )}
        {pingCount > 0 && (
          <span className='absolute right-0 bottom-0 z-10 rounded-full bg-rose-500 px-1.5 py-0.5 text-center text-[10px] leading-none font-bold text-white'>
            {pingCount}
          </span>
        )}
      </Link>
      <span
        className={cn(
          'absolute top-1/2 left-0 w-1 -translate-y-1/2 rounded-r-full bg-slate-50 transition-all duration-300',
          active ? 'h-8' : 'h-2 peer-hover:h-5',
        )}
      />
    </li>
  )
}
