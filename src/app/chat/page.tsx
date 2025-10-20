"use client"
import { useState } from 'react'

type Message = { id: number; from: 'me' | 'them'; text: string }

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, from: 'them', text: 'สวัสดีครับ สนใจนัดสัมภาษณ์วันพรุ่งนี้ไหม?' },
    { id: 2, from: 'me', text: 'ได้เลยครับ สะดวกช่วงบ่าย' }
  ])
  const [input, setInput] = useState('')

  function send() {
    if (!input.trim()) return
    setMessages(prev => [...prev, { id: Date.now(), from: 'me', text: input }])
    setInput('')
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="p-4 border-b font-semibold">แชต</header>
      <div className="flex-1 p-4 space-y-2">
        {messages.map(m => (
          <div key={m.id} className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${m.from === 'me' ? 'ml-auto bg-primary text-white' : 'bg-gray-100'}`}>
            {m.text}
          </div>
        ))}
      </div>
      <footer className="p-3 border-t flex gap-2">
        <input className="flex-1 rounded-xl border p-3 text-sm" value={input} onChange={e => setInput(e.target.value)} placeholder="พิมพ์ข้อความ..." />
        <button onClick={send} className="rounded-xl bg-primary text-white px-4 text-sm font-semibold">ส่ง</button>
      </footer>
    </main>
  )
}


