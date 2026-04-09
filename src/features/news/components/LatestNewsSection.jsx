import { Link as RouterLink } from 'react-router-dom'
import {
  formatNewsDate,
  getNewsId,
  getNewsImage,
  trimText,
} from '../../../utils/news'

function LoadingSkeleton() {
  return (
    <div className="news-grid" aria-live="polite">
      {Array.from({ length: 3 }).map((_, index) => (
        <article className="news-card skeleton-card" key={`loading-${index}`}>
          <div className="skeleton skeleton-image" />
          <div className="news-card-body">
            <div className="skeleton skeleton-line skeleton-line-short" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line-small" />
          </div>
        </article>
      ))}
    </div>
  )
}

export default function LatestNewsSection({
  apiBaseUrl,
  latestNews,
  status,
  errorMessage,
  headingLabel = 'Top feed',
  headingTitle = 'Latest news',
  emptyTitle = 'No news available yet.',
  emptyDescription = 'The API responded successfully, but it returned no articles.',
}) {
  return (
    <section className="news-section">
      <div className="section-heading">
        <div>
          <p className="section-label">{headingLabel}</p>
          <h2>{headingTitle}</h2>
        </div>
        <span className={`status-badge status-${status}`}>
          {status === 'idle' && 'Ready'}
          {status === 'loading' && 'Loading'}
          {status === 'success' && `${latestNews.length} articles`}
          {status === 'error' && 'Unavailable'}
        </span>
      </div>

      {status === 'loading' && <LoadingSkeleton />}

      {status === 'error' && (
        <div className="state-panel" role="alert">
          <h3>Could not load the latest news.</h3>
          <p>
            Check that the backend is running on <code>{apiBaseUrl}</code>.
          </p>
          <p className="state-detail">{errorMessage}</p>
        </div>
      )}

      {status === 'success' && latestNews.length === 0 && (
        <div className="state-panel">
          <h3>{emptyTitle}</h3>
          <p>{emptyDescription}</p>
        </div>
      )}

      {status === 'success' && latestNews.length > 0 && (
        <div className="news-grid">
          {latestNews.map((newsItem, index) => (
            <RouterLink
              className="news-card-link"
              key={getNewsId(newsItem, index)}
              to={`/news/${getNewsId(newsItem, index)}`}
            >
              <article className="news-card">
                <img
                  className="news-image"
                  src={getNewsImage(newsItem)}
                  alt={trimText(newsItem?.title, 'News cover')}
                />
                <div className="news-card-body">
                  <div className="news-meta">
                    <span>
                      {formatNewsDate(newsItem?.createdAt ?? newsItem?.updatedAt)}
                    </span>
                    <span>
                      {trimText(
                        newsItem?.subCategoryName ?? newsItem?.categoryName,
                        'Latest update',
                      )}
                    </span>
                  </div>
                  <h3>{trimText(newsItem?.title, 'Untitled article')}</h3>
                  <p>
                    {trimText(
                      newsItem?.description ?? newsItem?.content,
                      'No summary is available for this article yet.',
                    )}
                  </p>
                </div>
              </article>
            </RouterLink>
          ))}
        </div>
      )}
    </section>
  )
}
