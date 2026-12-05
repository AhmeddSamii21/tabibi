import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Avatar, DoctorCard, RatingStars, VisitTypeIcon } from '../components/DoctorCard'
import {
  AwardIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  UsersIcon,
} from '../components/Icons'
import { useApp } from '../context/AppContext'
import { DOCTORS, getClinicById, getDoctorById } from '../data/doctors'
import { getNextAvailable, isSlotBooked } from '../lib/availability'
import {
  ARABIC_DAYS,
  formatCount,
  formatDateFull,
  formatRating,
  formatTime,
  toArabicDigits,
} from '../lib/format'

export default function DoctorDetail() {
  const { id } = useParams<{ id: string }>()
  const doctor = getDoctorById(id ?? '')
  const { bookings, isFavorite, toggleFavorite } = useApp()

  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const firstOpenDay = doctor?.availability.find((day) => day.slots.length > 0)
    return firstOpenDay?.date ?? ''
  })

  useEffect(() => {
    const firstOpenDay = doctor?.availability.find((day) => day.slots.length > 0)
    setSelectedDate(firstOpenDay?.date ?? '')
  }, [doctor?.id, doctor?.availability])

  if (!doctor) {
    return (
      <main className="page-main">
        <div className="container narrow-container">
          <div className="not-found-block">
            <span className="not-found-code">٤٠٤</span>
            <h1>لم نجد هذا الطبيب</h1>
            <p>ربما تغير الرابط أو لم يعد هذا الملف متاحًا. يمكنك تصفح جميع الأطباء المتاحين.</p>
            <Link to="/doctors" className="btn btn-primary">عرض جميع الأطباء</Link>
          </div>
        </div>
      </main>
    )
  }

  const favorite = isFavorite(doctor.id)
  const clinic = doctor.clinicId ? getClinicById(doctor.clinicId) : undefined
  const next = getNextAvailable(doctor, bookings)
  const selectedDay = doctor.availability.find((day) => day.date === selectedDate)
  const workingDaysText = doctor.workingDays
    .slice()
    .sort((first, second) => first - second)
    .map((day) => ARABIC_DAYS[day])
    .join('، ')

  const similarDoctors = DOCTORS.filter(
    (item) =>
      item.id !== doctor.id &&
      (item.specialty === doctor.specialty || item.area === doctor.area),
  ).slice(0, 3)

  const fallbackSimilar = similarDoctors.length
    ? similarDoctors
    : DOCTORS.filter((item) => item.id !== doctor.id).slice(0, 3)

  return (
    <main className="page-main">
      <section className="doctor-profile-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <Link to="/doctors">الأطباء</Link>
            <span aria-hidden="true">/</span>
            <span>{doctor.name}</span>
          </nav>

          <div className="profile-grid">
            <div className="profile-main">
              <div className="profile-identity">
                <Avatar name={doctor.name} seed={doctor.id} size={112} />
                <div className="profile-info">
                  <div className="profile-chips">
                    <span className="specialty-chip">{doctor.specialty}</span>
                    <span className="verified-chip">
                      <CheckCircleIcon size={15} />
                      ملف موثق
                    </span>
                  </div>
                  <h1>{doctor.name}</h1>
                  <p className="profile-title">{doctor.title}</p>
                  <div className="profile-rating-row">
                    <RatingStars rating={doctor.rating} reviews={doctor.reviewsCount} />
                    <span className="profile-area">
                      <MapPinIcon size={16} />
                      {doctor.area}
                    </span>
                  </div>
                </div>
              </div>

              <div className="profile-stats">
                <div>
                  <span className="profile-stat-icon"><AwardIcon size={22} /></span>
                  <strong>{toArabicDigits(doctor.experience)} سنة</strong>
                  <span>سنوات الخبرة</span>
                </div>
                <div>
                  <span className="profile-stat-icon"><UsersIcon size={22} /></span>
                  <strong>{formatCount(doctor.reviewsCount)}</strong>
                  <span>تقييم من المرضى</span>
                </div>
                <div>
                  <span className="profile-stat-icon"><StarIcon size={20} /></span>
                  <strong>{formatRating(doctor.rating)}</strong>
                  <span>متوسط التقييم</span>
                </div>
                <div>
                  <span className="profile-stat-icon"><CalendarIcon size={21} /></span>
                  <strong>{toArabicDigits(doctor.fee)} جنيهًا</strong>
                  <span>سعر الكشف</span>
                </div>
              </div>
            </div>

            <aside className="profile-booking-card">
              <div className="booking-card-head">
                <div>
                  <span className="booking-card-label">سعر الكشف</span>
                  <strong>{toArabicDigits(doctor.fee)} <small>جنيهًا</small></strong>
                </div>
                <button
                  type="button"
                  className={`favorite-btn large ${favorite ? 'is-favorite' : ''}`.trim()}
                  onClick={() => toggleFavorite(doctor.id)}
                  aria-label={favorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                  aria-pressed={favorite}
                >
                  <HeartIcon size={22} filled={favorite} />
                </button>
              </div>
              <div className="booking-card-next">
                <ClockIcon size={18} />
                <span>
                  أقرب موعد متاح
                  <strong>{next ? `${formatDateFull(next.date)} — ${formatTime(next.time)}` : 'لا توجد مواعيد حالية'}</strong>
                </span>
              </div>
              <div className="booking-card-visits">
                {doctor.visitTypes.map((type) => (
                  <span key={type} className="visit-type-chip">
                    <VisitTypeIcon type={type} size={15} />
                    {type}
                  </span>
                ))}
              </div>
              <Link
                to={`/book/${doctor.id}${next ? `?date=${next.date}&time=${encodeURIComponent(next.time)}` : ''}`}
                className="btn btn-primary btn-block"
              >
                احجز موعدًا الآن
              </Link>
              <p className="booking-card-note">
                الحجز مجاني، والدفع يتم في العيادة. يمكنك تغيير الموعد أو إلغاءه لاحقًا.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="container profile-body">
        <div className="profile-content">
          <article className="content-card">
            <h2>نبذة عن الطبيب</h2>
            <p className="about-text">{doctor.about}</p>

            <div className="profile-info-grid">
              <div>
                <h3>المؤهلات العلمية</h3>
                <ul className="education-list">
                  {doctor.education.map((item) => (
                    <li key={item}>
                      <AwardIcon size={17} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>اللغات</h3>
                <div className="chip-list">
                  {doctor.languages.map((language) => (
                    <span key={language} className="info-chip">{language}</span>
                  ))}
                </div>
                <h3 className="inline-heading">مواعيد العمل</h3>
                <p className="working-hours">
                  <ClockIcon size={17} />
                  {workingDaysText}
                  <span>{doctor.workingHours}</span>
                </p>
              </div>
            </div>
          </article>

          <article className="content-card">
            <div className="content-card-head">
              <div>
                <h2>مواعيد الأسبوع</h2>
                <p>اختر اليوم ثم الوقت المناسب لك. المواعيد المحجوزة لا تظهر كمتاحة.</p>
              </div>
              <span className="schedule-legend">
                <span><i className="legend-dot available" /> متاح</span>
                <span><i className="legend-dot booked" /> محجوز</span>
              </span>
            </div>

            <div className="week-calendar" role="tablist" aria-label="أيام الأسبوع">
              {doctor.availability.map((day) => {
                const freeCount = day.slots.filter(
                  (time) => !isSlotBooked(bookings, doctor.id, day.date, time),
                ).length
                const isClosed = day.slots.length === 0
                return (
                  <button
                    key={day.date}
                    type="button"
                    role="tab"
                    aria-selected={selectedDate === day.date}
                    className={`calendar-day ${selectedDate === day.date ? 'selected' : ''} ${isClosed ? 'closed' : ''}`.trim()}
                    onClick={() => setSelectedDate(day.date)}
                    disabled={isClosed}
                  >
                    <span>{day.dayName}</span>
                    <strong>{toArabicDigits(day.dayNumber)}</strong>
                    <small>{day.monthName}</small>
                    <em>{isClosed ? 'مغلق' : `${toArabicDigits(freeCount)} متاح`}</em>
                  </button>
                )
              })}
            </div>

            <div className="time-slots-area">
              {selectedDay && selectedDay.slots.length > 0 ? (
                <>
                  <h3>
                    <CalendarIcon size={18} />
                    {formatDateFull(selectedDay.date)}
                  </h3>
                  <div className="time-slots-grid">
                    {selectedDay.slots.map((time) => {
                      const booked = isSlotBooked(bookings, doctor.id, selectedDay.date, time)
                      if (booked) {
                        return (
                          <button
                            key={time}
                            type="button"
                            className="time-slot booked"
                            disabled
                            aria-label={`${formatTime(time)} محجوز`}
                          >
                            {formatTime(time)}
                            <small>محجوز</small>
                          </button>
                        )
                      }
                      return (
                        <Link
                          key={time}
                          to={`/book/${doctor.id}?date=${selectedDay.date}&time=${encodeURIComponent(time)}`}
                          className="time-slot"
                        >
                          {formatTime(time)}
                          <small>متاح</small>
                        </Link>
                      )
                    })}
                  </div>
                </>
              ) : (
                <div className="closed-day-message">
                  <ClockIcon size={22} />
                  <div>
                    <strong>العيادة مغلقة في هذا اليوم</strong>
                    <span>اختر يومًا آخر من التقويم لعرض المواعيد المتاحة.</span>
                  </div>
                </div>
              )}
            </div>
          </article>

          <article className="content-card">
            <div className="content-card-head">
              <div>
                <h2>تقييمات المرضى</h2>
                <p>آراء من مرضى حجزوا وزاروا هذا الطبيب.</p>
              </div>
              <RatingStars rating={doctor.rating} reviews={doctor.reviewsCount} />
            </div>
            <div className="reviews-list">
              {doctor.reviews.map((review) => (
                <div className="review-item" key={review.id}>
                  <Avatar name={review.author} seed={review.id} size={46} />
                  <div className="review-body">
                    <div className="review-head">
                      <strong>{review.author}</strong>
                      <span>{review.date}</span>
                    </div>
                    <RatingStars rating={review.rating} />
                    <p>{review.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <aside className="profile-sidebar">
          <div className="content-card clinic-card">
            <h2>
              <BuildingIcon size={20} />
              {doctor.clinicName}
            </h2>
            <div className="clinic-info-line">
              <MapPinIcon size={17} />
              <span>{doctor.clinicAddress}</span>
            </div>
            <div className="clinic-info-line">
              <PhoneIcon size={17} />
              <a href="tel:19999">{toArabicDigits('19999')}</a>
            </div>
            <div className="clinic-info-line">
              <ClockIcon size={17} />
              <span>{doctor.workingHours}</span>
            </div>
            {clinic && (
              <Link to={`/doctors?clinic=${clinic.id}`} className="text-link clinic-doctors-link">
                أطباء العيادة
                <ChevronLeftIcon size={16} />
              </Link>
            )}
          </div>

          <div className="content-card quick-help-card">
            <h2>هل تحتاج مساعدة؟</h2>
            <p>فريق خدمة العملاء متاح لمساعدتك في اختيار الطبيب المناسب أو تعديل حجزك.</p>
            <a href="tel:19999" className="btn btn-outline btn-block">
              <PhoneIcon size={18} />
              اتصل بـ {toArabicDigits('19999')}
            </a>
          </div>
        </aside>
      </section>

      {fallbackSimilar.length > 0 && (
        <section className="section similar-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">قد يناسبك أيضًا</span>
                <h2>أطباء مشابهون</h2>
              </div>
              <Link to={`/doctors?specialty=${encodeURIComponent(doctor.specialty)}`} className="text-link">
                كل أطباء {doctor.specialty}
                <span aria-hidden="true">←</span>
              </Link>
            </div>
            <div className="doctor-grid">
              {fallbackSimilar.map((item) => (
                <DoctorCard key={item.id} doctor={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
