import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const todosApi = createApi({
  reducerPath: 'todo',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/todos' }),
  endpoints: (build) => ({
    getTodos: build.query({
      query: ({page,pageSize}) =>({
        url:'',
        params:{page,pageSize}
      })
    }),
    dleteTodos: build.mutation({
      query: (id) =>({
        url:`/${id}`,
        method:"DELETE"
      })
    }),

     addTodo: build.mutation({
      query: (todo) =>({
        url:``,
        method:"POST",
        body:todo
      })
    }),

     editTodo: build.mutation({
      query: ({id,...todo}) =>({
        url:`/${id}`,
        method:"PUT",
        body:todo
      })
    }),
  }),
})



export const userApi = createApi({
  reducerPath: 'user',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/users' }),
  endpoints: (build) => ({
    getUser: build.query({
      query: () =>({
        url:'',
      })
    }),
  
  }),
})
export const {useGetUserQuery } = userApi



export const { useGetTodosQuery,useDleteTodosMutation,useAddTodoMutation,useEditTodoMutation } = todosApi


