import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    { id: 1, status: 'Active',  email: 'Ali@gmail.com' },
    { id: 2, status: 'Inactive', email: 'Gani@gmail.com' },
    { id: 3, status: 'Active',  email: 'Vali@gmail.com' }
  ]
}

const CombinedRedux = createSlice({
  name: 'combined',
  initialState,
  reducers: {
    addRedux: (state, action) => {
      state.data.push(action.payload)
    },


    deleteRedux: (state, action) => {
      state.data = state.data.filter((e) => e.id !== action.payload)
    },

    editRedux: (state, action) => {
      state.data = state.data.map((e) => e.id === action.payload.id ? action.payload : e)
    }
  }
})

export const { addRedux, deleteRedux, editRedux } = CombinedRedux.actions

export default CombinedRedux.reducer