import axios from 'axios'
import { loadStoredAuth } from '../utils/auth'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

httpClient.interceptors.request.use((config) => {
  const { token } = loadStoredAuth()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Unexpected request error'

    return Promise.reject(new Error(message))
  },
)

export default httpClient
