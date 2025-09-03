export interface Doctor {
  id: string
  name: string
  specialty: string
  avatar?: string
}

export interface Appointment {
  id: string
  timeStart: string
  timeEnd: string
  patient: string
  phone: string
  status: "Пришел" | "Ожидает" | "Отменен" | "Завершен"
  type: string
  comment?: string
  doctorId: string
}

export interface AppointmentData {
  doctor: string
  specialty: string
  appointments: Omit<Appointment, "doctorId">[]
}
