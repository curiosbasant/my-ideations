import '~/app/tailwind.css'

import { Suspense } from 'react'
import type { Metadata } from 'next'

import { TrpcClientProvider } from '@my/core/trpc/client'

import { Toaster } from '~/components/ui/sonner'
import { ServerSidebar } from '~/features/discord/components/server-sidebar'
import { geistMono, geistSans } from '~/features/shared/fonts'

export const metadata: Metadata = {
  title: {
    default: 'Discord',
    template: '%s | Discord',
  },
  description: 'Discord clone powered by Supabase & tRPC',
}

export default function DiscordRootLayout(props: LayoutProps<'/s/discord'>) {
  return (
    <html lang='en' className='size-full antialiased' data-theme='dark'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} isolate size-full bg-slate-900 font-sans text-slate-400`}>
        <TrpcClientProvider>
          <div className='grid h-screen grid-cols-[4.5rem_1fr] grid-rows-1 items-stretch overflow-hidden'>
            <Suspense
              fallback={
                <aside className='flex h-full flex-col items-center gap-2 bg-slate-900 py-4'>
                  <div className='size-12 animate-pulse rounded-3xl bg-slate-800' />
                  <div className='size-12 animate-pulse rounded-3xl bg-slate-800' />
                </aside>
              }>
              <ServerSidebar />
            </Suspense>
            <div className='flex min-w-0 flex-col overflow-hidden'>
              <div className='flex flex-1 overflow-hidden rounded-tl-xl bg-slate-800'>
                {props.children}
              </div>
            </div>
          </div>
          <Toaster />
        </TrpcClientProvider>
      </body>
    </html>
  )
}
