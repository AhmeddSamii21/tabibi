import { Link } from 'react-router-dom'
import { SearchIcon } from '../components/Icons'

export default function NotFound() {
  return (
    <main className="page-main">
      <div className="container narrow-container">
        <div className="not-found-block">
          <span className="not-found-code">٤٠٤</span>
          <h1>لم نجد هذه الصفحة</h1>
          <p>
            الرابط الذي تحاول الوصول إليه غير موجود أو تم تغييره. يمكنك العودة
            للرئيسية أو تصفح الأطباء للعثور على ما تحتاجه.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">العودة للرئيسية</Link>
            <Link to="/doctors" className="btn btn-outline">
              <SearchIcon size={17} />
              تصفح الأطباء
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
