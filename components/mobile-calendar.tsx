"use client"

import type React from "react"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAppointmentStore } from "@/lib/store"
import type { Appointment } from "@/lib/store"
import { AppointmentTooltip } from "./appointment-tooltip"

export function MobileCalendar() {
  const { currentDate, searchQuery, setCurrentDate, setSearchQuery, getFilteredAppointments } = useAppointmentStore()
  const [selectedDoctorIndex, setSelectedDoctorIndex] = useState(0)
  const [tooltip, setTooltip] = useState<{
    visible: boolean
    appointment: Appointment | null
    doctorName: string
    position: { x: number; y: number }
  }>({
    visible: false,
    appointment: null,
    doctorName: "",
    position: { x: 0, y: 0 },
  })

  const filteredData = getFilteredAppointments()
  const currentDoctor = filteredData[selectedDoctorIndex]

  const formatDate = (date: Date) => {
    const days = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"]
    const months = [
      "января",
      "февраля",
      "марта",
      "апреля",
      "мая",
      "июня",
      "июля",
      "августа",
      "сентября",
      "октября",
      "ноября",
      "декабря",
    ]
    const dayName = days[date.getDay()]
    const day = date.getDate()
    const month = months[date.getMonth()]
    return `${dayName}, ${day} ${month}`
  }

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1))
    setCurrentDate(newDate)
  }

  const navigateDoctor = (direction: "prev" | "next") => {
    if (direction === "next" && selectedDoctorIndex < filteredData.length - 1) {
      setSelectedDoctorIndex(selectedDoctorIndex + 1)
    } else if (direction === "prev" && selectedDoctorIndex > 0) {
      setSelectedDoctorIndex(selectedDoctorIndex - 1)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Пришел":
        return "bg-green-100 border-green-300 text-green-800"
      case "Записан":
        return "bg-blue-100 border-blue-300 text-blue-800"
      case "Отменен":
        return "bg-red-100 border-red-300 text-red-800"
      case "Завершен":
        return "bg-gray-100 border-gray-300 text-gray-800"
      default:
        return "bg-yellow-100 border-yellow-300 text-yellow-800"
    }
  }

  const handleMouseEnter = (e: React.MouseEvent, appointment: Appointment, doctorName: string) => {
    setTooltip({
      visible: true,
      appointment,
      doctorName,
      position: { x: e.clientX, y: e.clientY },
    })
  }

  const handleMouseLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }))
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateDate("prev")}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-sm font-semibold">{formatDate(currentDate)}</div>
            <Button variant="outline" size="sm" onClick={() => navigateDate("next")}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
            Сегодня
          </Button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Поиск по пациенту..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {currentDoctor && (
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDoctor("prev")}
              disabled={selectedDoctorIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-center">
              <div className="font-semibold text-sm">{currentDoctor.doctor}</div>
              <div className="text-xs text-muted-foreground">{currentDoctor.specialty}</div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDoctor("next")}
              disabled={selectedDoctorIndex === filteredData.length - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {currentDoctor?.appointments.length > 0 ? (
          <div className="space-y-3">
            {currentDoctor.appointments.map((appointment, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 ${getStatusColor(appointment.status)}`}
                onMouseEnter={(e) => handleMouseEnter(e, appointment, currentDoctor.doctor)}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold">{appointment.patient}</div>
                  <div className="text-sm font-medium">
                    {appointment.timeStart} - {appointment.timeEnd}
                  </div>
                </div>
                <div className="text-sm opacity-75">{appointment.type}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground mt-8">
            {currentDoctor ? "Нет записей на этот день" : "Врачи не найдены"}
          </div>
        )}
      </div>

      <AppointmentTooltip
        appointment={tooltip.appointment}
        doctorName={tooltip.doctorName}
        isVisible={tooltip.visible}
        position={tooltip.position}
      />
    </div>
  )
}
