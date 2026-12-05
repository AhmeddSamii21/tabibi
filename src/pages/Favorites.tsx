import { Link } from 'react-router-dom'
import { DoctorCard } from '../components/DoctorCard'
import { EmptyState } from '../components/EmptyState'
import { HeartIcon, TrashIcon } from '../components/Icons'
import { useApp } from '../context/AppContext'
import { DOCTORS } from '../data/doctors'
import { toArabicDigits } from '../lib/format'
import type { Doctor } from '../types'

export default function Favorites() {
  const { favorites, removeFavorite } = useApp()
  const favoriteDoctors = favorites
    .map((id) => DOCTORS.find((doctor) => doctor.id === id))
    .filter((doctor): doctor is Doctor => Boolean(doctor))

  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span>المفضلة</span>
          </nav>
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">قائمتك الخاصة</span>
              <h1>أطبائي المفضلون</h1>
              <p>
                احتفظ بالأطباء الذين تثق بهم في مكان واحد، وارجع إليهم بسهولة عند
                الحاجة إلى حجز موعد جديد أو متابعة.
              </p>
            </div>
            <div className="page-hero-badge">
              <HeartIcon size={22} filled />
              <div>
                <strong>{toArabicDigits(favoriteDoctors.length)} أطباء</strong>
                <span>محفوظون في المفضلة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container favorites-section">
        {favoriteDoctors.length === 0 ? (
          <EmptyState
            title="لم نجد أطباء في المفضلة"
            description="اضغط على رمز القلب في أي بطاقة طبيب لإضافته هنا، وستبقى القائمة محفوظة على جهازك."
            actionLabel="تصفح الأطباء وأضف المفضلة"
            actionTo="/doctors"
            icon={<HeartIcon size={30} />}
          />
        ) : (
          <>
            <div className="favorites-toolbar">
              <p>
                <HeartIcon size={18} filled />
                أضف أو أزل أي طبيب من المفضلة بالضغط على رمز القلب في بطاقته.
              </p>
              <Link to="/doctors" className="btn btn-outline btn-sm">إضافة المزيد من الأطباء</Link>
            </div>
            <div className="favorite-cards-grid">
              {favoriteDoctors.map((doctor) => (
                <div className="favorite-card-wrapper" key={doctor.id}>
                  <DoctorCard doctor={doctor} />
                  <button
                    type="button"
                    className="remove-favorite-btn"
                    onClick={() => removeFavorite(doctor.id)}
                  >
                    <TrashIcon size={16} />
                    إزالة من المفضلة
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  )
}
