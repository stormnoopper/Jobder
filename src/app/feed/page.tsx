"use client"
import SwipeDeck from '@/components/SwipeDeck'
import { mockJobs } from '@/mock/jobs'
import Header from '@/components/Header'
import BgPattern from '@/components/BgPattern'
import BottomNav from '@/components/BottomNav'

export default function FeedPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <BgPattern />
      <Header />
      <div className="px-4">
        <SwipeDeck
          jobs={mockJobs}
          onSwipeRight={(job) => console.log('Apply', job)}
          onSwipeLeft={(job) => console.log('Skip', job)}
        />
      </div>
      <BottomNav />
    </main>
  )
}


