"use client"
import { useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { mockJobs } from '@/mock/jobs'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const job = useMemo(() => mockJobs.find(j => j.id === String(params?.id)), [params?.id])

  if (!job) return <main className="p-6">ไม่พบบางอย่าง</main>

  return (
    <main className="min-h-screen p-6">
      <button className="text-sm text-gray-500 mb-4" onClick={() => router.back()}>&larr; Back</button>
      <h1 className="text-xl font-bold">{job.title}</h1>
      <p className="text-gray-600">{job.company} • {job.location}</p>
      <div className="mt-4 rounded-2xl border p-4">
        <div className="font-semibold">เงินเดือน: {job.salary}</div>
        <div className="text-sm text-gray-600">เวลาทำงาน: {job.shift}</div>
        <div className="text-sm text-primary font-semibold mt-2">Fit {job.fitScore}%</div>
      </div>

      <div className="mt-6 grid gap-3">
        <button className="rounded-xl bg-primary text-white py-3 font-semibold" onClick={() => alert('Quick apply submitted!')}>สมัครแบบเร็ว</button>
        <button className="rounded-xl border py-3 font-semibold" onClick={() => alert('Open video pitch modal (mock)')}>เพิ่มวิดีโอแนะนำ</button>
      </div>
    </main>
  )
}


