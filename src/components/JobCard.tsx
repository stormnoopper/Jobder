"use client"
import { motion } from 'framer-motion'
import Link from 'next/link'

export type Job = {
  id: string
  title: string
  company: string
  salary: string
  location: string
  fitScore: number
  shift: string
}

export function JobCard({ job }: { job: Job }) {
  return (
    <motion.div className="rounded-3xl border bg-white p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">{job.title}</h3>
          <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
        </div>
        <div className="text-right">
          <div className="text-primary text-sm font-semibold">Fit {job.fitScore}%</div>
          <div className="text-xs text-gray-500">{job.shift}</div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm font-semibold">{job.salary}</div>
        <Link href={`/jobs/${job.id}`} className="text-sm text-primary font-semibold">
          รายละเอียด
        </Link>
      </div>
    </motion.div>
  )
}