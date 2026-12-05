import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Booking, BookingStatus } from '../types'

type Theme = 'light' | 'dark'

interface NewBooking {
  doctorId: string
  doctorName: string
  specialty: Booking['specialty']
  date: string
  time: string
  visitType: Booking['visitType']
  patientName: string
  phone: string
  age: number
  notes: string
  fee: number
}

interface RescheduleInput {
  date: string
  time: string
  visitType: Booking['visitType']
  patientName: string
  phone: string
  age: number
  notes: string
}

interface AppContextValue {
  theme: Theme
  toggleTheme: () => void
  favorites: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  removeFavorite: (id: string) => void
  bookings: Booking[]
  addBooking: (input: NewBooking) => Booking | null
  rescheduleBooking: (id: string, input: RescheduleInput) => boolean
  cancelBooking: (id: string) => void
  getBookingById: (id: string) => Booking | undefined
}

const STORAGE_KEYS = {
  theme: 'tabibi_theme',
  favorites: 'tabibi_favorites',
  bookings: 'tabibi_bookings',
}

const AppContext = createContext<AppContextValue | null>(null)

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.theme)
    if (stored === 'dark' || stored === 'light') return stored
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch {
    return 'light'
  }
  return 'light'
}

function makeCode(bookings: Booking[]): string {
  let code = ''
  do {
    code = String(Math.floor(100000 + Math.random() * 900000))
  } while (bookings.some((booking) => booking.code === code))
  return code
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, []),
  )
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readStorage<Booking[]>(STORAGE_KEYS.bookings, []),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme)
    } catch {
      // التخزين المحلي غير متاح، يظل الوضع الحالي صالحًا لهذه الجلسة.
    }
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites))
    } catch {
      // تجاهل تعذر الحفظ في التخزين المحلي.
    }
  }, [favorites])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings))
    } catch {
      // تجاهل تعذر الحفظ في التخزين المحلي.
    }
  }, [bookings])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [])

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites],
  )

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    )
  }, [])

  const removeFavorite = useCallback((id: string) => {
    setFavorites((current) => current.filter((favoriteId) => favoriteId !== id))
  }, [])

  const addBooking = useCallback(
    (input: NewBooking): Booking | null => {
      const conflict = bookings.some(
        (booking) =>
          booking.status === 'مؤكد' &&
          booking.doctorId === input.doctorId &&
          booking.date === input.date &&
          booking.time === input.time,
      )
      if (conflict) return null
      const created: Booking = {
        ...input,
        id: `booking-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        code: makeCode(bookings),
        status: 'مؤكد',
        createdAt: new Date().toISOString(),
      }
      setBookings((current) => [created, ...current])
      return created
    },
    [bookings],
  )

  const rescheduleBooking = useCallback(
    (id: string, input: RescheduleInput): boolean => {
      const target = bookings.find((booking) => booking.id === id)
      if (!target) return false
      const conflict = bookings.some(
        (booking) =>
          booking.id !== id &&
          booking.status === 'مؤكد' &&
          booking.doctorId === target.doctorId &&
          booking.date === input.date &&
          booking.time === input.time,
      )
      if (conflict) return false
      setBookings((current) =>
        current.map((booking) =>
          booking.id === id
            ? {
                ...booking,
                ...input,
                status: 'مؤكد' as BookingStatus,
              }
            : booking,
        ),
      )
      return true
    },
    [bookings],
  )

  const cancelBooking = useCallback((id: string) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id ? { ...booking, status: 'ملغي' as BookingStatus } : booking,
      ),
    )
  }, [])

  const getBookingById = useCallback(
    (id: string) => bookings.find((booking) => booking.id === id),
    [bookings],
  )

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      favorites,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      bookings,
      addBooking,
      rescheduleBooking,
      cancelBooking,
      getBookingById,
    }),
    [
      theme,
      toggleTheme,
      favorites,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      bookings,
      addBooking,
      rescheduleBooking,
      cancelBooking,
      getBookingById,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('يجب استخدام مزود التطبيق داخل المكونات.')
  }
  return context
}
