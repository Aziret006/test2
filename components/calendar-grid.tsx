"use client"

import type React from "react"

import { useState } from "react"
import { useAppointmentStore } from "@/lib/store"
import type { Appointment } from "@/lib/store"
import { AppointmentTooltip } from "./appointment-tooltip"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User } from "lucide-react"

const timeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
]

export function CalendarGrid() {
  const { getFilteredAppointments } = useAppointmentStore()
  const filteredData = getFilteredAppointments()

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

  const getAppointmentForSlot = (doctorAppointments: Appointment[], timeSlot: string) => {
    return doctorAppointments.find((appointment) => appointment.timeStart === timeSlot)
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
    <div className="flex-1 overflow-auto bg-background">
      <div className="min-w-max">
        <div
          className="grid gap-px bg-border sticky top-0 z-10"
          style={{
            gridTemplateColumns: `120px repeat(${filteredData.length}, 280px)`,
          }}
        >
          <div className="bg-card p-4 font-semibold text-card-foreground border-r border-border">Время</div>
          {filteredData.map((doctorData, index) => (
            <div key={index} className="bg-card p-4 border-r border-border">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-card-foreground text-sm">{doctorData.doctor}</div>
                  <div className="text-xs text-muted-foreground">{doctorData.specialty}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="grid gap-px bg-border"
          style={{
            gridTemplateColumns: `120px repeat(${filteredData.length}, 280px)`,
          }}
        >
          {timeSlots.map((timeSlot) => (
            <div key={timeSlot} className="contents">
              <div
                key={`time-${timeSlot}`}
                className="bg-background p-4 text-sm font-medium text-muted-foreground border-r border-border flex items-center"
              >
                {timeSlot}
              </div>
              {filteredData.map((doctorData, doctorIndex) => {
                const appointment = getAppointmentForSlot(doctorData.appointments, timeSlot)

                return (
                  <div
                    key={`${doctorIndex}-${timeSlot}`}
                    className="bg-background p-2 min-h-[60px] relative hover:bg-muted/30 transition-colors border-r border-border"
                  >
                    {appointment && (
                      <div
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${getStatusColor(appointment.status)}`}
                        onMouseEnter={(e) => handleMouseEnter(e, appointment, doctorData.doctor)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="text-xs font-medium mb-1">
                          {appointment.timeStart} - {appointment.timeEnd}
                        </div>
                        <div className="text-sm font-semibold truncate">{appointment.patient}</div>
                        <div className="text-xs opacity-75 mt-1 truncate">{appointment.type}</div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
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
