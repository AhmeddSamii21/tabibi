import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { DoctorCard } from '../components/DoctorCard'
import { EmptyState } from '../components/EmptyState'
import {
  BuildingIcon,
  CloseIcon,
  SearchIcon,
  SlidersIcon,
  StarIcon,
} from '../components/Icons'
import { useApp } from '../context/AppContext'
import { AREAS, CLINICS, DOCTORS, GENDERS, SPECIALTIES, VISIT_TYPES } from '../data/doctors'
import { getClinicById } from '../data/doctors'
import {
  isAvailableToday,
  nearestAvailabilityScore,
} from '../lib/availability'
import { toArabicDigits } from '../lib/format'
import { normalizeArabic } from '../lib/search'

type SortOption = 'rating' | 'priceLow' | 'nearest'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'rating', label: 'الأعلى تقييمًا' },
  { value: 'priceLow', label: 'السعر: من الأقل للأعلى' },
  { value: 'nearest', label: 'أقرب موعد متاح' },
]

const PRICE_VALUES = Array.from({ length: 13 }, (_, index) => 200 + index * 50)

function readNumber(value: string | null, fallback: number): number {
  if (!value) return fallback
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export default function Doctors() {
  const [params, setParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const { bookings } = useApp()

  const query = params.get('q') ?? ''
  const specialty = params.get('specialty') ?? ''
  const area = params.get('area') ?? ''
  const clinic = params.get('clinic') ?? ''
  const minPrice = Math.min(800, Math.max(200, readNumber(params.get('minPrice'), 200)))
  const maxPrice = Math.min(800, Math.max(200, readNumber(params.get('maxPrice'), 800)))
  const ratingFourPlus = params.get('rating') === '4'
  const gender = params.get('gender') ?? ''
  const availableToday = params.get('today') === '1'
  const visitType = params.get('visit') ?? ''
  const sort = SORT_OPTIONS.some((option) => option.value === params.get('sort'))
    ? (params.get('sort') as SortOption)
    : 'rating'

  const selectedClinic = clinic ? getClinicById(clinic) : undefined

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  function updateMinPrice(value: string) {
    const next = new URLSearchParams(params)
    const numericValue = Number(value)
    if (numericValue <= 200) next.delete('minPrice')
    else next.set('minPrice', String(numericValue))
    if (numericValue > maxPrice) {
      if (numericValue >= 800) next.delete('maxPrice')
      else next.set('maxPrice', String(numericValue))
    }
    setParams(next, { replace: true })
  }

  function updateMaxPrice(value: string) {
    const next = new URLSearchParams(params)
    const numericValue = Number(value)
    if (numericValue >= 800) next.delete('maxPrice')
    else next.set('maxPrice', String(numericValue))
    if (numericValue < minPrice) {
      if (numericValue <= 200) next.delete('minPrice')
      else next.set('minPrice', String(numericValue))
    }
    setParams(next, { replace: true })
  }

  function clearFilters() {
    setParams(new URLSearchParams(), { replace: true })
    setShowFilters(false)
  }

  const results = useMemo(() => {
    const normalizedQuery = normalizeArabic(query)

    const filtered = DOCTORS.filter((doctor) => {
      if (
        normalizedQuery &&
        !normalizeArabic(
          `${doctor.name} ${doctor.title} ${doctor.specialty} ${doctor.clinicName} ${doctor.area}`,
        ).includes(normalizedQuery)
      ) {
        return false
      }
      if (specialty && doctor.specialty !== specialty) return false
      if (area && doctor.area !== area) return false
      if (clinic && doctor.clinicId !== clinic) return false
      if (doctor.fee < minPrice || doctor.fee > maxPrice) return false
      if (ratingFourPlus && doctor.rating < 4) return false
      if (gender && doctor.gender !== gender) return false
      if (availableToday && !isAvailableToday(doctor, bookings)) return false
      if (visitType && !doctor.visitTypes.some((type) => type === visitType)) return false
      return true
    })

    return filtered.sort((first, second) => {
      if (sort === 'priceLow') {
        return first.fee - second.fee || second.rating - first.rating
      }
      if (sort === 'nearest') {
        return (
          nearestAvailabilityScore(first, bookings) -
            nearestAvailabilityScore(second, bookings) ||
          second.rating - first.rating
        )
      }
      return second.rating - first.rating || second.reviewsCount - first.reviewsCount
    })
  }, [query, specialty, area, clinic, minPrice, maxPrice, ratingFourPlus, gender, availableToday, visitType, sort, bookings])

  const hasActiveFilters =
    Boolean(query || specialty || area || clinic || ratingFourPlus || gender || availableToday || visitType) ||
    minPrice > 200 ||
    maxPrice < 800 ||
    sort !== 'rating'

  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span>الأطباء</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">دليل الأطباء</span>
              <h1>ابحث عن طبيبك المناسب</h1>
              <p>
                {toArabicDigits(DOCTORS.length)} طبيبًا معتمدًا في {toArabicDigits(SPECIALTIES.length)} تخصصات
                و{toArabicDigits(AREAS.length)} مناطق. قارن الخبرة والتقييم والسعر قبل الحجز.
              </p>
            </div>
            <div className="page-hero-badge">
              <StarIcon size={22} />
              <div>
                <strong>تقييمات موثقة</strong>
                <span>من مرضى زاروا الأطباء فعلًا</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container doctors-layout">
        <aside className={`filters-panel ${showFilters ? 'open' : ''}`.trim()}>
          <div className="filters-header">
            <h2>
              <SlidersIcon size={19} />
              تصفية النتائج
            </h2>
            <button type="button" className="filters-close" onClick={() => setShowFilters(false)} aria-label="إغلاق التصفية">
              <CloseIcon size={20} />
            </button>
          </div>

          <div className="filter-group">
            <label className="filter-label" htmlFor="doctor-search">البحث</label>
            <div className="input-with-icon">
              <SearchIcon size={18} />
              <input
                id="doctor-search"
                type="search"
                value={query}
                onChange={(event) => updateParam('q', event.target.value)}
                placeholder="الاسم أو التخصص أو العيادة"
              />
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label" htmlFor="filter-specialty">التخصص</label>
            <select
              id="filter-specialty"
              value={specialty}
              onChange={(event) => updateParam('specialty', event.target.value)}
            >
              <option value="">كل التخصصات</option>
              {SPECIALTIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label" htmlFor="filter-area">المنطقة</label>
            <select
              id="filter-area"
              value={area}
              onChange={(event) => updateParam('area', event.target.value)}
            >
              <option value="">كل المناطق</option>
              {AREAS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label" htmlFor="filter-clinic">العيادة</label>
            <select
              id="filter-clinic"
              value={clinic}
              onChange={(event) => updateParam('clinic', event.target.value)}
            >
              <option value="">كل العيادات</option>
              {CLINICS.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-label">نطاق السعر</span>
            <div className="price-range">
              <select
                aria-label="أقل سعر"
                value={minPrice}
                onChange={(event) => updateMinPrice(event.target.value)}
              >
                {PRICE_VALUES.map((value) => (
                  <option key={value} value={value}>{toArabicDigits(value)} جنيهًا</option>
                ))}
              </select>
              <span>إلى</span>
              <select
                aria-label="أعلى سعر"
                value={maxPrice}
                onChange={(event) => updateMaxPrice(event.target.value)}
              >
                {PRICE_VALUES.map((value) => (
                  <option key={value} value={value}>{toArabicDigits(value)} جنيهًا</option>
                ))}
              </select>
            </div>
          </div>

          <div className="filter-group">
            <label className="checkbox-row" htmlFor="filter-rating">
              <input
                id="filter-rating"
                type="checkbox"
                checked={ratingFourPlus}
                onChange={(event) => updateParam('rating', event.target.checked ? '4' : '')}
              />
              <span>تقييم {toArabicDigits(4)} نجوم وأعلى</span>
            </label>
          </div>

          <div className="filter-group">
            <label className="filter-label" htmlFor="filter-gender">النوع</label>
            <select
              id="filter-gender"
              value={gender}
              onChange={(event) => updateParam('gender', event.target.value)}
            >
              <option value="">كل الأطباء</option>
              {GENDERS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label" htmlFor="filter-visit">نوع الزيارة</label>
            <select
              id="filter-visit"
              value={visitType}
              onChange={(event) => updateParam('visit', event.target.value)}
            >
              <option value="">كل الأنواع</option>
              {VISIT_TYPES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="checkbox-row" htmlFor="filter-today">
              <input
                id="filter-today"
                type="checkbox"
                checked={availableToday}
                onChange={(event) => updateParam('today', event.target.checked ? '1' : '')}
              />
              <span>متاح اليوم</span>
            </label>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-block clear-filters-btn"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            مسح كل عوامل التصفية
          </button>
        </aside>

        <div className="results-area">
          <div className="results-toolbar">
            <div>
              <span className="results-count">
                <strong>{toArabicDigits(results.length)}</strong> أطباء متاحون
              </span>
              {selectedClinic && (
                <span className="clinic-filter-pill">
                  <BuildingIcon size={15} />
                  {selectedClinic.name}
                  <button
                    type="button"
                    onClick={() => updateParam('clinic', '')}
                    aria-label="إزالة تصفية العيادة"
                  >
                    <CloseIcon size={14} />
                  </button>
                </span>
              )}
            </div>
            <div className="sort-control">
              <label htmlFor="sort-select">ترتيب حسب</label>
              <select
                id="sort-select"
                value={sort}
                onChange={(event) => updateParam('sort', event.target.value)}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-outline filters-toggle"
            onClick={() => setShowFilters(true)}
          >
            <SlidersIcon size={18} />
            عوامل التصفية
          </button>

          {results.length > 0 ? (
            <div className="doctor-grid">
              {results.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="لم نجد أطباء مطابقين"
              description="جرّب تغيير التخصص أو المنطقة أو نطاق السعر، أو امسح كل عوامل التصفية لعرض جميع الأطباء."
              actionLabel="مسح كل عوامل التصفية"
              onAction={clearFilters}
            />
          )}
        </div>
      </section>

      {showFilters && (
        <button
          type="button"
          className="filters-overlay"
          aria-label="إغلاق التصفية"
          onClick={() => setShowFilters(false)}
        />
      )}
    </main>
  )
}
