import httpClient from './httpClient'

export function getSubCategoriesByCategory(categoryId) {
  return httpClient.get(`/api/sub-categories/permit/by-category/${categoryId}`)
}
