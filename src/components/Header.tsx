import Link from 'next/link'

export default function Header({ title = 'Jobder' }: { title?: string }) {
  return (
    <header className="relative z-10 flex items-center justify-between px-4 py-3">
      <Link href="/" className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-bold">J</span>
        </div>
        <span className="font-semibold">{title}</span>
      </Link>
      <div className="text-xs text-gray-400">Swipe. Match. Work.</div>
    </header>
  )
}


