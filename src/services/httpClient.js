import axios from 'axios'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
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
