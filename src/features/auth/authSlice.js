import { createSlice } from '@reduxjs/toolkit'
import { loadStoredAuth } from '../../utils/auth'

const storedAuth = loadStoredAuth()

const initialState = {
  token: storedAuth.token,
  username: storedAuth.username,
  status: 'idle',
  error: '',
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest(state) {
      state.status = 'loading'
      state.error = ''
    },
    loginSuccess(state, action) {
      state.token = action.payload.token
      state.username = action.payload.username
      state.status = 'authenticated'
      state.error = ''
    },
    loginFailure(state, action) {
      state.token = ''
      state.username = ''
      state.status = 'error'
      state.error = action.payload
    },
    clearAuth(state) {
      state.token = ''
      state.username = ''
      state.status = 'idle'
      state.error = ''
    },
  },
})

export const { loginRequest, loginSuccess, loginFailure, clearAuth } =
  authSlice.actions

export default authSlice.reducer
