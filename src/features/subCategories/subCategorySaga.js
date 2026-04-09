import { call, put, takeLatest } from 'redux-saga/effects'
import { getSubCategoriesByCategory } from '../../services/subCategoryApi'
import {
  getSubCategoryResponseMeta,
  normalizeSubCategoryPayload,
} from '../../utils/category'
import {
  fetchSubCategoriesFailure,
  fetchSubCategoriesRequest,
  fetchSubCategoriesSuccess,
} from './subCategorySlice'

function* handleFetchSubCategories(action) {
  try {
    const response = yield call(getSubCategoriesByCategory, action.payload)
    const items = normalizeSubCategoryPayload(response.data)
    const meta = getSubCategoryResponseMeta(response.data)

    yield put(
      fetchSubCategoriesSuccess({
        items,
        categoryName: meta.categoryName,
      }),
    )
  } catch (error) {
    yield put(
      fetchSubCategoriesFailure(
        error instanceof Error
          ? error.message
          : 'Failed to load sub categories',
      ),
    )
  }
}

export default function* subCategorySaga() {
  yield takeLatest(fetchSubCategoriesRequest.type, handleFetchSubCategories)
}
