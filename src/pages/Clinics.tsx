import { Link } from 'react-router-dom'
import { Avatar } from '../components/DoctorCard'
import {
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  UsersIcon,
} from '../components/Icons'
import { CLINICS, getClinicDoctors } from '../data/doctors'
import { formatRating, toArabicDigits } from '../lib/format'

export default function Clinics() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span>العيادات</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">شبكة طبيبي</span>
              <h1>عيادات ومراكز طبية موثوقة</h1>
              <p>
                تعرّف على العيادات الشريكة في طبيبي، وتصفح الأطباء العاملين بها
                واحجز مع الطبيب المناسب في نفس المكان.
              </p>
            </div>
            <div className="page-hero-badge">
              <BuildingIcon size={22} />
              <div>
                <strong>{toArabicDigits(CLINICS.length)} عيادات شريكة</strong>
                <span>في {toArabicDigits(6)} مناطق بمصر</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container clinics-section">
        <div className="clinic-trust-strip">
          <div>
            <ShieldIcon size={21} />
            <span>عيادات مرخصة</span>
          </div>
          <div>
            <CheckCircleIcon size={21} />
            <span>أطباء معتمدون</span>
          </div>
          <div>
            <CalendarIcon size={21} />
            <span>مواعيد محدثة</span>
          </div>
          <div>
            <PhoneIcon size={21} />
            <span>دعم للحجز</span>
          </div>
        </div>

        <div className="clinic-grid">
          {CLINICS.map((clinic) => {
            const doctors = getClinicDoctors(clinic.id)
            return (
              <article className="clinic-card" key={clinic.id}>
                <div className="clinic-card-head">
                  <span className="clinic-icon">
                    <BuildingIcon size={28} />
                  </span>
                  <div>
                    <h2>
                      <Link to={`/doctors?clinic=${clinic.id}`}>{clinic.name}</Link>
                    </h2>
                    <span className="clinic-area">
                      <MapPinIcon size={15} />
                      {clinic.area}
                    </span>
                  </div>
                  <span className="clinic-rating">
                    <strong>{formatRating(clinic.rating)}</strong>
                    <small>تقييم</small>
                  </span>
                </div>

                <p className="clinic-description">{clinic.description}</p>

                <div className="clinic-specialties">
                  {clinic.specialties.map((specialty) => (
                    <Link
                      key={specialty}
                      to={`/doctors?specialty=${encodeURIComponent(specialty)}&clinic=${clinic.id}`}
                      className="specialty-chip"
                    >
                      {specialty}
                    </Link>
                  ))}
                </div>

                <div className="clinic-meta">
                  <span>
                    <UsersIcon size={17} />
                    {toArabicDigits(clinic.doctorsCount)} أطباء
                  </span>
                  <span>
                    <MapPinIcon size={17} />
                    {clinic.address}
                  </span>
                </div>

                <div className="clinic-card-footer">
                  <div className="clinic-avatars" aria-hidden="true">
                    {doctors.slice(0, 3).map((doctor) => (
                      <Avatar key={doctor.id} name={doctor.name} seed={doctor.id} size={38} />
                    ))}
                  </div>
                  <Link to={`/doctors?clinic=${clinic.id}`} className="btn btn-primary btn-sm">
                    عرض أطباء العيادة
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section clinic-benefits-section">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span className="eyebrow">مزايا العيادات الشريكة</span>
              <h2>عناية متكاملة تحت سقف واحد</h2>
              <p>كل عيادة شريكة تلتزم بمعايير الجودة والخصوصية وتحديث المواعيد باستمرار.</p>
            </div>
          </div>
          <div className="benefits-row">
            <article className="benefit-card">
              <span><BuildingIcon size={24} /></span>
              <h3>تجهيزات حديثة</h3>
              <p>أجهزة تشخيص ومعمل تحاليل وأشعة داخلية في معظم المراكز الشريكة.</p>
            </article>
            <article className="benefit-card">
              <span><UsersIcon size={24} /></span>
              <h3>أكثر من تخصص</h3>
              <p>أطباء في تخصصات مختلفة يمكنك التنقل بينهم في نفس العيادة.</p>
            </article>
            <article className="benefit-card">
              <span><CalendarIcon size={24} /></span>
              <h3>مواعيد مرنة</h3>
              <p>فترات صباحية ومسائية تناسب جدولك، مع تأكيد فوري للحجز.</p>
            </article>
            <article className="benefit-card">
              <span><ShieldIcon size={24} /></span>
              <h3>خصوصية وأمان</h3>
              <p>بياناتك محفوظة على جهازك فقط، ولا تُشارك مع أي طرف آخر.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-copy">
              <span className="eyebrow light">هل تبحث عن طبيب محدد؟</span>
              <h2>استعرض دليل الأطباء الكامل</h2>
              <p>قارن بين التخصصات والمناطق والتقييمات، واختر الطبيب الأنسب لحالتك.</p>
            </div>
            <div className="cta-actions">
              <Link to="/doctors" className="btn btn-white">تصفح جميع الأطباء</Link>
              <Link to="/" className="btn btn-outline-light">العودة للرئيسية</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
