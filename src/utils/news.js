const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80'

export function normalizeNewsPayload(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.data?.content)) {
    return payload.data.content
  }

  if (Array.isArray(payload?.content)) {
    return payload.content
  }

  return []
}

export function normalizeNewsDetailPayload(payload) {
  if (payload?.data && !Array.isArray(payload.data)) {
    return payload.data
  }

  if (!Array.isArray(payload) && payload && typeof payload === 'object') {
    return payload
  }

  return null
}

export function normalizeCommentPayload(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.data?.content)) {
    return payload.data.content
  }

  if (Array.isArray(payload?.content)) {
    return payload.content
  }

  return []
}

export function normalizeCountPayload(payload) {
  if (typeof payload === 'number') {
    return payload
  }

  if (typeof payload?.data === 'number') {
    return payload.data
  }

  if (typeof payload?.count === 'number') {
    return payload.count
  }

  if (typeof payload?.data?.count === 'number') {
    return payload.data.count
  }

  return 0
}

export function normalizeBooleanPayload(payload) {
  if (typeof payload === 'boolean') {
    return payload
  }

  if (typeof payload?.data === 'boolean') {
    return payload.data
  }

  if (typeof payload?.liked === 'boolean') {
    return payload.liked
  }

  if (typeof payload?.data?.liked === 'boolean') {
    return payload.data.liked
  }

  if (typeof payload?.isLiked === 'boolean') {
    return payload.isLiked
  }

  if (typeof payload?.data?.isLiked === 'boolean') {
    return payload.data.isLiked
  }

  return false
}

export function getNewsImage(newsItem) {
  const images = [
    ...(Array.isArray(newsItem?.imagesUrl) ? newsItem.imagesUrl : []),
    ...(Array.isArray(newsItem?.imageUrls) ? newsItem.imageUrls : []),
  ]

  return images[0] || FALLBACK_IMAGE
}

export function getNewsId(newsItem, index) {
  return newsItem?.id ?? newsItem?.newsId ?? `news-${index}`
}

export function getNewsContent(newsItem) {
  if (typeof newsItem?.content === 'string' && newsItem.content.trim()) {
    return newsItem.content
  }

  if (
    typeof newsItem?.description === 'string' &&
    newsItem.description.trim()
  ) {
    return `<p>${newsItem.description.trim()}</p>`
  }

  return '<p>No content is available for this article yet.</p>'
}

export function formatNewsDate(value) {
  if (!value) {
    return 'Recently published'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Recently published'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function trimText(value, fallback) {
  if (!value || typeof value !== 'string') {
    return fallback
  }

  return value.trim()
}

export function getCommentId(comment, index) {
  return comment?.id ?? comment?.commentId ?? `comment-${index}`
}

export function getCommentAuthor(comment) {
  return trimText(
    comment?.username ?? comment?.userName ?? comment?.createdBy,
    'Anonymous user',
  )
}

export function isOwnComment(comment, username) {
  const author = getCommentAuthor(comment)

  if (!username) {
    return false
  }

  return author.trim().toLowerCase() === username.trim().toLowerCase()
}
