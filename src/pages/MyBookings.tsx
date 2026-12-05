import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, VisitTypeIcon } from '../components/DoctorCard'
import { EmptyState } from '../components/EmptyState'
import {
  AlertIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  InfoIcon,
  MapPinIcon,
  PhoneIcon,
  RefreshIcon,
  TrashIcon,
  UserIcon,
} from '../components/Icons'
import { useApp } from '../context/AppContext'
import { getDoctorById } from '../data/doctors'
import { formatDateFull, formatTime, toArabicDigits } from '../lib/format'
import type { Booking } from '../types'

export default function MyBookings() {
  const { bookings, cancelBooking } = useApp()
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null)
  const [notice, setNotice] = useState('')

  const sortedBookings = useMemo(
    () =>
      [...bookings].sort((first, second) => {
        if (first.status !== second.status) return first.status === 'مؤكد' ? -1 : 1
        return `${first.date}T${first.time}`.localeCompare(`${second.date}T${second.time}`)
      }),
    [bookings],
  )

  const confirmedCount = bookings.filter((booking) => booking.status === 'مؤكد').length
  const cancelledCount = bookings.filter((booking) => booking.status === 'ملغي').length

  useEffect(() => {
    if (!cancelTarget) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCancelTarget(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cancelTarget])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 4500)
    return () => window.clearTimeout(timer)
  }, [notice])

  function confirmCancel() {
    if (!cancelTarget) return
    cancelBooking(cancelTarget.id)
    setCancelTarget(null)
    setNotice('تم إلغاء الحجز بنجاح، وأصبح الموعد متاحًا لمرضى آخرين.')
  }

  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span>حجوزاتي</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">إدارة المواعيد</span>
              <h1>حجوزاتي</h1>
              <p>
                راجع كل حجوزاتك، وبدّل الموعد أو ألغِ الحجز في أي وقت. الحجوزات
                محفوظة على جهازك في هذه النسخة التجريبية.
              </p>
            </div>
            <div className="booking-summary-stats">
              <div>
                <strong>{toArabicDigits(confirmedCount)}</strong>
                <span>حجز مؤكد</span>
              </div>
              <div>
                <strong>{toArabicDigits(cancelledCount)}</strong>
                <span>حجز ملغي</span>
              </div>
              <div>
                <strong>{toArabicDigits(bookings.length)}</strong>
                <span>إجمالي الحجوزات</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container my-bookings-section">
        {notice && (
          <div className="notice-banner" role="status">
            <CheckCircleIcon size={21} />
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice('')} aria-label="إغلاق التنبيه">×</button>
          </div>
        )}

        {sortedBookings.length === 0 ? (
          <EmptyState
            title="لم نجد أي حجوزات بعد"
            description="عند حجز موعد مع أي طبيب سيظهر هنا مع رقم الحجز والتفاصيل، ويمكنك إدارته بسهولة."
            actionLabel="ابحث عن طبيب واحجز الآن"
            actionTo="/doctors"
            icon={<CalendarIcon size={30} />}
          />
        ) : (
          <>
            <div className="bookings-list">
              {sortedBookings.map((booking) => {
                const doctor = getDoctorById(booking.doctorId)
                const cancelled = booking.status === 'ملغي'
                return (
                  <article className={`booking-item ${cancelled ? 'cancelled' : ''}`.trim()} key={booking.id}>
                    <div className="booking-item-header">
                      <div className="booking-item-doctor">
                        <Avatar
                          name={doctor?.name ?? booking.doctorName}
                          seed={booking.doctorId}
                          size={64}
                        />
                        <div>
                          <span className="specialty-chip">{booking.specialty}</span>
                          <h2>
                            <Link to={`/doctors/${booking.doctorId}`}>{doctor?.name ?? booking.doctorName}</Link>
                          </h2>
                          <p>{doctor?.title ?? 'طبيب'}</p>
                        </div>
                      </div>
                      <span className={`status-pill ${cancelled ? 'cancelled' : 'confirmed'}`}>
                        {cancelled ? 'ملغي' : 'مؤكد'}
                      </span>
                    </div>

                    <div className="booking-item-details">
                      <div>
                        <CalendarIcon size={18} />
                        <span>التاريخ</span>
                        <strong>{formatDateFull(booking.date)}</strong>
                      </div>
                      <div>
                        <ClockIcon size={18} />
                        <span>الوقت</span>
                        <strong>{formatTime(booking.time)}</strong>
                      </div>
                      <div>
                        <VisitTypeIcon type={booking.visitType} size={18} />
                        <span>نوع الزيارة</span>
                        <strong>{booking.visitType}</strong>
                      </div>
                      <div>
                        <UserIcon size={18} />
                        <span>المريض</span>
                        <strong>{booking.patientName}</strong>
                      </div>
                      <div>
                        <PhoneIcon size={18} />
                        <span>الهاتف</span>
                        <strong className="ltr-value">{toArabicDigits(booking.phone)}</strong>
                      </div>
                      <div>
                        <CheckCircleIcon size={18} />
                        <span>سعر الكشف</span>
                        <strong>{toArabicDigits(booking.fee)} جنيهًا</strong>
                      </div>
                    </div>

                    <div className="booking-item-footer">
                      <div className="booking-item-meta">
                        <MapPinIcon size={17} />
                        <span>{doctor?.clinicAddress ?? 'العنوان غير متاح'}</span>
                        <span className="booking-code">
                          رقم الحجز: <strong>{toArabicDigits(booking.code)}</strong>
                        </span>
                      </div>
                      <div className="booking-item-actions">
                        {cancelled ? (
                          <Link to={`/book/${booking.doctorId}`} className="btn btn-outline btn-sm">
                            <CalendarIcon size={16} />
                            احجز موعدًا جديدًا
                          </Link>
                        ) : (
                          <>
                            <Link
                              to={`/book/${booking.doctorId}?reschedule=${booking.id}`}
                              className="btn btn-outline btn-sm"
                            >
                              <RefreshIcon size={16} />
                              تغيير الموعد
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger-outline btn-sm"
                              onClick={() => setCancelTarget(booking)}
                            >
                              <TrashIcon size={16} />
                              إلغاء الحجز
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="bookings-footer-note">
              <InfoIcon size={18} />
              <p>
                هل تريد حجز موعد آخر؟ <Link to="/doctors">تصفح جميع الأطباء</Link> أو{' '}
                <Link to="/favorites">اختر من أطبائك المفضلين</Link>.
              </p>
            </div>
          </>
        )}
      </section>

      {cancelTarget && (
        <div className="modal-backdrop" role="presentation" onClick={() => setCancelTarget(null)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="modal-icon">
              <AlertIcon size={28} />
            </span>
            <h2 id="cancel-title">هل تريد إلغاء هذا الحجز؟</h2>
            <p>
              سيتم إلغاء موعدك مع {getDoctorById(cancelTarget.doctorId)?.name ?? cancelTarget.doctorName}
              {' '}يوم {formatDateFull(cancelTarget.date)} الساعة {formatTime(cancelTarget.time)}.
              يمكنك الحجز مرة أخرى في أي وقت إذا تغيرت ظروفك.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setCancelTarget(null)}>
                تراجع
              </button>
              <button type="button" className="btn btn-danger" onClick={confirmCancel}>
                تأكيد الإلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
