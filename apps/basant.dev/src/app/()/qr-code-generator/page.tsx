import Link from 'next/link'

import { ScrollArea } from '~/components/ui/scroll-area'
import { Textarea } from '~/components/ui/textarea'

export default function QrCodeGeneratorPage() {
  return (
    <div className='isolate size-full selection:bg-primary/25 light:bg-secondary'>
      <ScrollArea className='size-full' type='auto'>
        <div className='isolate flex min-h-full w-full flex-col divide-y [--page-padding:--spacing(2)] [--page-size:var(--container-7xl)] sm:[--page-padding:--spacing(4)] md:[--page-padding:--spacing(8)]'>
          <header className='sticky top-0 z-10 bg-background/80 px-(--page-padding) backdrop-blur-sm'>
            <div className='m-auto flex h-13 max-w-(--page-size) items-center gap-4'>
              <div className='@container flex-1'>
                <Link href='/' className='inline-flex items-center gap-4'>
                  <img src='/public/icons/parinaam.svg' width={26} height={26} alt='Logo' />
                  <span className='text-xl font-extrabold @xs:text-2xl'>Pariksha Parinaam</span>
                </Link>
              </div>
            </div>
          </header>
          <div className='flex flex-1 px-(--page-padding)'>
            <main className='mx-auto w-full max-w-(--page-size) pt-8 pb-16'>
              <h1>Qr Code Generator</h1>
              <div className='flex divide-x rounded-md border'>
                <div className='flex basis-2/3 flex-col gap-2 p-4'>
                  <label htmlFor='content'>Content</label>
                  <Textarea id='content' placeholder='Enter the content' />
                </div>
                <div className='flex basis-1/3 flex-col gap-2'></div>
              </div>
            </main>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
