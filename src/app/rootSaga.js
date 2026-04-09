import { all } from 'redux-saga/effects'
import authSaga from '../features/auth/authSaga'
import categorySaga from '../features/categories/categorySaga'
import managementSaga from '../features/managements/managementSaga'
import newsSaga from '../features/news/newsSaga'
import subCategorySaga from '../features/subCategories/subCategorySaga'

export default function* rootSaga() {
  yield all([
    authSaga(),
    categorySaga(),
    managementSaga(),
    newsSaga(),
    subCategorySaga(),
  ])
}
