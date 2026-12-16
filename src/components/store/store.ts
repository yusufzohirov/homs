import { configureStore } from '@reduxjs/toolkit'
import { todosApi, userApi } from '../pages/QuaryTodos'

export const store = configureStore({
  reducer: {
    [todosApi.reducerPath]: todosApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(todosApi.middleware).concat(userApi.middleware)
})