import { call, put, takeLatest } from 'redux-saga/effects'
import {
  getLatestNews,
  getNewsById,
  getNewsBySubCategory,
} from '../../services/newsApi'
import { normalizeNewsDetailPayload, normalizeNewsPayload } from '../../utils/news'
import {
  fetchNewsDetailFailure,
  fetchNewsDetailRequest,
  fetchNewsDetailSuccess,
  fetchLatestNewsFailure,
  fetchLatestNewsRequest,
  fetchLatestNewsSuccess,
  fetchSubCategoryNewsFailure,
  fetchSubCategoryNewsRequest,
  fetchSubCategoryNewsSuccess,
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

function* handleFetchSubCategoryNews(action) {
  try {
    const response = yield call(
      getNewsBySubCategory,
      action.payload?.subCategoryId,
      action.payload,
    )
    const items = normalizeNewsPayload(response.data)

    yield put(fetchSubCategoryNewsSuccess(items))
  } catch (error) {
    yield put(
      fetchSubCategoryNewsFailure(
        error instanceof Error
          ? error.message
          : 'Failed to load news by sub category',
      ),
    )
  }
}

function* handleFetchNewsDetail(action) {
  try {
    const response = yield call(getNewsById, action.payload)
    const item = normalizeNewsDetailPayload(response.data)

    if (!item) {
      throw new Error('News detail payload is empty')
    }

    yield put(fetchNewsDetailSuccess(item))
  } catch (error) {
    yield put(
      fetchNewsDetailFailure(
        error instanceof Error ? error.message : 'Failed to load news detail',
      ),
    )
  }
}

export default function* newsSaga() {
  yield takeLatest(fetchLatestNewsRequest.type, handleFetchLatestNews)
  yield takeLatest(
    fetchSubCategoryNewsRequest.type,
    handleFetchSubCategoryNews,
  )
  yield takeLatest(fetchNewsDetailRequest.type, handleFetchNewsDetail)
}
