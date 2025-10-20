import Link from 'next/link'

const items = [
  { href: '/feed', label: 'Feed' },
  { href: '/status', label: 'Status' },
  { href: '/profile', label: 'Profile' },
  { href: '/employer', label: 'Post' }
]

export default function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-20 border-t bg-white/80 backdrop-blur">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1 p-3 text-center text-xs">
        {items.map(it => (
          <Link key={it.href} href={it.href} className="rounded-lg px-2 py-2 font-medium text-gray-600 hover:text-primary">
            {it.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}


