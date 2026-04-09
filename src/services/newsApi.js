import httpClient from './httpClient'

export function getLatestNews() {
  return httpClient.get('/api/news/permit/get-latest-news')
}

export function getNewsById(newsId) {
  return httpClient.get(`/api/news/permit/get-news-detail/${newsId}`)
}

export function getNewsBySubCategory(
  subCategoryId,
  { title = '', pageNum = 0, pageSize = 10 } = {},
) {
  return httpClient.get('/api/news/permit/get-news-by-sub-category', {
    params: {
      title,
      categoryId: subCategoryId,
      pageNum,
      pageSize,
    },
  })
}

export function getCommentsByNews(newsId) {
  return httpClient.get(`/api/comments/permit/news/${newsId}`)
}

export function addComment({ newsId, username, content }) {
  return httpClient.post(
    '/api/comments',
    { content },
    {
      params: {
        username,
        newsId,
      },
    },
  )
}

export function editComment({ commentId, newsId, username, content }) {
  return httpClient.put(
    '/api/comments',
    { content },
    {
      params: {
        commentId,
        username,
        newsId,
      },
    },
  )
}

export function deleteComment(commentId) {
  return httpClient.delete(`/api/comments/${commentId}`)
}

export function countNewsLikes(newsId) {
  return httpClient.get(`/api/news-like/permit/${newsId}/count`)
}

export function isNewsLikedByUser({ newsId, username }) {
  return httpClient.get(`/api/news-like/${newsId}/is-like-by-user`, {
    params: {
      username,
    },
  })
}

export function likeNews({ newsId, username }) {
  return httpClient.post(`/api/news-like/${newsId}/like`, null, {
    params: {
      username,
    },
  })
}

export function unlikeNews({ newsId, username }) {
  return httpClient.delete(`/api/news-like/${newsId}/unlike`, {
    params: {
      username,
    },
  })
}
