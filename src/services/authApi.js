import httpClient from './httpClient'

export function login({ username, password }) {
  return httpClient.post('/api/user/permit/login', {
    username,
    password,
  })
}
