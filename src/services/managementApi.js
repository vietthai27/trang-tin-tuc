import httpClient from './httpClient'

export function getManagementsByUsername(username) {
  return httpClient.get('/api/managements', {
    params: {
      username,
    },
  })
}
