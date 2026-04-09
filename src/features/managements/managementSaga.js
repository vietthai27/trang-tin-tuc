import { call, put, takeLatest } from 'redux-saga/effects'
import { getManagementsByUsername } from '../../services/managementApi'
import { normalizeManagementPayload } from '../../utils/management'
import {
  fetchManagementsFailure,
  fetchManagementsRequest,
  fetchManagementsSuccess,
} from './managementSlice'

function* handleFetchManagements(action) {
  try {
    const response = yield call(
      getManagementsByUsername,
      action.payload?.username,
    )
    const items = normalizeManagementPayload(response.data)

    yield put(fetchManagementsSuccess(items))
  } catch (error) {
    yield put(
      fetchManagementsFailure(
        error instanceof Error ? error.message : 'Failed to load managements',
      ),
    )
  }
}

export default function* managementSaga() {
  yield takeLatest(fetchManagementsRequest.type, handleFetchManagements)
}
