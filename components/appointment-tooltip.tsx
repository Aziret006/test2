import type { Appointment } from "@/lib/store"

interface AppointmentTooltipProps {
  appointment: Appointment | null
  doctorName: string
  isVisible: boolean
  position: { x: number; y: number }
}

export function AppointmentTooltip({ appointment, doctorName, isVisible, position }: AppointmentTooltipProps) {
  if (!isVisible || !appointment) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Пришел":
        return "text-green-600"
      case "Записан":
        return "text-blue-600"
      case "Отменен":
        return "text-red-600"
      case "Завершен":
        return "text-gray-600"
      default:
        return "text-yellow-600"
    }
  }

  return (
    <div
      className="fixed z-50 bg-popover border border-border rounded-lg shadow-lg p-4 max-w-xs"
      style={{
        left: position.x + 10,
        top: position.y - 10,
      }}
    >
      <div className="space-y-2 text-sm">
        <div className="font-semibold text-popover-foreground">{appointment.patient}</div>
        <div className="text-muted-foreground">Телефон: {appointment.phone}</div>
        <div className="text-muted-foreground">Врач: {doctorName}</div>
        <div className={`font-medium ${getStatusColor(appointment.status)}`}>Статус: {appointment.status}</div>
        <div className="text-muted-foreground">Тип: {appointment.type}</div>
        {appointment.comment && <div className="text-muted-foreground">Комментарий: {appointment.comment}</div>}
      </div>
    </div>
  )
}
