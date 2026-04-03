import { all } from 'redux-saga/effects'
import newsSaga from '../features/news/newsSaga'

export default function* rootSaga() {
  yield all([newsSaga()])
}
