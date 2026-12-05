import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DoctorCard, Avatar, RatingStars } from '../components/DoctorCard'
import {
  AwardIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ClockIcon,
  CreditCardIcon,
  MapPinIcon,
  QuoteIcon,
  SearchIcon,
  ShieldIcon,
  SparklesIcon,
  SpecialtyIcon,
  StarIcon,
  UsersIcon,
  VideoIcon,
} from '../components/Icons'
import { AREAS, DOCTORS, FAQS, SPECIALTIES, TESTIMONIALS } from '../data/doctors'
import { formatCount, formatRating, toArabicDigits } from '../lib/format'

const HOW_IT_WORKS = [
  {
    title: 'اختر التخصص أو الطبيب',
    text: 'ابحث حسب التخصص أو المنطقة أو اسم الطبيب، وقارن بين الخبرة والتقييمات وسعر الكشف.',
    icon: SearchIcon,
  },
  {
    title: 'احجز الموعد المناسب',
    text: 'اختر اليوم والوقت الذي يناسبك من المواعيد المتاحة، وأدخل بياناتك في خطوات بسيطة.',
    icon: CalendarIcon,
  },
  {
    title: 'اذهب إلى العيادة مطمئنًا',
    text: 'يصلك تأكيد فوري برقم الحجز، ويمكنك تغيير الموعد أو إلغاءه من صفحة حجوزاتي.',
    icon: CheckCircleIcon,
  },
]

const WHY_TABIBI = [
  {
    title: 'أطباء معتمدون',
    text: 'ملفات موثقة توضح المؤهلات وسنوات الخبرة والتخصص الدقيق لكل طبيب.',
    icon: AwardIcon,
  },
  {
    title: 'مواعيد حقيقية ومحدثة',
    text: 'المواعيد المحجوزة تختفي تلقائيًا، فلا تصل إلى العيادة وتجد دورك محجوزًا لشخص آخر.',
    icon: ClockIcon,
  },
  {
    title: 'أسعار واضحة قبل الحجز',
    text: 'تعرف سعر الكشف وأنواع الزيارة المتاحة قبل تأكيد الحجز، بدون رسوم خفية.',
    icon: CreditCardIcon,
  },
  {
    title: 'حجز آمن ومجاني',
    text: 'ادفع في العيادة مباشرة، وبياناتك محفوظة على جهازك في هذه النسخة التجريبية.',
    icon: ShieldIcon,
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [specialty, setSpecialty] = useState('')
  const [area, setArea] = useState('')
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const topDoctors = [...DOCTORS]
    .sort((first, second) => second.rating - first.rating || second.reviewsCount - first.reviewsCount)
    .slice(0, 3)

  const heroDoctor = DOCTORS[0]

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (specialty) params.set('specialty', specialty)
    if (area) params.set('area', area)
    if (query.trim()) params.set('q', query.trim())
    navigate(`/doctors${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-backdrop" aria-hidden="true">
          <span className="hero-shape hero-shape-one" />
          <span className="hero-shape hero-shape-two" />
          <span className="hero-grid-pattern" />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <SparklesIcon size={16} />
              منصة الحجز الطبي الأولى في مصر
            </span>
            <h1>احجز مع طبيبك المناسب في دقائق</h1>
            <p className="hero-lead">
              اختر التخصص والمنطقة، وقارن بين الأطباء والتقييمات وأسعار الكشف، ثم احجز
              موعدك في العيادة أو عبر جلسة فيديو بضغطة واحدة.
            </p>

            <form className="hero-search" onSubmit={handleSearch}>
              <div className="hero-search-header">
                <SearchIcon size={19} />
                <span>ابحث عن رعاية مناسبة لك</span>
              </div>
              <div className="hero-search-fields">
                <div className="field">
                  <label htmlFor="hero-specialty">التخصص</label>
                  <select
                    id="hero-specialty"
                    value={specialty}
                    onChange={(event) => setSpecialty(event.target.value)}
                  >
                    <option value="">كل التخصصات</option>
                    {SPECIALTIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="hero-area">المنطقة</label>
                  <select
                    id="hero-area"
                    value={area}
                    onChange={(event) => setArea(event.target.value)}
                  >
                    <option value="">كل المناطق</option>
                    {AREAS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field-grow">
                  <label htmlFor="hero-name">اسم الطبيب</label>
                  <input
                    id="hero-name"
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="اكتب اسم الطبيب"
                  />
                </div>
                <button type="submit" className="btn btn-primary hero-search-btn">
                  <SearchIcon size={19} />
                  ابحث الآن
                </button>
              </div>
            </form>

            <div className="hero-trust">
              <span>
                <CheckCircleIcon size={17} />
                تأكيد فوري
              </span>
              <span>
                <ShieldIcon size={17} />
                حجز مجاني
              </span>
              <span>
                <StarIcon size={15} />
                تقييمات من مرضى حقيقيين
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-main-card">
              <div className="hero-card-top">
                <span className="hero-card-label">
                  <CalendarIcon size={16} />
                  موعدك القادم
                </span>
                <span className="status-pill confirmed">مؤكد</span>
              </div>
              <div className="hero-doctor-row">
                <Avatar name={heroDoctor.name} seed={heroDoctor.id} size={70} />
                <div>
                  <strong>{heroDoctor.name}</strong>
                  <span>{heroDoctor.title}</span>
                  <RatingStars rating={heroDoctor.rating} reviews={heroDoctor.reviewsCount} />
                </div>
              </div>
              <div className="hero-appointment-details">
                <div>
                  <span>التاريخ</span>
                  <strong>{heroDoctor.availability[1]?.dayName ?? 'غدًا'}</strong>
                  <small>{heroDoctor.availability[1]?.monthName ?? 'ديسمبر'}</small>
                </div>
                <div>
                  <span>الوقت</span>
                  <strong>١١:٣٠</strong>
                  <small>صباحًا</small>
                </div>
                <div>
                  <span>الزيارة</span>
                  <strong>عيادة</strong>
                  <small>{heroDoctor.area}</small>
                </div>
              </div>
              <div className="hero-clinic-line">
                <MapPinIcon size={17} />
                <span>{heroDoctor.clinicName}</span>
              </div>
              <div className="hero-barcode" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="floating-card floating-rating">
              <span className="floating-icon">
                <StarIcon size={19} />
              </span>
              <div>
                <strong>{formatRating(4.9)} من ٥</strong>
                <span>متوسط تقييم الأطباء</span>
              </div>
            </div>
            <div className="floating-card floating-video">
              <span className="floating-icon">
                <VideoIcon size={19} />
              </span>
              <div>
                <strong>استشارة فيديو</strong>
                <span>من منزلك بأمان</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div className="stat-item">
            <UsersIcon size={24} />
            <div>
              <strong>{toArabicDigits(DOCTORS.length)}</strong>
              <span>طبيبًا في تخصصات مختلفة</span>
            </div>
          </div>
          <div className="stat-item">
            <MapPinIcon size={24} />
            <div>
              <strong>{toArabicDigits(AREAS.length)}</strong>
              <span>منطقة نخدمها في مصر</span>
            </div>
          </div>
          <div className="stat-item">
            <BuildingIcon size={24} />
            <div>
              <strong>{toArabicDigits(6)}</strong>
              <span>عيادة ومركز شريك</span>
            </div>
          </div>
          <div className="stat-item">
            <StarIcon size={22} />
            <div>
              <strong>{formatRating(4.8)}</strong>
              <span>متوسط تقييم المرضى</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section specialties-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">التخصصات الطبية</span>
              <h2>ابحث في أكثر من {toArabicDigits(10)} تخصصات</h2>
              <p>اختر التخصص المناسب لحالتك، وسنعرض لك أفضل الأطباء القريبين منك.</p>
            </div>
            <Link to="/doctors" className="text-link">
              عرض جميع الأطباء
              <span aria-hidden="true">←</span>
            </Link>
          </div>
          <div className="specialties-grid">
            {SPECIALTIES.map((item) => {
              const count = DOCTORS.filter((doctor) => doctor.specialty === item).length
              return (
                <Link
                  key={item}
                  to={`/doctors?specialty=${encodeURIComponent(item)}`}
                  className="specialty-card"
                >
                  <span className="specialty-icon">
                    <SpecialtyIcon specialty={item} size={28} />
                  </span>
                  <strong>{item}</strong>
                  <span>{formatCount(count)} أطباء متاحون</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span className="eyebrow">كيف يعمل طبيبي؟</span>
              <h2>ثلاث خطوات تفصلك عن طبيبك</h2>
              <p>رحلة حجز بسيطة وواضحة من اختيار الطبيب حتى الوصول إلى العيادة.</p>
            </div>
          </div>
          <div className="steps-grid">
            {HOW_IT_WORKS.map((step, index) => {
              const StepIcon = step.icon
              return (
                <article className="step-card" key={step.title}>
                  <div className="step-number">{toArabicDigits(index + 1)}</div>
                  <span className="step-icon">
                    <StepIcon size={28} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              )
            })}
          </div>
          <div className="how-cta">
            <Link to="/doctors" className="btn btn-primary">
              ابدأ البحث الآن
            </Link>
          </div>
        </div>
      </section>

      <section className="section top-doctors-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">الأعلى تقييمًا</span>
              <h2>أطباء يثق بهم المرضى</h2>
              <p>اختيارات مبنية على تقييمات المرضى وعدد الزيارات وسنوات الخبرة.</p>
            </div>
            <Link to="/doctors?sort=rating" className="text-link">
              استعرض كل الأطباء
              <span aria-hidden="true">←</span>
            </Link>
          </div>
          <div className="doctor-grid">
            {topDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <div className="why-copy">
            <span className="eyebrow">لماذا طبيبي؟</span>
            <h2>حجز أسهل، وقرار صحي أكثر ثقة</h2>
            <p>
              صممنا طبيبي ليجمع كل ما تحتاجه في مكان واحد: أطباء موثوقون، أسعار
              واضحة، ومواعيد حقيقية تتغير فور الحجز.
            </p>
            <div className="why-points">
              {WHY_TABIBI.map((item) => {
                const PointIcon = item.icon
                return (
                  <div className="why-point" key={item.title}>
                    <span className="why-icon">
                      <PointIcon size={22} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <Link to="/doctors" className="btn btn-primary">
              اختر طبيبك
            </Link>
          </div>
          <div className="why-visual">
            <div className="why-panel">
              <div className="why-panel-header">
                <strong>ملخص تجربتك مع طبيبي</strong>
                <span className="status-pill confirmed">مباشر</span>
              </div>
              <div className="why-panel-row">
                <span>طبيبك المفضل</span>
                <strong>محفوظ في قائمة المفضلة</strong>
              </div>
              <div className="why-panel-row">
                <span>موعدك القادم</span>
                <strong>مؤكد برقم حجز خاص</strong>
              </div>
              <div className="why-panel-row">
                <span>تغيير الموعد</span>
                <strong>متاح حتى قبل الزيارة</strong>
              </div>
              <div className="why-panel-badge">
                <ShieldIcon size={22} />
                <div>
                  <strong>خصوصيتك أولًا</strong>
                  <span>حجوزاتك ومفضلتك محفوظة على جهازك فقط</span>
                </div>
              </div>
            </div>
            <div className="why-float-card">
              <span className="floating-icon">
                <StarIcon size={18} />
              </span>
              <div>
                <strong>تقييم {formatRating(4.8)}</strong>
                <span>من مرضى طبيبي</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span className="eyebrow">آراء المرضى</span>
              <h2>تجارب حقيقية من مستخدمي طبيبي</h2>
              <p>كلمات بسيطة تعبر عن راحة المرضى وسهولة الوصول للرعاية.</p>
            </div>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.name}>
                <QuoteIcon size={28} className="quote-icon" />
                <div className="testimonial-stars">
                  <RatingStars rating={testimonial.rating} />
                </div>
                <p>{testimonial.text}</p>
                <div className="testimonial-author">
                  <Avatar name={testimonial.name} seed={testimonial.name} size={42} />
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.area}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div className="faq-copy">
            <span className="eyebrow">الأسئلة الشائعة</span>
            <h2>كل ما تريد معرفته قبل الحجز</h2>
            <p>
              إذا لم تجد إجابتك هنا، يمكنك التواصل مع خدمة العملاء على الرقم
              الآتي في أي وقت.
            </p>
            <a href="tel:19999" className="faq-phone">
              <ClockIcon size={18} />
              <span>
                خدمة العملاء
                <strong>{toArabicDigits('19999')}</strong>
              </span>
            </a>
          </div>
          <div className="faq-list">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`.trim()} key={faq.question}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span>{faq.question}</span>
                    <ChevronDownIcon size={18} className="faq-chevron" />
                  </button>
                  {isOpen && (
                    <div className="faq-answer" id={`faq-answer-${index}`}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-copy">
              <span className="eyebrow light">صحتك تستحق الأفضل</span>
              <h2>ابدأ رحلتك مع طبيبك الآن</h2>
              <p>اختر من بين {toArabicDigits(DOCTORS.length)} طبيبًا معتمدًا في {toArabicDigits(AREAS.length)} مناطق، واحجز موعدك في أقل من دقيقة.</p>
            </div>
            <div className="cta-actions">
              <Link to="/doctors" className="btn btn-white">
                ابحث عن طبيب
              </Link>
              <Link to="/clinics" className="btn btn-outline-light">
                تصفح العيادات
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
