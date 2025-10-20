import EmployerShell from '@/components/employer/Shell'

function Stat({ label, value, trend }: { label: string; value: string; trend?: string }) {
  return (
    <div className="rounded-xl border p-4">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
      {trend && <div className="text-xs text-green-600 mt-1">{trend}</div>}
    </div>
  )
}

function LineChart() {
  return (
    <svg viewBox="0 0 400 120" className="w-full h-32">
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF6B2C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF6B2C" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 90 C 60 70, 120 100, 180 80 S 300 40, 400 70" fill="url(#g)" stroke="none" />
      <path d="M0 90 C 60 70, 120 100, 180 80 S 300 40, 400 70" fill="none" stroke="#FF6B2C" strokeWidth="2" />
    </svg>
  )
}

export default function EmployerDashboard() {
  return (
    <EmployerShell active="dashboard">
      <h1 className="text-xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat label="Active Jobs" value="12" trend="▲ 3 this week" />
        <Stat label="New Applicants" value="58" trend="▲ 12%" />
        <Stat label="Interviews" value="9" />
        <Stat label="Hires" value="2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border p-4">
          <div className="mb-2 font-semibold">Monthly Posts</div>
          <LineChart />
        </div>
        <div className="rounded-2xl border p-4">
          <div className="mb-2 font-semibold">Applications</div>
          <LineChart />
        </div>
      </div>
    </EmployerShell>
  )
}