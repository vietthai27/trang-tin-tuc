import { call, put, takeLatest } from 'redux-saga/effects'
import { getLatestNews } from '../../services/newsApi'
import { normalizeNewsPayload } from '../../utils/news'
import {
  fetchLatestNewsFailure,
  fetchLatestNewsRequest,
  fetchLatestNewsSuccess,
} from './newsSlice'

function* handleFetchLatestNews() {
  try {
    const response = yield call(getLatestNews)
    const items = normalizeNewsPayload(response.data)

    yield put(fetchLatestNewsSuccess(items))
  } catch (error) {
    yield put(
      fetchLatestNewsFailure(
        error instanceof Error ? error.message : 'Failed to load latest news',
      ),
    )
  }
}

export default function* newsSaga() {
  yield takeLatest(fetchLatestNewsRequest.type, handleFetchLatestNews)
}
