import { call, put, takeLatest } from 'redux-saga/effects'
import { getAllCategories } from '../../services/categoryApi'
import { normalizeCategoryPayload } from '../../utils/category'
import {
  fetchCategoriesFailure,
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
} from './categorySlice'

function* handleFetchCategories() {
  try {
    const response = yield call(getAllCategories)
    const items = normalizeCategoryPayload(response.data)

    yield put(fetchCategoriesSuccess(items))
  } catch (error) {
    yield put(
      fetchCategoriesFailure(
        error instanceof Error ? error.message : 'Failed to load categories',
      ),
    )
  }
}

export default function* categorySaga() {
  yield takeLatest(fetchCategoriesRequest.type, handleFetchCategories)
}
