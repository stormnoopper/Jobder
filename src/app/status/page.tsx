import Header from '@/components/Header'
import BgPattern from '@/components/BgPattern'
import BottomNav from '@/components/BottomNav'

const items = [
  { company: 'Alpha Co.', note: 'Optional Label', state: 'pending' },
  { company: 'Bravo Inc.', note: 'Optional Label', state: 'interview' },
  { company: 'Creative Labs', note: 'Optional Label', state: 'shortlisted' },
  { company: 'Delta Works', note: 'Optional Label', state: 'rejected' },
  { company: 'Echo Group', note: 'Optional Label', state: 'inactive' }
] as const

export default function StatusPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BgPattern />
      <Header title="Status" />

      <div className="flex-1 p-4">
        <div className="rounded-2xl border overflow-hidden">
          {items.map((it, i) => (
            <div key={i} className="border-b last:border-b-0">
              <div className="flex items-center gap-3 px-4 py-4">
                <span className={`h-4 w-4 rounded-full border ${
                  it.state === 'interview' ? 'bg-green-500 border-green-600' :
                  it.state === 'shortlisted' ? 'bg-green-100 border-green-600' :
                  it.state === 'rejected' ? 'bg-red-100 border-red-500' :
                  it.state === 'inactive' ? 'opacity-40' : 'border-gray-400'
                }`} />
                <div className="flex-1">
                  <div className={`font-medium ${it.state === 'shortlisted' ? 'text-green-700' : it.state === 'rejected' ? 'text-red-700' : ''}`}>{it.company}</div>
                  <div className="text-xs text-gray-500">{it.note}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </main>
  )
}


