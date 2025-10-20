import EmployerShell from '@/components/employer/Shell'

const candidates = [
  { name: 'Anya', role: 'Frontend', score: 94, status: 'New' },
  { name: 'Ben', role: 'Designer', score: 87, status: 'Shortlist' },
  { name: 'Chai', role: 'Data Analyst', score: 82, status: 'Interview' }
]

export default function MatchesPage() {
  return (
    <EmployerShell active="matches">
      <h1 className="text-xl font-bold mb-4">Matches</h1>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select className="rounded-xl border p-2 text-sm">
          <option>All Jobs</option>
          <option>Frontend Dev</option>
        </select>
        <select className="rounded-xl border p-2 text-sm">
          <option>Status: All</option>
          <option>New</option>
          <option>Shortlist</option>
          <option>Interview</option>
        </select>
        <select className="rounded-xl border p-2 text-sm">
          <option>Verified only</option>
          <option>All</option>
        </select>
      </div>
      <div className="grid gap-3">
        {candidates.map(c => (
          <div key={c.name} className="rounded-xl border p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                {c.name[0]}
              </div>
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-gray-600">{c.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-primary">Fit {c.score}%</span>
              <button className="rounded-lg border px-3 py-1 text-sm">Invite</button>
              <button className="rounded-lg bg-primary px-3 py-1 text-sm text-white">Chat</button>
            </div>
          </div>
        ))}
      </div>
    </EmployerShell>
  )
}