"use client"
import { useState } from 'react'
import EmployerShell from '@/components/employer/Shell'

export default function PostJobPage() {
  const [form, setForm] = useState({ title: '', location: '', salary: '', type: 'Full-time', description: '' })

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm(prev => ({ ...prev, [k]: v }))
  }

  function submit() {
    alert('โพสต์งานแบบ mock สำเร็จ!')
  }

  return (
    <EmployerShell active="post">
      <h1 className="text-xl font-bold mb-4">Job Posting</h1>
      <div className="rounded-2xl border p-4">
        <div className="grid gap-4">
          <div>
            <label className="text-sm text-gray-600">Job Title</label>
            <input 
              value={form.title} 
              onChange={e => set('title', e.target.value)} 
              className="mt-1 w-full rounded-xl border p-3 text-sm" 
              placeholder="e.g. Frontend Developer" 
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-gray-600">Location</label>
              <input 
                value={form.location} 
                onChange={e => set('location', e.target.value)} 
                className="mt-1 w-full rounded-xl border p-3 text-sm" 
                placeholder="Bangkok / Remote" 
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Salary</label>
              <input 
                value={form.salary} 
                onChange={e => set('salary', e.target.value)} 
                className="mt-1 w-full rounded-xl border p-3 text-sm" 
                placeholder="฿60,000+" 
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Type</label>
              <select 
                value={form.type} 
                onChange={e => set('type', e.target.value)} 
                className="mt-1 w-full rounded-xl border p-3 text-sm"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-600">Description</label>
            <textarea 
              value={form.description} 
              onChange={e => set('description', e.target.value)} 
              rows={6} 
              className="mt-1 w-full rounded-xl border p-3 text-sm" 
              placeholder="Role, responsibilities, and requirements..." 
            />
          </div>
          <div className="flex justify-end gap-3">
            <button className="rounded-xl border px-4 py-2 font-semibold">
              Cancel
            </button>
            <button 
              onClick={submit} 
              className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
            >
              Save & Publish
            </button>
          </div>
        </div>
      </div>
    </EmployerShell>
  )
}