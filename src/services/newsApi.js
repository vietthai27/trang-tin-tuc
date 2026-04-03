import httpClient from './httpClient'

export function getLatestNews() {
  return httpClient.get('/api/news/permit/get-latest-news')
}
