import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Avatar, RatingStars, VisitTypeIcon } from '../components/DoctorCard'
import {
  AlertIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ClockIcon,
  InfoIcon,
  MapPinIcon,
  PhoneIcon,
  RefreshIcon,
  ShieldIcon,
  UserIcon,
} from '../components/Icons'
import { useApp } from '../context/AppContext'
import { getDoctorById } from '../data/doctors'
import { getFreeSlotsForDay } from '../lib/availability'
import {
  formatDateFull,
  formatTime,
  toArabicDigits,
} from '../lib/format'
import type { Booking, VisitType } from '../types'

interface FormErrors {
  name?: string
  phone?: string
  age?: string
}

const PHONE_PATTERN = /^01[0125][0-9]{8}$/

function normalizePhone(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[^0-9]/g, '')
    .slice(0, 11)
}

export default function BookingPage() {
  const { id } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const { bookings, addBooking, rescheduleBooking } = useApp()
  const doctor = getDoctorById(id ?? '')

  const rescheduleId = searchParams.get('reschedule') ?? ''
  const existingBooking = bookings.find(
    (booking) =>
      booking.id === rescheduleId &&
      booking.doctorId === doctor?.id &&
      booking.status === 'مؤكد',
  )

  const requestedDate = searchParams.get('date') ?? ''
  const requestedTime = searchParams.get('time') ?? ''

  function findInitialDate(): string {
    if (!doctor) return ''
    const freeOnRequested = doctor.availability.find(
      (day) =>
        day.date === requestedDate &&
        getFreeSlotsForDay(doctor, day.date, bookings, existingBooking?.id).length > 0,
    )
    if (freeOnRequested) return freeOnRequested.date
    if (existingBooking) {
      const existingDay = doctor.availability.find((day) => day.date === existingBooking.date)
      if (
        existingDay &&
        getFreeSlotsForDay(doctor, existingDay.date, bookings, existingBooking.id).length > 0
      ) {
        return existingDay.date
      }
    }
    const firstFree = doctor.availability.find(
      (day) => getFreeSlotsForDay(doctor, day.date, bookings, existingBooking?.id).length > 0,
    )
    return firstFree?.date ?? ''
  }

  const initialDate = findInitialDate()

  const [step, setStep] = useState<'schedule' | 'details' | 'done'>('schedule')
  const [selectedDate, setSelectedDate] = useState(initialDate)
  const [selectedTime, setSelectedTime] = useState(() => {
    if (!doctor) return ''
    const day = doctor.availability.find((item) => item.date === initialDate)
    if (!day) return ''
    const freeSlots = getFreeSlotsForDay(doctor, initialDate, bookings, existingBooking?.id)
    if (requestedDate === initialDate && requestedTime && freeSlots.includes(requestedTime)) {
      return requestedTime
    }
    if (existingBooking?.date === initialDate && freeSlots.includes(existingBooking.time)) {
      return existingBooking.time
    }
    return ''
  })
  const [visitType, setVisitType] = useState<VisitType>(
    existingBooking?.visitType ?? doctor?.visitTypes[0] ?? 'عيادة',
  )
  const [patientName, setPatientName] = useState(existingBooking?.patientName ?? '')
  const [phone, setPhone] = useState(existingBooking?.phone ?? '')
  const [age, setAge] = useState(existingBooking?.age ? String(existingBooking.age) : '')
  const [notes, setNotes] = useState(existingBooking?.notes ?? '')
  const [errors, setErrors] = useState<FormErrors>({})
  const [scheduleError, setScheduleError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null)

  useEffect(() => {
    if (!doctor) return
    const requestedFree = doctor.availability.find(
      (day) =>
        day.date === requestedDate &&
        getFreeSlotsForDay(doctor, day.date, bookings, existingBooking?.id).length > 0,
    )
    const fallback = doctor.availability.find(
      (day) => getFreeSlotsForDay(doctor, day.date, bookings, existingBooking?.id).length > 0,
    )
    const nextDate = existingBooking?.date ?? requestedFree?.date ?? fallback?.date ?? ''
    const nextFreeSlots = nextDate
      ? getFreeSlotsForDay(doctor, nextDate, bookings, existingBooking?.id)
      : []
    const nextTime =
      existingBooking?.time ??
      (requestedDate === nextDate && requestedTime && nextFreeSlots.includes(requestedTime)
        ? requestedTime
        : '')
    setSelectedDate(nextDate)
    setSelectedTime(nextTime)
    setStep('schedule')
    setCompletedBooking(null)
    // إعادة ضبط الحالة عند الانتقال إلى حجز أو طبيب آخر.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctor?.id, existingBooking?.id])

  if (!doctor) {
    return (
      <main className="page-main">
        <div className="container narrow-container">
          <div className="not-found-block">
            <span className="not-found-code">٤٠٤</span>
            <h1>لم نجد هذا الطبيب</h1>
            <p>لا يمكن بدء الحجز لأن ملف الطبيب غير موجود. تصفح دليل الأطباء واختر طبيبًا آخر.</p>
            <Link to="/doctors" className="btn btn-primary">عرض جميع الأطباء</Link>
          </div>
        </div>
      </main>
    )
  }

  const selectedDay = doctor.availability.find((day) => day.date === selectedDate)
  const pageTitle = existingBooking ? 'غيّر موعد حجزك' : 'احجز موعدك بسهولة'

  function selectDate(date: string) {
    setSelectedDate(date)
    setScheduleError('')
    if (selectedTime) {
      const slots = getFreeSlotsForDay(doctor!, date, bookings, existingBooking?.id)
      if (!slots.includes(selectedTime)) setSelectedTime('')
    }
  }

  function selectTime(time: string) {
    setSelectedTime(time)
    setScheduleError('')
  }

  function goToDetails() {
    if (!selectedTime) {
      setScheduleError('اختر وقتًا متاحًا قبل المتابعة إلى بيانات المريض.')
      return
    }
    setScheduleError('')
    setStep('details')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function validate(): boolean {
    const nextErrors: FormErrors = {}
    const trimmedName = patientName.trim()
    if (trimmedName.length < 5) {
      nextErrors.name = 'يرجى إدخال الاسم الكامل، خمسة أحرف على الأقل.'
    }
    if (!PHONE_PATTERN.test(phone)) {
      nextErrors.phone = 'أدخل رقم هاتف مصري صحيح يبدأ بـ ٠١ ويتكون من ١١ رقمًا.'
    }
    const numericAge = Number(age)
    if (!age || !Number.isInteger(numericAge) || numericAge < 1 || numericAge > 120) {
      nextErrors.age = 'أدخل سنًا صحيحًا بين ١ و١٢٠ عامًا.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')
    if (!selectedTime) {
      setStep('schedule')
      setScheduleError('الموعد المختار لم يعد متاحًا، اختر موعدًا آخر.')
      return
    }
    if (!validate()) return

    const details = {
      date: selectedDate,
      time: selectedTime,
      visitType,
      patientName: patientName.trim(),
      phone,
      age: Number(age),
      notes: notes.trim(),
    }

    if (existingBooking) {
      const updated = rescheduleBooking(existingBooking.id, details)
      if (!updated) {
        setSubmitError('هذا الموعد لم يعد متاحًا. يرجى اختيار وقت آخر.')
        return
      }
      setCompletedBooking({ ...existingBooking, ...details, status: 'مؤكد' })
      setStep('done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const created = addBooking({
      ...details,
      doctorId: doctor!.id,
      doctorName: doctor!.name,
      specialty: doctor!.specialty,
      fee: doctor!.fee,
    })
    if (!created) {
      setSubmitError('هذا الموعد حُجز للتو. يرجى اختيار وقت آخر.')
      return
    }
    setCompletedBooking(created)
    setStep('done')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="page-main">
      <section className="page-hero booking-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/doctors/${doctor.id}`}>{doctor.name}</Link>
            <span aria-hidden="true">/</span>
            <span>{existingBooking ? 'تغيير الموعد' : 'الحجز'}</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">{existingBooking ? 'تعديل الحجز' : 'حجز موعد جديد'}</span>
              <h1>{pageTitle}</h1>
              <p>
                {existingBooking
                  ? 'اختر موعدًا جديدًا لنفس الطبيب، وستبقى بيانات المريض كما هي ويمكنك تعديلها.'
                  : 'اختر الزيارة والموعد المناسب، ثم أدخل بيانات المريض لتأكيد الحجز فورًا.'}
              </p>
            </div>
            <div className="page-hero-badge">
              <ShieldIcon size={22} />
              <div>
                <strong>حجز مجاني وآمن</strong>
                <span>الدفع يتم في العيادة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container booking-layout">
        <div className="booking-main">
          <div className="booking-steps" aria-label="خطوات الحجز">
            <div className={`booking-step ${step === 'schedule' ? 'active' : ''} ${step !== 'schedule' ? 'completed' : ''}`.trim()}>
              <span>{step !== 'schedule' ? <CheckCircleIcon size={18} /> : toArabicDigits(1)}</span>
              <strong>اختيار الموعد</strong>
            </div>
            <div className={`booking-step ${step === 'details' ? 'active' : ''} ${step === 'done' ? 'completed' : ''}`.trim()}>
              <span>{step === 'done' ? <CheckCircleIcon size={18} /> : toArabicDigits(2)}</span>
              <strong>بيانات المريض</strong>
            </div>
            <div className={`booking-step ${step === 'done' ? 'active' : ''}`.trim()}>
              <span>{toArabicDigits(3)}</span>
              <strong>تأكيد الحجز</strong>
            </div>
          </div>

          {existingBooking && step !== 'done' && (
            <div className="reschedule-banner">
              <RefreshIcon size={20} />
              <div>
                <strong>أنت تعدّل حجزًا موجودًا</strong>
                <span>رقم الحجز الحالي: {toArabicDigits(existingBooking.code)}. سيتم استبدال الموعد القديم بالموعد الجديد.</span>
              </div>
            </div>
          )}

          {step === 'schedule' && (
            <div className="booking-card">
              <div className="booking-section">
                <div className="booking-section-head">
                  <h2>نوع الزيارة</h2>
                  <span className="step-hint">الخطوة الأولى</span>
                </div>
                <div className="visit-type-options">
                  {doctor.visitTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`visit-option ${visitType === type ? 'selected' : ''}`.trim()}
                      onClick={() => setVisitType(type)}
                      aria-pressed={visitType === type}
                    >
                      <span className="visit-option-icon">
                        <VisitTypeIcon type={type} size={23} />
                      </span>
                      <strong>{type}</strong>
                      <small>
                        {type === 'عيادة' && 'زيارة مباشرة في العيادة'}
                        {type === 'فيديو' && 'استشارة عبر مكالمة فيديو'}
                        {type === 'زيارة منزلية' && 'الطبيب يزورك في المنزل'}
                      </small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-section">
                <div className="booking-section-head">
                  <h2>اليوم المناسب</h2>
                  <span className="step-hint">خلال الأيام السبعة القادمة</span>
                </div>
                <div className="booking-days">
                  {doctor.availability.map((day) => {
                    const dayFree = getFreeSlotsForDay(doctor, day.date, bookings, existingBooking?.id)
                    const isClosed = day.slots.length === 0
                    const isFull = !isClosed && dayFree.length === 0
                    return (
                      <button
                        key={day.date}
                        type="button"
                        className={`booking-day ${selectedDate === day.date ? 'selected' : ''} ${isClosed || isFull ? 'disabled' : ''}`.trim()}
                        onClick={() => selectDate(day.date)}
                        disabled={isClosed || isFull}
                      >
                        <span>{day.dayName}</span>
                        <strong>{toArabicDigits(day.dayNumber)}</strong>
                        <small>{day.monthName}</small>
                        <em>
                          {isClosed ? 'مغلق' : isFull ? 'مكتمل' : `${toArabicDigits(dayFree.length)} متاح`}
                        </em>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="booking-section">
                <div className="booking-section-head">
                  <h2>الوقت المناسب</h2>
                  {selectedDay && <span className="step-hint">{formatDateFull(selectedDay.date)}</span>}
                </div>
                {selectedDay && selectedDay.slots.length > 0 ? (
                  <div className="booking-times">
                    {selectedDay.slots.map((time) => {
                      const isBooked = !getFreeSlotsForDay(doctor, selectedDay.date, bookings, existingBooking?.id).includes(time)
                      return (
                        <button
                          key={time}
                          type="button"
                          className={`booking-time ${selectedTime === time ? 'selected' : ''} ${isBooked ? 'booked' : ''}`.trim()}
                          onClick={() => selectTime(time)}
                          disabled={isBooked}
                        >
                          {formatTime(time)}
                          <small>{isBooked ? 'محجوز' : 'متاح'}</small>
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <div className="closed-day-message">
                    <ClockIcon size={22} />
                    <div>
                      <strong>لا توجد مواعيد متاحة في هذا اليوم</strong>
                      <span>اختر يومًا آخر من الأيام المعروضة.</span>
                    </div>
                  </div>
                )}
                {scheduleError && (
                  <p className="form-error form-error-block">
                    <AlertIcon size={16} />
                    {scheduleError}
                  </p>
                )}
              </div>

              <div className="booking-actions">
                <Link to={`/doctors/${doctor.id}`} className="btn btn-outline">
                  <ChevronLeftIcon size={17} />
                  العودة لملف الطبيب
                </Link>
                <button type="button" className="btn btn-primary" onClick={goToDetails}>
                  متابعة إلى بيانات المريض
                </button>
              </div>
            </div>
          )}

          {step === 'details' && (
            <div className="booking-card">
              <div className="booking-section">
                <div className="booking-section-head">
                  <h2>بيانات المريض</h2>
                  <span className="step-hint">الخطوة الثانية</span>
                </div>
                <div className="selected-appointment-strip">
                  <span>
                    <CalendarIcon size={17} />
                    {formatDateFull(selectedDate)}
                  </span>
                  <span>
                    <ClockIcon size={17} />
                    {formatTime(selectedTime)}
                  </span>
                  <span>
                    <VisitTypeIcon type={visitType} size={16} />
                    {visitType}
                  </span>
                </div>

                <form className="patient-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-field">
                    <label htmlFor="patient-name">
                      <UserIcon size={16} />
                      الاسم الكامل
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={patientName}
                      onChange={(event) => {
                        setPatientName(event.target.value)
                        if (errors.name) setErrors((current) => ({ ...current, name: undefined }))
                      }}
                      placeholder="اكتب اسم المريض الثلاثي"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <span className="form-error" id="name-error"><AlertIcon size={15} />{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="patient-phone">
                      <PhoneIcon size={16} />
                      رقم الهاتف
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(event) => {
                        setPhone(normalizePhone(event.target.value))
                        if (errors.phone) setErrors((current) => ({ ...current, phone: undefined }))
                      }}
                      placeholder="٠١٠١٢٣٤٥٦٧٨"
                      className="phone-input"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                    />
                    {errors.phone ? (
                      <span className="form-error" id="phone-error"><AlertIcon size={15} />{errors.phone}</span>
                    ) : (
                      <span className="form-hint" id="phone-hint">رقم مصري مكوّن من ١١ رقمًا يبدأ بـ ٠١٠ أو ٠١١ أو ٠١٢ أو ٠١٥.</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="patient-age">العمر</label>
                    <input
                      id="patient-age"
                      type="number"
                      min={1}
                      max={120}
                      value={age}
                      onChange={(event) => {
                        setAge(event.target.value)
                        if (errors.age) setErrors((current) => ({ ...current, age: undefined }))
                      }}
                      placeholder="مثال: ٣٥"
                      aria-invalid={Boolean(errors.age)}
                      aria-describedby={errors.age ? 'age-error' : undefined}
                    />
                    {errors.age && <span className="form-error" id="age-error"><AlertIcon size={15} />{errors.age}</span>}
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="patient-notes">ملاحظات إضافية (اختياري)</label>
                    <textarea
                      id="patient-notes"
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="اكتب أعراضك أو أي معلومات تود أن يعرفها الطبيب"
                      rows={4}
                      maxLength={300}
                    />
                    <span className="form-hint">{toArabicDigits(notes.length)} من {toArabicDigits(300)} حرف</span>
                  </div>

                  {submitError && (
                    <div className="form-error-banner">
                      <AlertIcon size={19} />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="booking-actions form-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setStep('schedule')
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                    >
                      <ChevronLeftIcon size={17} />
                      العودة لاختيار الموعد
                    </button>
                    <button type="submit" className="btn btn-primary">
                      <CheckCircleIcon size={18} />
                      {existingBooking ? 'تأكيد تغيير الموعد' : 'تأكيد الحجز'}
                    </button>
                  </div>
                  <p className="form-disclaimer">
                    <InfoIcon size={15} />
                    الحجز مجاني ولا يتطلب دفعًا إلكترونيًا. يرجى الحضور قبل الموعد بعشر دقائق.
                  </p>
                </form>
              </div>
            </div>
          )}

          {step === 'done' && completedBooking && (
            <div className="booking-card confirmation-card">
              <div className="confirmation-icon">
                <CheckCircleIcon size={42} />
              </div>
              <h2>{existingBooking ? 'تم تغيير موعدك بنجاح' : 'تم تأكيد حجزك بنجاح'}</h2>
              <p>
                {existingBooking
                  ? 'تم استبدال الموعد القديم بالموعد الجديد، وأصبح الموعد السابق متاحًا لمرضى آخرين.'
                  : 'احتفظ برقم الحجز واذكرْه عند وصولك إلى العيادة. يمكنك إدارة الحجز من صفحة حجوزاتي.'}
              </p>

              <div className="booking-code-box">
                <span>رقم الحجز</span>
                <strong>{toArabicDigits(completedBooking.code)}</strong>
                <small>يظهر أيضًا في صفحة حجوزاتي</small>
              </div>

              <div className="confirmation-summary">
                <div className="confirmation-doctor">
                  <Avatar name={doctor.name} seed={doctor.id} size={62} />
                  <div>
                    <strong>{doctor.name}</strong>
                    <span>{doctor.title}</span>
                  </div>
                </div>
                <div className="confirmation-grid">
                  <div>
                    <span>التاريخ</span>
                    <strong>{formatDateFull(completedBooking.date)}</strong>
                  </div>
                  <div>
                    <span>الوقت</span>
                    <strong>{formatTime(completedBooking.time)}</strong>
                  </div>
                  <div>
                    <span>نوع الزيارة</span>
                    <strong>{completedBooking.visitType}</strong>
                  </div>
                  <div>
                    <span>العيادة</span>
                    <strong>{doctor.clinicName}</strong>
                  </div>
                  <div>
                    <span>المريض</span>
                    <strong>{completedBooking.patientName}</strong>
                  </div>
                  <div>
                    <span>سعر الكشف</span>
                    <strong>{toArabicDigits(completedBooking.fee)} جنيهًا</strong>
                  </div>
                </div>
                <div className="confirmation-address">
                  <MapPinIcon size={18} />
                  <span>{doctor.clinicAddress}</span>
                </div>
              </div>

              <div className="confirmation-actions">
                <Link to="/my-bookings" className="btn btn-primary">عرض حجوزاتي</Link>
                <Link to="/doctors" className="btn btn-outline">حجز موعد آخر</Link>
                <Link to="/" className="btn btn-ghost">العودة للرئيسية</Link>
              </div>
            </div>
          )}
        </div>

        <aside className="booking-sidebar">
          <div className="booking-summary-card">
            <div className="summary-doctor">
              <Avatar name={doctor.name} seed={doctor.id} size={64} />
              <div>
                <strong>{doctor.name}</strong>
                <span>{doctor.title}</span>
                <RatingStars rating={doctor.rating} />
              </div>
            </div>
            <div className="summary-divider" />
            <div className="summary-row">
              <span><CalendarIcon size={16} /> التاريخ</span>
              <strong>{selectedDate ? formatDateFull(selectedDate) : 'لم يُحدد'}</strong>
            </div>
            <div className="summary-row">
              <span><ClockIcon size={16} /> الوقت</span>
              <strong>{selectedTime ? formatTime(selectedTime) : 'لم يُحدد'}</strong>
            </div>
            <div className="summary-row">
              <span><VisitTypeIcon type={visitType} size={16} /> نوع الزيارة</span>
              <strong>{visitType}</strong>
            </div>
            <div className="summary-row">
              <span><BuildingIcon size={16} /> العيادة</span>
              <strong>{doctor.clinicName}</strong>
            </div>
            <div className="summary-divider" />
            <div className="summary-total">
              <span>سعر الكشف</span>
              <strong>{toArabicDigits(doctor.fee)} <small>جنيهًا</small></strong>
            </div>
            <p className="summary-note">
              <InfoIcon size={15} />
              الدفع نقدًا في العيادة. لا يوجد أي مبلغ مطلوب الآن.
            </p>
            <Link to={`/doctors/${doctor.id}`} className="text-link summary-doctor-link">
              عرض ملف الطبيب
              <ChevronLeftIcon size={15} />
            </Link>
          </div>

          <div className="booking-help-card">
            <PhoneIcon size={22} />
            <div>
              <strong>تحتاج مساعدة في الحجز؟</strong>
              <span>اتصل بنا على {toArabicDigits('19999')}</span>
            </div>
            <a href="tel:19999" className="btn btn-outline btn-sm">اتصال</a>
          </div>
        </aside>
      </section>
    </main>
  )
}
