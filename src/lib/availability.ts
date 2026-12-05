import type { Booking, Doctor } from '../types'

export function isSlotBooked(
  bookings: Booking[],
  doctorId: string,
  date: string,
  time: string,
  excludeBookingId?: string,
): boolean {
  return bookings.some(
    (booking) =>
      booking.id !== excludeBookingId &&
      booking.status === 'مؤكد' &&
      booking.doctorId === doctorId &&
      booking.date === date &&
      booking.time === time,
  )
}

export function getNextAvailable(
  doctor: Doctor,
  bookings: Booking[],
  excludeBookingId?: string,
): { date: string; time: string } | null {
  for (const day of doctor.availability) {
    for (const time of day.slots) {
      if (!isSlotBooked(bookings, doctor.id, day.date, time, excludeBookingId)) {
        return { date: day.date, time }
      }
    }
  }
  return null
}

export function isAvailableToday(doctor: Doctor, bookings: Booking[]): boolean {
  const today = doctor.availability[0]
  if (!today) return false
  return today.slots.some((time) => !isSlotBooked(bookings, doctor.id, today.date, time))
}

export function nearestAvailabilityScore(doctor: Doctor, bookings: Booking[]): number {
  for (let dayIndex = 0; dayIndex < doctor.availability.length; dayIndex += 1) {
    const day = doctor.availability[dayIndex]
    const hasFreeSlot = day.slots.some(
      (time) => !isSlotBooked(bookings, doctor.id, day.date, time),
    )
    if (hasFreeSlot) return dayIndex
  }
  return Number.MAX_SAFE_INTEGER
}

export function getFreeSlotsForDay(
  doctor: Doctor,
  date: string,
  bookings: Booking[],
  excludeBookingId?: string,
): string[] {
  const day = doctor.availability.find((item) => item.date === date)
  if (!day) return []
  return day.slots.filter(
    (time) => !isSlotBooked(bookings, doctor.id, date, time, excludeBookingId),
  )
}
