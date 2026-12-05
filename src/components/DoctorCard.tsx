import { Link } from 'react-router-dom'
import type { Doctor } from '../types'
import { useApp } from '../context/AppContext'
import { getNextAvailable } from '../lib/availability'
import { formatCount, formatRating, formatRelativeSlot, toArabicDigits } from '../lib/format'
import {
  HeartIcon,
  MapPinIcon,
  StarIcon,
  VideoIcon,
  HomeVisitIcon,
  CalendarIcon,
  ClockIcon,
} from './Icons'

const AVATAR_COLORS = [
  ['#0f766e', '#115e59'],
  ['#0369a1', '#075985'],
  ['#7c3aed', '#5b21b6'],
  ['#be185d', '#9d174d'],
  ['#b45309', '#92400e'],
  ['#15803d', '#166534'],
  ['#0e7490', '#155e75'],
  ['#4338ca', '#3730a3'],
]

export function getInitials(name: string): string {
  const clean = name.replace(/^د\.\s*/, '').trim()
  const words = clean.split(/\s+/).filter(Boolean)
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join(' ')
}

export function avatarColors(seed: string): [string, string] {
  const index = seed.split('').reduce((total, char) => total + char.charCodeAt(0), 0)
  return AVATAR_COLORS[index % AVATAR_COLORS.length] as [string, string]
}

export function Avatar({
  name,
  seed,
  size = 64,
  className = '',
}: {
  name: string
  seed: string
  size?: number
  className?: string
}) {
  const [start, end] = avatarColors(seed)
  return (
    <span
      className={`avatar ${className}`.trim()}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(13, size * 0.34),
        background: `linear-gradient(135deg, ${start}, ${end})`,
      }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  )
}

export function RatingStars({
  rating,
  reviews,
  className = '',
}: {
  rating: number
  reviews?: number
  className?: string
}) {
  return (
    <span className={`rating-stars ${className}`.trim()} aria-label={`التقييم ${formatRating(rating)} من ٥`}>
      <span className="rating-star-icon">
        <StarIcon size={15} />
      </span>
      <strong>{formatRating(rating)}</strong>
      {typeof reviews === 'number' && (
        <span className="rating-reviews">({formatCount(reviews)} تقييم)</span>
      )}
    </span>
  )
}

export function VisitTypeIcon({ type, size = 16 }: { type: string; size?: number }) {
  if (type === 'فيديو') return <VideoIcon size={size} />
  if (type === 'زيارة منزلية') return <HomeVisitIcon size={size} />
  return <CalendarIcon size={size} />
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const { isFavorite, toggleFavorite, bookings } = useApp()
  const favorite = isFavorite(doctor.id)
  const next = getNextAvailable(doctor, bookings)

  return (
    <article className="doctor-card">
      <div className="doctor-card-head">
        <Link to={`/doctors/${doctor.id}`} className="doctor-card-avatar-link" aria-label={`ملف ${doctor.name}`}>
          <Avatar name={doctor.name} seed={doctor.id} size={72} />
        </Link>
        <div className="doctor-card-identity">
          <span className="specialty-chip">{doctor.specialty}</span>
          <h3>
            <Link to={`/doctors/${doctor.id}`}>{doctor.name}</Link>
          </h3>
          <p className="doctor-title">{doctor.title}</p>
          <RatingStars rating={doctor.rating} reviews={doctor.reviewsCount} />
        </div>
        <button
          type="button"
          className={`favorite-btn ${favorite ? 'is-favorite' : ''}`.trim()}
          onClick={() => toggleFavorite(doctor.id)}
          aria-label={favorite ? `إزالة ${doctor.name} من المفضلة` : `إضافة ${doctor.name} إلى المفضلة`}
          aria-pressed={favorite}
        >
          <HeartIcon size={19} filled={favorite} />
        </button>
      </div>

      <div className="doctor-card-meta">
        <span>
          <MapPinIcon size={16} />
          {doctor.area} · {doctor.clinicName}
        </span>
        <span>
          <ClockIcon size={16} />
          خبرة {toArabicDigits(doctor.experience)} سنة
        </span>
      </div>

      <div className="doctor-visit-types">
        {doctor.visitTypes.map((type) => (
          <span key={type} className="visit-type-chip">
            <VisitTypeIcon type={type} size={14} />
            {type}
          </span>
        ))}
      </div>

      <div className="doctor-card-next">
        <span className="next-label">أقرب موعد متاح</span>
        <strong>{next ? formatRelativeSlot(next.date, next.time) : 'لا توجد مواعيد قريبة'}</strong>
      </div>

      <div className="doctor-card-footer">
        <div className="doctor-fee">
          <strong>{toArabicDigits(doctor.fee)}</strong>
          <span>جنيهًا</span>
          <small>سعر الكشف</small>
        </div>
        <Link to={`/book/${doctor.id}`} className="btn btn-primary btn-sm">
          احجز الآن
        </Link>
      </div>
    </article>
  )
}
