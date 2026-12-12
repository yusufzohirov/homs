import { configureStore } from '@reduxjs/toolkit'
import CombinedRedux from './Redux'

export const store = configureStore({
  reducer: {
    users:CombinedRedux
  }
})

export type RootState = ReturnType<typeof store.getState>