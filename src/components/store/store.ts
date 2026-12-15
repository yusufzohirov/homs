import { configureStore } from '@reduxjs/toolkit'
import { usersApi } from '../reducers/user'
import { todosApi } from '../reducers/user'

export const store = configureStore({
  reducer: {
    [usersApi.reducerPath]: usersApi.reducer,
    [todosApi.reducerPath]: todosApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(usersApi.middleware)
      .concat(todosApi.middleware),
})