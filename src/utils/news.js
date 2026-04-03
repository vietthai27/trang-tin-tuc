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
