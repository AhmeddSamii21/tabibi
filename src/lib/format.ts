export const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const

export function toArabicDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)])
}

export const ARABIC_DAYS = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
]

export const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day, 12, 0, 0, 0)
}

export function formatDateShort(dateKey: string): string {
  const date = parseDateKey(dateKey)
  return `${toArabicDigits(date.getDate())} ${ARABIC_MONTHS[date.getMonth()]}`
}

export function formatDateFull(dateKey: string): string {
  const date = parseDateKey(dateKey)
  return `${ARABIC_DAYS[date.getDay()]} ${toArabicDigits(date.getDate())} ${ARABIC_MONTHS[date.getMonth()]}`
}

export function formatDateWithYear(dateKey: string): string {
  const date = parseDateKey(dateKey)
  return `${formatDateFull(dateKey)} ${toArabicDigits(date.getFullYear())}`
}

export function relativeDateLabel(dateKey: string): string {
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  if (dateKey === toDateKey(today)) return 'اليوم'
  if (dateKey === toDateKey(tomorrow)) return 'غدًا'
  return formatDateShort(dateKey)
}

export function formatRelativeSlot(dateKey: string, time: string): string {
  return `${relativeDateLabel(dateKey)}، ${formatTime(time)}`
}

export function formatTime(time: string): string {
  const [hourValue, minuteValue] = time.split(':').map(Number)
  const period = hourValue >= 12 ? 'مساءً' : 'صباحًا'
  const hour = hourValue % 12 === 0 ? 12 : hourValue % 12
  return `${toArabicDigits(hour)}:${toArabicDigits(String(minuteValue).padStart(2, '0'))} ${period}`
}

export function formatDuration(minutes: number): string {
  return `${toArabicDigits(minutes)} دقيقة`
}

export function formatCount(count: number): string {
  return toArabicDigits(count.toLocaleString('en-US'))
}

export function formatRating(rating: number): string {
  return toArabicDigits(rating.toFixed(1)).replace('.', '٫')
}
