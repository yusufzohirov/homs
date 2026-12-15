import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// ---------- Users ----------

type UserInput = {
  name: string
  age: number
  status: boolean
}

type User = UserInput & {
  id: number
  createdAt?: string
}

type UsersResponse = {
  data: User[]
  page?: number
  pageSize?: number
  totalCount?: number
  totalPages?: number
}

type UpdateUserInput = UserInput & {
  id: number
}

export const usersApi = createApi({
  reducerPath: 'users',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/users',
  }),
  tagTypes: ['Users'],

  endpoints: (build) => ({
    getUsers: build.query<UsersResponse, null>({
      query: () => '',
      providesTags: ['Users'],
    }),

    addUser: build.mutation<User, UserInput>({
      query: (newUser) => ({
        url: '',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['Users'],
    }),

    deleteUser: build.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),

    updateUser: build.mutation<User, UpdateUserInput>({
      query: ({ id, ...user }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: user,
      }),
      invalidatesTags: ['Users'],
    }),
  }),
})

export const {
  useGetUsersQuery,
  useAddUserMutation,
  useDeleteUserMutation,
  useUpdateUserMutation,
} = usersApi


// ---------- Todos ----------

type TodoInput = {
  name: string
  description: string
  isCompleted: boolean
  priority: string
  dueDate: string
  userId: number
}

type Todo = TodoInput & {
  id: number
  createdAt?: string
  updatedAt?: string
}

type TodosResponse = {
  data: Todo[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

type GetTodosParams = {
  page: number
  pageSize: number
}

type UpdateTodoInput = TodoInput & {
  id: number
}

export const todosApi = createApi({
  reducerPath: 'todos',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/todos',
  }),
  tagTypes: ['Todos'],

  endpoints: (build) => ({
    getTodos: build.query<TodosResponse, GetTodosParams>({
      query: ({ page, pageSize }) => ({
        url: '',
        params: { page, pageSize },
      }),
      providesTags: ['Todos'],
    }),

    addTodo: build.mutation<Todo, TodoInput>({
      query: (newTodo) => ({
        url: '',
        method: 'POST',
        body: newTodo,
      }),
      invalidatesTags: ['Todos'],
    }),

    deleteTodo: build.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    }),

    updateTodo: build.mutation<Todo, UpdateTodoInput>({
      query: ({ id, ...todo }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: todo,
      }),
      invalidatesTags: ['Todos'],
    }),
  }),
})

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} = todosApi