import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  latestNews: [],
  latestNewsStatus: 'idle',
  latestNewsError: '',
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
  },
})

export const {
  fetchLatestNewsRequest,
  fetchLatestNewsSuccess,
  fetchLatestNewsFailure,
} = newsSlice.actions

export default newsSlice.reducer
