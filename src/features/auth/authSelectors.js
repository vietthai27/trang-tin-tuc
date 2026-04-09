export const selectAuthToken = (state) => state.auth.token

export const selectAuthUsername = (state) => state.auth.username

export const selectAuthStatus = (state) => state.auth.status

export const selectAuthError = (state) => state.auth.error

export const selectIsAuthenticated = (state) => Boolean(state.auth.token)
