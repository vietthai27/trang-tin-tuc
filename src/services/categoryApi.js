import httpClient from './httpClient'

export function getAllCategories() {
  return httpClient.get('/api/categories/permit/get-all')
}
