"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { CalendarHeader } from "@/components/calendar-header"
import { CalendarGrid } from "@/components/calendar-grid"
import { MobileCalendar } from "@/components/mobile-calendar"
import { useAppointmentStore } from "@/lib/store"

export default function HomePage() {
  const { currentDate, searchQuery, setCurrentDate, setSearchQuery } = useAppointmentStore()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (isMobile) {
    return <MobileCalendar />
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <CalendarHeader
          currentDate={currentDate}
          onDateChange={setCurrentDate}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <CalendarGrid />
      </div>
    </div>
  )
}
