import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  status: 'idle',
  error: '',
}

const managementSlice = createSlice({
  name: 'managements',
  initialState,
  reducers: {
    fetchManagementsRequest(state) {
      state.status = 'loading'
      state.error = ''
    },
    fetchManagementsSuccess(state, action) {
      state.items = action.payload
      state.status = 'success'
      state.error = ''
    },
    fetchManagementsFailure(state, action) {
      state.items = []
      state.status = 'error'
      state.error = action.payload
    },
    clearManagements(state) {
      state.items = []
      state.status = 'idle'
      state.error = ''
    },
  },
})

export const {
  fetchManagementsRequest,
  fetchManagementsSuccess,
  fetchManagementsFailure,
  clearManagements,
} = managementSlice.actions

export default managementSlice.reducer
