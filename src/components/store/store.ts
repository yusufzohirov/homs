import { configureStore } from "@reduxjs/toolkit"
import todoReducer from "../reducers/todo"
import todo2Reducer from "../reducers/todo2"

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    todo2: todo2Reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["todo2/setTodoImages"],
        ignoredPaths: ["todo2.form.images"],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch