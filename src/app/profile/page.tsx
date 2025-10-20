import Header from '@/components/Header'
import BgPattern from '@/components/BgPattern'
import BottomNav from '@/components/BottomNav'

export default function ProfilePage() {
  const stats = [
    { label: 'Pending', value: 3 },
    { label: 'Interview', value: 1 },
    { label: 'Hired', value: 0 }
  ]

  return (
    <main className="min-h-screen flex flex-col">
      <BgPattern />
      <Header title="Profile" />
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold">โปรไฟล์</h1>
          <p className="text-gray-600 text-sm">คะแนนความน่าเชื่อถือ: 86%</p>
        </div>

        <section className="rounded-2xl border p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">U</div>
            <div>
              <div className="font-semibold">คุณผู้สมัคร</div>
              <div className="text-sm text-gray-600">Frontend • Bangkok • Hybrid</div>
            </div>
          </div>
          <button className="mt-4 rounded-xl border py-2 px-3 text-sm font-semibold">แก้ไขโปรไฟล์</button>
        </section>

        <section className="rounded-2xl border p-4">
          <h2 className="font-semibold mb-3">สถานะใบสมัคร</h2>
          <div className="grid grid-cols-3 gap-2">
            {stats.map(s => (
              <div key={s.label} className="rounded-xl bg-gray-50 p-3 text-center">
                <div className="text-lg font-bold">{s.value}</div>
                <div className="text-xs text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="px-6 pb-4 grid grid-cols-2 gap-3">
        <button className="rounded-xl border py-3 font-semibold">Button Text</button>
        <button className="rounded-xl bg-primary text-white py-3 font-semibold">Button Text</button>
      </div>
      <BottomNav />
    </main>
  )
}


