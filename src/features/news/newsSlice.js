import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  latestNews: [],
  latestNewsStatus: 'idle',
  latestNewsError: '',
  subCategoryNews: [],
  subCategoryNewsStatus: 'idle',
  subCategoryNewsError: '',
  newsDetail: null,
  newsDetailStatus: 'idle',
  newsDetailError: '',
}

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    fetchLatestNewsRequest(state) {
      state.latestNewsStatus = 'loading'
      state.latestNewsError = ''
    },
    fetchLatestNewsSuccess(state, action) {
      state.latestNews = action.payload
      state.latestNewsStatus = 'success'
      state.latestNewsError = ''
    },
    fetchLatestNewsFailure(state, action) {
      state.latestNews = []
      state.latestNewsStatus = 'error'
      state.latestNewsError = action.payload
    },
    fetchSubCategoryNewsRequest(state) {
      state.subCategoryNews = []
      state.subCategoryNewsStatus = 'loading'
      state.subCategoryNewsError = ''
    },
    fetchSubCategoryNewsSuccess(state, action) {
      state.subCategoryNews = action.payload
      state.subCategoryNewsStatus = 'success'
      state.subCategoryNewsError = ''
    },
    fetchSubCategoryNewsFailure(state, action) {
      state.subCategoryNews = []
      state.subCategoryNewsStatus = 'error'
      state.subCategoryNewsError = action.payload
    },
    fetchNewsDetailRequest(state) {
      state.newsDetail = null
      state.newsDetailStatus = 'loading'
      state.newsDetailError = ''
    },
    fetchNewsDetailSuccess(state, action) {
      state.newsDetail = action.payload
      state.newsDetailStatus = 'success'
      state.newsDetailError = ''
    },
    fetchNewsDetailFailure(state, action) {
      state.newsDetail = null
      state.newsDetailStatus = 'error'
      state.newsDetailError = action.payload
    },
  },
})

export const {
  fetchLatestNewsRequest,
  fetchLatestNewsSuccess,
  fetchLatestNewsFailure,
  fetchSubCategoryNewsRequest,
  fetchSubCategoryNewsSuccess,
  fetchSubCategoryNewsFailure,
  fetchNewsDetailRequest,
  fetchNewsDetailSuccess,
  fetchNewsDetailFailure,
} = newsSlice.actions

export default newsSlice.reducer
