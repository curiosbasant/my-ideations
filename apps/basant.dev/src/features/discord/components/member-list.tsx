export interface MemberItem {
  id: string
  userId: string
  nickname: string | null
  status: string | null
  displayName: string | null
  avatarUrl: string | null
  username: string | null
}

export function MemberList({ members }: { members: MemberItem[] }) {
  return (
    <aside className='hidden h-full w-60 shrink-0 flex-col border-l border-slate-900/60 bg-slate-800/70 lg:flex'>
      <header className='flex h-12 items-center border-b border-slate-900/60 px-4'>
        <h3 className='text-xs font-semibold tracking-wider text-slate-400 uppercase'>
          Members — {members.length}
        </h3>
      </header>
      <ul className='scrollbar-hidden flex-1 space-y-1 overflow-y-auto p-2'>
        {members.length === 0 ? (
          <li className='px-2 py-4 text-center text-xs text-slate-500'>No members yet</li>
        ) : (
          members.map((member) => {
            const label = member.nickname || member.displayName || member.username || 'User'
            return (
              <li
                key={member.id}
                className='flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-slate-700/40'>
                <div className='relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-500/30 text-xs font-semibold text-indigo-200'>
                  {member.avatarUrl ? (
                    <img
                      src={member.avatarUrl}
                      alt={label}
                      className='size-full object-cover'
                    />
                  ) : (
                    label.slice(0, 2).toUpperCase()
                  )}
                  <span className='absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-slate-800 bg-emerald-500' />
                </div>
                <div className='min-w-0 flex-1'>
                  <p className='truncate text-sm font-medium text-slate-200'>{label}</p>
                  {member.status && (
                    <p className='truncate text-xs text-slate-400'>{member.status}</p>
                  )}
                </div>
              </li>
            )
          })
        )}
      </ul>
    </aside>
  )
}
