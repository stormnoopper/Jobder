import Link from 'next/link'

export default function EmployerShell({ children, active = 'dashboard' }: { children: React.ReactNode; active?: 'dashboard' | 'post' | 'matches' }) {
  const nav = [
    { key: 'dashboard', label: 'Dashboard', href: '/employer' },
    { key: 'post', label: 'Job Posting', href: '/employer/post' },
    { key: 'matches', label: 'Matches', href: '/employer/matches' }
  ] as const

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[220px_1fr]">
      <aside className="hidden md:block border-r bg-white">
        <div className="p-4 flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold">J</span>
          </div>
          <div className="font-semibold">Jobder Biz</div>
        </div>
        <nav className="px-2">
          {nav.map(i => (
            <Link 
              key={i.key} 
              href={i.href} 
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${active === i.key ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
            >
              {i.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2 md:hidden">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">J</span>
              </div>
              <div className="font-semibold">Jobder Biz</div>
            </div>
            <div className="text-sm text-gray-500">Manage your postings and matches</div>
            <div className="flex items-center gap-2 text-sm">
              <span className="rounded-full bg-orange-50 px-3 py-1 text-primary font-semibold">Pro</span>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}