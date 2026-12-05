import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ScrollToTop } from './components/ScrollToTop'
import { AppProvider } from './context/AppContext'
import BookingPage from './pages/Booking'
import Clinics from './pages/Clinics'
import DoctorDetail from './pages/DoctorDetail'
import Doctors from './pages/Doctors'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import MyBookings from './pages/MyBookings'
import NotFound from './pages/NotFound'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={basename}>
        <ScrollToTop />
        <div className="app-shell">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorDetail />} />
            <Route path="/clinics" element={<Clinics />} />
            <Route path="/book/:id" element={<BookingPage />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
