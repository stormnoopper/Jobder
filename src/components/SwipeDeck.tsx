"use client"
import { useMemo, useState } from 'react'
import { motion, PanInfo, AnimatePresence } from 'framer-motion'
import { JobCard, type Job } from './JobCard'

type Props = {
  jobs: Job[]
  onSwipeRight?: (job: Job) => void
  onSwipeLeft?: (job: Job) => void
}

export default function SwipeDeck({ jobs, onSwipeLeft, onSwipeRight }: Props) {
  const [index, setIndex] = useState(0)
  const current = jobs[index]
  const next = useMemo(() => jobs[index + 1], [index, jobs])

  function handleDragEnd(_: any, info: PanInfo) {
    if (!current) return
    const offsetX = info.offset.x
    const velocityX = info.velocity.x
    if (offsetX > 120 || velocityX > 600) {
      onSwipeRight?.(current)
      setIndex(prev => prev + 1)
    } else if (offsetX < -120 || velocityX < -600) {
      onSwipeLeft?.(current)
      setIndex(prev => prev + 1)
    }
  }

  return (
    <div className="relative h-[70vh]">
      <AnimatePresence initial={false}>
        {next && (
          <motion.div
            key={next.id + '-next'}
            className="absolute inset-0 scale-95 opacity-70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <JobCard job={next} />
          </motion.div>
        )}

        {current ? (
          <motion.div
            key={current.id}
            drag="x"
            onDragEnd={handleDragEnd}
            dragConstraints={{ left: 0, right: 0 }}
            className="absolute inset-0"
            initial={{ scale: 0.98, y: 10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            whileDrag={{ rotate: 3 }}
          >
            <motion.div className="relative">
              <JobCard job={current} />
              {/* Tinder-style overlays */}
              <motion.div 
                className="absolute left-3 top-3 rounded-md border-2 border-green-500 px-3 py-1 text-sm font-extrabold text-green-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0 }}
                whileDrag={{ opacity: 1 }}
              >
                LIKE
              </motion.div>
              <motion.div 
                className="absolute right-3 top-3 rotate-12 rounded-md border-2 border-red-500 px-3 py-1 text-sm font-extrabold text-red-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0 }}
                whileDrag={{ opacity: 1 }}
              >
                NOPE
              </motion.div>
            </motion.div>

            <div className="mt-4 flex items-center justify-center gap-5">
              <button 
                aria-label="Nope" 
                onClick={() => { onSwipeLeft?.(current); setIndex(i => i + 1) }} 
                className="h-14 w-14 rounded-full bg-red-50 text-red-600 font-bold shadow border"
              >
                ×
              </button>
              <button 
                aria-label="Like" 
                onClick={() => { onSwipeRight?.(current); setIndex(i => i + 1) }} 
                className="h-16 w-16 rounded-full bg-primary text-white text-xl font-bold shadow"
              >
                ♥
              </button>
              <button 
                aria-label="Info" 
                className="h-14 w-14 rounded-full bg-gray-50 text-gray-700 font-bold shadow border"
              >
                i
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            ไม่มีการ์ดแล้ว
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}