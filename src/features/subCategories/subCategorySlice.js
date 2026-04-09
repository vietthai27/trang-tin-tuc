import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  categoryName: '',
  status: 'idle',
  error: '',
}

const subCategorySlice = createSlice({
  name: 'subCategories',
  initialState,
  reducers: {
    fetchSubCategoriesRequest(state) {
      state.items = []
      state.categoryName = ''
      state.status = 'loading'
      state.error = ''
    },
    fetchSubCategoriesSuccess(state, action) {
      state.items = action.payload.items
      state.categoryName = action.payload.categoryName
      state.status = 'success'
      state.error = ''
    },
    fetchSubCategoriesFailure(state, action) {
      state.items = []
      state.categoryName = ''
      state.status = 'error'
      state.error = action.payload
    },
  },
})

export const {
  fetchSubCategoriesRequest,
  fetchSubCategoriesSuccess,
  fetchSubCategoriesFailure,
} = subCategorySlice.actions

export default subCategorySlice.reducer
