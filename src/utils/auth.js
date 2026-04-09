const AUTH_STORAGE_KEY = 'trang_tin_tuc_auth'

export function loadStoredAuth() {
  if (typeof window === 'undefined') {
    return {
      token: '',
      username: '',
    }
  }

  try {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY)

    if (!rawValue) {
      return {
        token: '',
        username: '',
      }
    }

    const parsedValue = JSON.parse(rawValue)

    return {
      token:
        typeof parsedValue?.token === 'string' ? parsedValue.token : '',
      username:
        typeof parsedValue?.username === 'string' ? parsedValue.username : '',
    }
  } catch {
    return {
      token: '',
      username: '',
    }
  }
}

export function persistAuth({ token, username }) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({
      token,
      username,
    }),
  )
}

export function clearStoredAuth() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function extractLoginPayload(payload, fallbackUsername = '') {
  const data = payload?.data ?? payload
  const token =
    typeof data?.token === 'string'
      ? data.token
      : typeof payload?.token === 'string'
        ? payload.token
        : ''

  const username =
    typeof data?.username === 'string'
      ? data.username
      : typeof data?.userName === 'string'
        ? data.userName
        : typeof data?.name === 'string'
          ? data.name
          : fallbackUsername

  return {
    token,
    username,
  }
}
