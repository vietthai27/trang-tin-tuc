import { call, put, takeLatest } from 'redux-saga/effects'
import { clearManagements } from '../managements/managementSlice'
import { login } from '../../services/authApi'
import {
  clearStoredAuth,
  extractLoginPayload,
  persistAuth,
} from '../../utils/auth'
import { clearAuth, loginFailure, loginRequest, loginSuccess } from './authSlice'

function* handleLogin(action) {
  try {
    const response = yield call(login, action.payload)
    const authData = extractLoginPayload(
      response.data,
      action.payload?.username ?? '',
    )

    if (!authData.token) {
      throw new Error('Login succeeded but no token was returned')
    }

    yield call(persistAuth, authData)
    yield put(loginSuccess(authData))
  } catch (error) {
    yield call(clearStoredAuth)
    yield put(clearManagements())
    yield put(
      loginFailure(
        error instanceof Error ? error.message : 'Failed to login',
      ),
    )
  }
}

function* handleClearAuth() {
  yield call(clearStoredAuth)
  yield put(clearManagements())
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin)
  yield takeLatest(clearAuth.type, handleClearAuth)
}
