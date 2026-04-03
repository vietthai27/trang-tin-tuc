import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import LatestNewsSection from '../features/news/components/LatestNewsSection'
import {
  selectLatestNews,
  selectLatestNewsError,
  selectLatestNewsStatus,
} from '../features/news/newsSelectors'
import { fetchLatestNewsRequest } from '../features/news/newsSlice'
import { API_BASE_URL } from '../services/httpClient'

export default function HomePage() {
  const dispatch = useDispatch()
  const latestNews = useSelector(selectLatestNews)
  const latestNewsStatus = useSelector(selectLatestNewsStatus)
  const latestNewsError = useSelector(selectLatestNewsError)

  useEffect(() => {
    dispatch(fetchLatestNewsRequest())
  }, [dispatch])

  return (
    <main className="page-shell">
      <section className="hero-banner">
        <div className="hero-copy">
          <p className="eyebrow">Trang tin tuc</p>
          <h1>Latest news, loaded from your backend first.</h1>
          <p className="hero-description">
            The homepage now starts with Redux state, Axios API calls, and a
            saga-driven request flow so the rest of the app can scale on the
            same structure.
          </p>
        </div>
        <div className="hero-panel">
          <span className="hero-panel-label">Source</span>
          <code>{`${API_BASE_URL}/api/news/permit/get-latest-news`}</code>
        </div>
      </section>

      <LatestNewsSection
        apiBaseUrl={API_BASE_URL}
        latestNews={latestNews}
        status={latestNewsStatus}
        errorMessage={latestNewsError}
      />
    </main>
  )
}
