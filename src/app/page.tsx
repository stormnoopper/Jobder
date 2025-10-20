import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <section className="flex-1 flex items-center justify-center p-6 text-center">
        <div>
          <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-2xl font-bold">J</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">Jobder</h1>
          <p className="text-gray-600 mb-6">Swipe. Match. Work.</p>
          <div className="grid gap-3">
            <Link href="/onboarding" className="rounded-xl bg-primary text-white py-3 font-semibold">Get Started</Link>
            <Link href="/feed" className="rounded-xl border border-gray-200 py-3 font-semibold">Go to Job Feed</Link>
          </div>
        </div>
      </section>
      <footer className="p-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} Jobder</footer>
    </main>
  )
}


