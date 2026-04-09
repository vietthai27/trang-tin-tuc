import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  status: 'idle',
  error: '',
}

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    fetchCategoriesRequest(state) {
      state.status = 'loading'
      state.error = ''
    },
    fetchCategoriesSuccess(state, action) {
      state.items = action.payload
      state.status = 'success'
      state.error = ''
    },
    fetchCategoriesFailure(state, action) {
      state.items = []
      state.status = 'error'
      state.error = action.payload
    },
  },
})

export const {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
} = categorySlice.actions

export default categorySlice.reducer
