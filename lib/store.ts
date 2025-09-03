import { create } from "zustand"

export interface Appointment {
  timeStart: string
  timeEnd: string
  patient: string
  phone: string
  status: string
  type: string
  comment: string
}

export interface Doctor {
  doctor: string
  specialty: string
  appointments: Appointment[]
}

interface AppointmentStore {
  currentDate: Date
  doctors: Doctor[]
  searchQuery: string
  setCurrentDate: (date: Date) => void
  setSearchQuery: (query: string) => void
  getFilteredAppointments: () => Doctor[]
}

const mockData: Doctor[] = [
  {
    doctor: "Рустам Торогелдие",
    specialty: "Терапевт Имплантолог",
    appointments: [
      {
        timeStart: "09:00",
        timeEnd: "10:30",
        patient: "Анна Петрова",
        phone: "996550001234",
        status: "Записан",
        type: "Консультация",
        comment: "Первичный прием",
      },
      {
        timeStart: "15:00",
        timeEnd: "16:30",
        patient: "Ринат Иманкулов",
        phone: "996550002342",
        status: "Пришел",
        type: "Лечение",
        comment: "просто комментарий",
      },
    ],
  },
  {
    doctor: "Айгуль Сманова",
    specialty: "Стоматолог Хирург",
    appointments: [
      {
        timeStart: "10:00",
        timeEnd: "11:00",
        patient: "Максим Козлов",
        phone: "996550003456",
        status: "Пришел",
        type: "Операция",
        comment: "Удаление зуба мудрости",
      },
      {
        timeStart: "14:00",
        timeEnd: "15:00",
        patient: "Елена Смирнова",
        phone: "996550004567",
        status: "Записан",
        type: "Лечение",
        comment: "Пломбирование",
      },
    ],
  },
  {
    doctor: "Марат Жумабеков",
    specialty: "Ортодонт",
    appointments: [
      {
        timeStart: "11:30",
        timeEnd: "12:30",
        patient: "Дмитрий Волков",
        phone: "996550005678",
        status: "Отменен",
        type: "Консультация",
        comment: "Консультация по брекетам",
      },
    ],
  },
]

export const useAppointmentStore = create<AppointmentStore>((set, get) => ({
  currentDate: new Date(),
  doctors: mockData,
  searchQuery: "",

  setCurrentDate: (date: Date) => set({ currentDate: date }),

  setSearchQuery: (query: string) => set({ searchQuery: query }),

  getFilteredAppointments: () => {
    const { doctors, searchQuery } = get()
    if (!searchQuery) return doctors

    return doctors
      .map((doctor) => ({
        ...doctor,
        appointments: doctor.appointments.filter((appointment) =>
          appointment.patient.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      }))
      .filter((doctor) => doctor.appointments.length > 0)
  },
}))
