import { Link } from 'react-router-dom'
import { SPECIALTIES } from '../data/doctors'
import { toArabicDigits } from '../lib/format'
import { ClockIcon, LogoMark, MapPinIcon, PhoneIcon } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-column">
          <Link to="/" className="brand footer-brand">
            <LogoMark size={38} className="brand-mark" />
            <span className="brand-text">
              <strong>طبيبي</strong>
              <small>رعاية أقرب لك</small>
            </span>
          </Link>
          <p>
            منصة مصرية تجمع أفضل الأطباء والعيادات في مكان واحد، لتختار طبيبك وتحجز
            موعدك بسهولة ووضوح تام.
          </p>
          <div className="footer-contact-item">
            <ClockIcon size={17} />
            <span>خدمة الحجز متاحة يوميًا من ٩ صباحًا حتى ١٠ مساءً</span>
          </div>
        </div>

        <div className="footer-column">
          <h3>روابط سريعة</h3>
          <Link to="/">الرئيسية</Link>
          <Link to="/doctors">جميع الأطباء</Link>
          <Link to="/clinics">العيادات الشريكة</Link>
          <Link to="/my-bookings">حجوزاتي</Link>
          <Link to="/favorites">الأطباء المفضلون</Link>
        </div>

        <div className="footer-column">
          <h3>تخصصات شائعة</h3>
          {SPECIALTIES.slice(0, 6).map((specialty) => (
            <Link key={specialty} to={`/doctors?specialty=${encodeURIComponent(specialty)}`}>
              {specialty}
            </Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h3>تواصل معنا</h3>
          <a href="tel:19999" className="footer-phone">
            <PhoneIcon size={18} />
            <span>
              خدمة العملاء
              <strong>{toArabicDigits('19999')}</strong>
            </span>
          </a>
          <div className="footer-contact-item">
            <MapPinIcon size={17} />
            <span>القاهرة، مصر</span>
          </div>
          <div className="footer-contact-item">
            <ClockIcon size={17} />
            <span>من الأحد إلى السبت</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {toArabicDigits(year)} طبيبي. جميع الحقوق محفوظة.</p>
        <p>الحجز مجاني، والدفع يتم في العيادة.</p>
      </div>
    </footer>
  )
}
