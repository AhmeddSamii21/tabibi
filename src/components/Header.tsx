import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { toArabicDigits } from '../lib/format'
import {
  CalendarIcon,
  CloseIcon,
  HeartIcon,
  LogoMark,
  MenuIcon,
  MoonIcon,
  SunIcon,
  UserIcon,
} from './Icons'

const NAV_ITEMS = [
  { label: 'الرئيسية', to: '/' },
  { label: 'الأطباء', to: '/doctors' },
  { label: 'العيادات', to: '/clinics' },
  { label: 'حجوزاتي', to: '/my-bookings' },
  { label: 'المفضلة', to: '/favorites' },
]

export function Header() {
  const { theme, toggleTheme, favorites, bookings } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const confirmedCount = bookings.filter((booking) => booking.status === 'مؤكد').length

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="طبيبي - الصفحة الرئيسية">
          <LogoMark size={38} className="brand-mark" />
          <span className="brand-text">
            <strong>طبيبي</strong>
            <small>رعاية أقرب لك</small>
          </span>
          <span className="demo-badge">تجريبي</span>
        </Link>

        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`.trim()}
            >
              {item.label}
              {item.to === '/favorites' && favorites.length > 0 && (
                <span className="nav-count">{toArabicDigits(favorites.length)}</span>
              )}
              {item.to === '/my-bookings' && confirmedCount > 0 && (
                <span className="nav-count">{toArabicDigits(confirmedCount)}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'التبديل إلى الوضع الليلي' : 'التبديل إلى الوضع النهاري'}
            title={theme === 'light' ? 'الوضع الليلي' : 'الوضع النهاري'}
          >
            {theme === 'light' ? <MoonIcon size={20} /> : <SunIcon size={20} />}
          </button>
          <Link to="/doctors" className="btn btn-primary header-cta">
            <CalendarIcon size={17} />
            احجز موعدًا
          </Link>
          <Link to="/my-bookings" className="icon-btn mobile-booking-btn" aria-label="حجوزاتي">
            <UserIcon size={20} />
          </Link>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <nav className="container mobile-nav" aria-label="قائمة التنقل للجوال">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`.trim()}
              >
                {item.label}
                {item.to === '/favorites' && favorites.length > 0 && (
                  <span className="nav-count">{toArabicDigits(favorites.length)}</span>
                )}
                {item.to === '/my-bookings' && confirmedCount > 0 && (
                  <span className="nav-count">{toArabicDigits(confirmedCount)}</span>
                )}
              </NavLink>
            ))}
            <Link to="/doctors" className="btn btn-primary mobile-menu-cta">
              <HeartIcon size={17} />
              ابحث عن طبيب
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
