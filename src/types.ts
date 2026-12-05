export type Specialty =
  | 'باطنة'
  | 'أطفال'
  | 'أسنان'
  | 'جلدية'
  | 'عيون'
  | 'نساء وتوليد'
  | 'عظام'
  | 'قلب'
  | 'نفسية'
  | 'أنف وأذن وحنجرة'

export type Area =
  | 'مدينة نصر'
  | 'المعادي'
  | 'مصر الجديدة'
  | 'الدقي'
  | 'فيصل'
  | 'التجمع'
  | 'أكتوبر'
  | 'الإسكندرية'

export type VisitType = 'عيادة' | 'فيديو' | 'زيارة منزلية'

export type Gender = 'ذكر' | 'أنثى'

export type BookingStatus = 'مؤكد' | 'ملغي'

export interface Review {
  id: string
  author: string
  rating: number
  date: string
  text: string
}

export interface DaySchedule {
  date: string
  dayName: string
  dayNumber: number
  monthName: string
  slots: string[]
}

export interface Doctor {
  id: string
  name: string
  title: string
  specialty: Specialty
  experience: number
  rating: number
  reviewsCount: number
  fee: number
  area: Area
  clinicId: string | null
  clinicName: string
  clinicAddress: string
  gender: Gender
  visitTypes: VisitType[]
  about: string
  education: string[]
  languages: string[]
  workingDays: number[]
  workingHours: string
  availability: DaySchedule[]
  reviews: Review[]
}

export interface Clinic {
  id: string
  name: string
  area: Area
  rating: number
  doctorsCount: number
  specialties: Specialty[]
  address: string
  description: string
}

export interface Booking {
  id: string
  code: string
  doctorId: string
  doctorName: string
  specialty: Specialty
  date: string
  time: string
  visitType: VisitType
  patientName: string
  phone: string
  age: number
  notes: string
  fee: number
  status: BookingStatus
  createdAt: string
}

export interface Filters {
  query: string
  specialty: string
  area: string
  clinic: string
  maxPrice: number
  minPrice: number
  ratingFourPlus: boolean
  gender: string
  availableToday: boolean
  visitType: string
  sort: 'rating' | 'priceLow' | 'nearest'
}
