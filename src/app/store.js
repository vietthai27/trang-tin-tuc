import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import authReducer from '../features/auth/authSlice'
import categoriesReducer from '../features/categories/categorySlice'
import managementsReducer from '../features/managements/managementSlice'
import newsReducer from '../features/news/newsSlice'
import subCategoriesReducer from '../features/subCategories/subCategorySlice'
import rootSaga from './rootSaga'

const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoriesReducer,
    managements: managementsReducer,
    news: newsReducer,
    subCategories: subCategoriesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: false,
    }).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)
