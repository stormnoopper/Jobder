import Link from 'next/link'

const slides = [
  { title: 'ปัญหา', desc: 'หางานยาก กระบวนการสมัครซับซ้อน และไม่น่าเชื่อถือ' },
  { title: 'วิธีแก้', desc: 'สไลป์เพื่อแมทช์งานที่ใช่ สมัครเร็วในคลิกเดียว' },
  { title: 'ฟีเจอร์เด่น', desc: 'KYC, วิดีโอพรีเซนต์, แชต, และ Escrow' }
]

export default function Onboarding() {
  return (
    <main className="min-h-screen flex flex-col p-6">
      <header className="flex items-center gap-2 mb-6">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-bold">J</span>
        </div>
        <span className="font-semibold">Jobder</span>
      </header>

      <section className="flex-1">
        <div className="space-y-6">
          {slides.map((s, i) => (
            <div key={i} className="rounded-2xl border p-4">
              <h2 className="font-semibold">{s.title}</h2>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-8 grid gap-3">
        <Link href="/feed" className="rounded-xl bg-primary text-white py-3 font-semibold text-center">เริ่มหางาน</Link>
        <div className="text-xs text-center text-gray-500">สมัครด้วยอีเมล/โซเชียลได้ในการพัฒนาต่อ</div>
      </footer>
    </main>
  )
}


